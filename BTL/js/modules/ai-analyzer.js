/* ArtCanvas AI Composition Analyzer — 7-Step Workflow
   Input -> Validation -> Processing -> Result -> Explanation -> Accept/Edit/Reject -> Save */

(function initAiAnalyzer() {
  const runBtn = document.getElementById("runCanvasAi");
  if (!runBtn) return;

  const goalSelect = document.getElementById("aiGoalSelect");
  const titleInput = document.getElementById("aiArtworkTitle");
  const errEl = document.getElementById("canvasAiError");
  const loadEl = document.getElementById("canvasAiLoading");
  const resEl = document.getElementById("canvasAiResult");
  const explainEl = document.getElementById("canvasAiExplain");
  const editWrap = document.getElementById("aiEditWrap");
  const editArea = document.getElementById("aiEditTextarea");
  const saveWrap = document.getElementById("aiSaveWrap");
  const saveBtn = document.getElementById("aiSaveBtn");
  const savedListEl = document.getElementById("aiSavedList");
  const pipelineItems = document.querySelectorAll("#aiPipeline li");

  let latestAnalysis = null;
  let currentDecision = null;

  function setPipelineStage(stageNum) {
    pipelineItems.forEach((li) => {
      const idx = Number(li.dataset.stage);
      li.classList.toggle("is-active", idx === stageNum);
      li.classList.toggle("is-done", idx < stageNum);
    });
  }

  function renderSavedReports() {
    if (!savedListEl || !window.ArtDB) return;
    const reports = ArtDB.getAiReports();
    if (!reports.length) {
      savedListEl.innerHTML = `<p class="ai-saved-empty">Chưa có báo cáo AI nào được lưu. Hãy phân tích tranh và chọn Chấp nhận / Chỉnh sửa rồi Lưu.</p>`;
      return;
    }
    savedListEl.innerHTML = reports.slice(0, 5).map((r) => `
      <div class="ai-saved-item">
        <div class="ai-saved-head">
          <strong>${escapeHtml(r.title || "Phác thảo Studio")}</strong>
          <span class="status-pill ${r.decision === "edited" ? "is-warn" : "is-ok"}">${r.decision === "edited" ? "Đã chỉnh sửa" : "Đã chấp nhận"} · ${r.avgScore}/10</span>
        </div>
        <p class="ai-saved-note">${escapeHtml(r.finalText || "")}</p>
        <div class="ai-saved-foot">
          <span>${new Date(r.createdAt).toLocaleString("vi-VN")}</span>
          <button class="btn-mini" type="button" data-del-ai="${r.id}">Xóa</button>
        </div>
      </div>
    `).join("");
  }

  if (savedListEl) {
    savedListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-del-ai]");
      if (!btn || !window.ArtDB) return;
      ArtDB.deleteAiReport(btn.dataset.delAi);
      renderSavedReports();
      if (typeof showToast === "function") showToast("Đã xóa báo cáo AI khỏi lịch sử.");
    });
  }

  function runPixelCompositionAnalysis() {
    if (typeof ctx === "undefined" || typeof canvas === "undefined") return;
    errEl.hidden = true;
    resEl.hidden = true;
    editWrap.hidden = true;
    saveWrap.hidden = true;
    currentDecision = null;
    latestAnalysis = null;

    // Step 1 & 2: Input -> Validation
    setPipelineStage(2);
    const goal = goalSelect ? goalSelect.value : "thirds";
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let painted = 0, leftInk = 0, rightInk = 0, thirdsInk = 0, minLum = 255, maxLum = 0;
    const step = 12;

    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        const idx = (y * canvas.width + x) * 4;
        if (imgData[idx + 3] > 25) {
          painted += 1;
          if (x < canvas.width / 2) leftInk += 1; else rightInk += 1;
          const nearThird = (Math.abs(x - 400) < 90 || Math.abs(x - 800) < 90) && (Math.abs(y - 266) < 75 || Math.abs(y - 533) < 75);
          if (nearThird) thirdsInk += 1;
          const lum = 0.2126 * imgData[idx] + 0.7152 * imgData[idx + 1] + 0.7152 * 0 + 0.0722 * imgData[idx + 2];
          if (lum < minLum) minLum = lum;
          if (lum > maxLum) maxLum = lum;
        }
      }
    }

    if (painted < 25) {
      setPipelineStage(1);
      errEl.textContent = "Validation: Giấy vẽ chưa đủ dữ liệu (cần vẽ ít nhất vài nét màu) để AI phân tích.";
      errEl.hidden = false;
      return;
    }

    // Step 3: Processing
    setPipelineStage(3);
    loadEl.hidden = false;
    runBtn.disabled = true;

    setTimeout(() => {
      loadEl.hidden = true;
      runBtn.disabled = false;
      resEl.hidden = false;

      // Step 4: Result
      setPipelineStage(4);
      const balanceRatio = 1 - Math.abs(leftInk - rightInk) / Math.max(1, painted);
      const balScore = Number(Math.min(9.8, Math.max(5.5, 5.5 + balanceRatio * 4.2)).toFixed(1));
      const thirdRatio = thirdsInk / Math.max(1, painted);
      const compScore = Number(Math.min(9.6, Math.max(6.0, 6.2 + Math.min(1, thirdRatio * 4.5) * 3.2)).toFixed(1));
      const lumSpread = (maxLum - minLum) / 255;
      const valScore = Number(Math.min(9.7, Math.max(5.8, 5.8 + lumSpread * 3.8)).toFixed(1));
      const avgScore = Number(((balScore + compScore + valScore) / 3).toFixed(1));

      document.getElementById("aiMComp").textContent = compScore.toFixed(1);
      document.getElementById("aiMVal").textContent = valScore.toFixed(1);
      document.getElementById("aiMBal").textContent = balScore.toFixed(1);

      // Step 5: Explanation
      setPipelineStage(5);
      const goalLabels = {
        thirds: "Quy tắc 1/3",
        contrast: "Tương phản sáng–tối",
        balance: "Cân bằng mảng khối"
      };
      const plainNotes = [
        balanceRatio > 0.65
          ? `Cân bằng thị giác tốt (${Math.round(balanceRatio * 100)}%): mật độ nét hai bên trái–phải hài hòa.`
          : `Gợi ý cân bằng: bố cục đang nghiêng về phía ${leftInk > rightInk ? "trái" : "phải"}; nên thêm mảng đối trọng bên còn lại.`,
        lumSpread > 0.45
          ? `Tương phản sáng–tối rõ nét (dải sắc độ ${Math.round(lumSpread * 100)}%) giúp chủ thể nổi khối.`
          : `Gợi ý sắc độ: dải tương phản mới đạt ${Math.round(lumSpread * 100)}%, nên nhấn đậm vùng tối lõi hoặc thêm điểm sáng.`,
        thirdRatio > 0.14
          ? `Điểm nhấn tốt: ${Math.round(thirdRatio * 100)}% mật độ nét bám quanh 4 giao điểm vàng 1/3.`
          : `Gợi ý quy tắc 1/3: bật lưới 1/3 và kéo trọng tâm chủ thể gần 4 giao điểm mạnh hơn.`
      ];

      explainEl.innerHTML = `<strong>Trọng tâm: ${goalLabels[goal] || "Quy tắc 1/3"} · Điểm tổng: ${avgScore}/10</strong><br>• ${plainNotes.join("<br>• ")}`;
      latestAnalysis = {
        title: (titleInput && titleInput.value.trim()) || "Phác thảo Studio Canvas",
        goal: goalLabels[goal] || "Quy tắc 1/3",
        scores: { comp: compScore, val: valScore, bal: balScore },
        avgScore,
        plainText: plainNotes.join(" ")
      };

      // Ready for Step 6: Accept / Edit / Reject
      setPipelineStage(6);
    }, 520);
  }

  runBtn.addEventListener("click", runPixelCompositionAnalysis);
  const retryBtn = document.getElementById("aiRetryBtn");
  if (retryBtn) retryBtn.addEventListener("click", runPixelCompositionAnalysis);

  // Step 6A: Accept
  const acceptBtn = document.getElementById("aiAcceptBtn");
  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      if (!latestAnalysis) return;
      currentDecision = "accepted";
      editWrap.hidden = true;
      saveWrap.hidden = false;
      if (typeof guideSelect !== "undefined") {
        guideSelect.value = "thirds";
        guideSelect.dispatchEvent(new Event("change"));
      }
      setPipelineStage(7);
      if (typeof showToast === "function") showToast("Đã chấp nhận gợi ý AI & bật lưới 1/3. Bấm Lưu để lưu báo cáo.");
    });
  }

  // Step 6B: Edit
  const editBtn = document.getElementById("aiEditBtn");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      if (!latestAnalysis) return;
      currentDecision = "edited";
      editArea.value = latestAnalysis.plainText;
      editWrap.hidden = false;
      saveWrap.hidden = false;
      editArea.focus();
      setPipelineStage(6);
    });
  }

  // Step 6C: Reject
  const rejectBtn = document.getElementById("aiRejectBtn");
  if (rejectBtn) {
    rejectBtn.addEventListener("click", () => {
      resEl.hidden = true;
      editWrap.hidden = true;
      saveWrap.hidden = true;
      currentDecision = "rejected";
      latestAnalysis = null;
      setPipelineStage(1);
      if (window.ArtDB) {
        const session = typeof readSession === "function" ? readSession() : null;
        ArtDB.addLog(session ? session.name : "Sinh viên", "Từ chối (Reject) gợi ý AI trên Studio");
      }
      if (typeof showToast === "function") showToast("Đã từ chối gợi ý AI — bạn toàn quyền giữ nguyên hướng sáng tác.");
    });
  }

  // Step 7: Save
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (!latestAnalysis || !window.ArtDB) return;
      const finalText = currentDecision === "edited" ? editArea.value.trim() : latestAnalysis.plainText;
      if (!finalText) {
        errEl.textContent = "Nội dung ghi chú không được để trống khi lưu.";
        errEl.hidden = false;
        return;
      }
      const session = typeof readSession === "function" ? readSession() : null;
      ArtDB.saveAiReport({
        title: latestAnalysis.title,
        goal: latestAnalysis.goal,
        scores: latestAnalysis.scores,
        avgScore: latestAnalysis.avgScore,
        decision: currentDecision || "accepted",
        finalText,
        author: session ? session.name : "Sinh viên"
      });
      setPipelineStage(7);
      saveWrap.hidden = true;
      editWrap.hidden = true;
      renderSavedReports();
      if (typeof showToast === "function") showToast("Đã lưu báo cáo phân tích AI vào dữ liệu hệ thống!");
    });
  }

  renderSavedReports();
})();
