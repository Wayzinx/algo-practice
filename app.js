// =============================================================================
// Python 算法刷题 & 每日复习工作台主逻辑
// =============================================================================
(function () {
  const PROBLEMS = window.PROBLEMS || [];
  const STORAGE_KEY = "algo_workbench_state_v2";
  const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

  const COLLECTIONS_SNIPPET = `from collections import defaultdict, Counter, deque

# 1. defaultdict(list)：默认值是空列表 [] -> 分组、建图神器
groups = defaultdict(list)
groups["a"].append(1)       # 自动建 [] 再 append，不会报 KeyError

# 2. defaultdict(int)：默认值是 0 -> 计数神器
cnt = defaultdict(int)
cnt["a"] += 1               # 直接从 0 加到 1

# 3. Counter：一键统计每个元素出现几次
c = Counter("aab")          # {'a': 2, 'b': 1}，查不存在的 key 返回 0

# 4. deque：双端队列（先进先出，BFS 层序遍历必备）
q = deque([1, 2])
q.append(3)                 # 队尾入队 -> [1, 2, 3]
first = q.popleft()         # 队头出队 -> 拿到 1，O(1) 复杂度`;

  const PYTHON_HARNESS = `
import io, json, traceback, contextlib

def _run_user_submission(user_code, test_code, mode="test"):
    buf = io.StringIO()
    ns = {"__name__": "__main__"}
    try:
        compiled_user = compile(user_code, "<你的代码>", "exec")
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            exec(compiled_user, ns)
    except Exception:
        return json.dumps({
            "ok": False,
            "mode": mode,
            "stdout": buf.getvalue(),
            "error": traceback.format_exc(),
            "cases": []
        }, ensure_ascii=False)

    if mode == "run":
        return json.dumps({
            "ok": True,
            "mode": "run",
            "stdout": buf.getvalue(),
            "error": None,
            "cases": []
        }, ensure_ascii=False)

    test_ns = {}
    try:
        exec(compile(test_code, "<测试脚本>", "exec"), test_ns)
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            cases = test_ns["run_tests"](ns)
        all_passed = len(cases) > 0 and all(c["passed"] for c in cases)
        return json.dumps({
            "ok": all_passed,
            "mode": "test",
            "stdout": buf.getvalue(),
            "error": None,
            "cases": cases
        }, ensure_ascii=False)
    except Exception:
        return json.dumps({
            "ok": False,
            "mode": "test",
            "stdout": buf.getvalue(),
            "error": traceback.format_exc(),
            "cases": []
        }, ensure_ascii=False)
`;

  // ---------------------------------------------------------------------------
  // 状态持久化
  // ---------------------------------------------------------------------------
  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (!raw.records) raw.records = {};
      return raw;
    } catch {
      return { records: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  let state = loadState();
  let activeProblemId = state.lastProblemId && PROBLEMS.some((p) => p.id === state.lastProblemId)
    ? state.lastProblemId
    : (PROBLEMS[0] ? PROBLEMS[0].id : null);

  let sidebarFilter = "全部";
  let sidebarQuery = "";
  let ovTopicFilter = "全部";
  let ovOnlyUnreviewed = false;
  let ovQuery = "";

  // CodeMirror 实例（若 CDN 失败则优雅降级到 fallback textarea）
  let cmEditor = null;
  let suppressEditorChange = false;

  // Pyodide 运行时 Promise
  let pyodideInstance = null;
  let pyodidePromise = null;
  let isRunning = false;

  function getRecord(id) {
    if (!state.records[id]) {
      state.records[id] = {
        lastReviewed: "",
        count: 0,
        passedEver: false,
        mastery: "ok",
        code: "",
        codeDate: "",
        lastPassedCode: ""
      };
    }
    return state.records[id];
  }

  function isStarterLike(prob, code) {
    return !code || !code.trim() || code.trim() === prob.starter.trim();
  }

  // 每天打开自动重置「之前做过的题」的编辑器代码（保留打卡统计、熟练度和上次通过代码备份）
  function runDailyAutoResetIfNeeded() {
    if (state.autoDailyReset === false) return 0;
    const today = getTodayStr();
    if (state.lastDailyResetDate === today) return 0;

    let resetCount = 0;
    for (const prob of PROBLEMS) {
      const rec = state.records[prob.id];
      if (!rec || isStarterLike(prob, rec.code)) continue;
      const doneBeforeToday =
        (rec.passedEver || (rec.lastReviewed && rec.lastReviewed !== today)) &&
        rec.lastReviewed !== today &&
        rec.codeDate !== today;

      if (doneBeforeToday) {
        if (rec.passedEver && !rec.lastPassedCode) {
          rec.lastPassedCode = rec.code;
        }
        rec.code = "";
        rec.codeDate = today;
        resetCount++;
      }
    }

    state.lastDailyResetDate = today;
    saveState();
    return resetCount;
  }

  function resetAllEditorsNow() {
    const today = getTodayStr();
    let count = 0;
    for (const prob of PROBLEMS) {
      const rec = state.records[prob.id];
      if (!rec || isStarterLike(prob, rec.code)) continue;
      if (rec.passedEver && !rec.lastPassedCode) {
        rec.lastPassedCode = rec.code;
      }
      rec.code = "";
      rec.codeDate = today;
      count++;
    }
    state.lastDailyResetDate = today;
    saveState();
    return count;
  }

  function renderAutoResetToggle() {
    const btn = document.getElementById("autoResetToggleBtn");
    if (!btn) return;
    const enabled = state.autoDailyReset !== false;
    btn.classList.toggle("active", enabled);
    btn.textContent = enabled ? "🔄 每日重置: 开" : "🔄 每日重置: 关";
  }

  function isReviewedToday(id) {
    return getRecord(id).lastReviewed === getTodayStr();
  }

  function getActiveProblem() {
    return PROBLEMS.find((p) => p.id === activeProblemId) || PROBLEMS[0];
  }

  // ---------------------------------------------------------------------------
  // HTML 转义 & 单遍 Python 语法高亮（用于参考答案和速查表）
  // ---------------------------------------------------------------------------
  function getDiffClass(difficulty) {
    if (difficulty === "困难") return "hard";
    if (difficulty === "中等") return "medium";
    return "easy";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightPython(code) {
    const tokenRe = /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|return|for|in|if|else|elif|while|and|or|not|break|continue|from|import|True|False|None|pass)\b|\b(?:len|range|set|dict|list|tuple|str|int|enumerate|defaultdict|Counter|deque|sorted|min|max|sum|print|bool)\b|\b\d+\b)/g;
    let out = "";
    let last = 0;
    for (const m of code.matchAll(tokenRe)) {
      const tok = m[0];
      const idx = m.index;
      if (idx > last) out += escapeHtml(code.slice(last, idx));
      let cls = "tok-builtin";
      if (tok.startsWith("#")) cls = "tok-comment";
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = "tok-string";
      else if (/^\d+$/.test(tok)) cls = "tok-number";
      else if (/^(def|return|for|in|if|else|elif|while|and|or|not|break|continue|from|import|True|False|None|pass)$/.test(tok)) cls = "tok-keyword";
      out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      last = idx + tok.length;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  // ---------------------------------------------------------------------------
  // Pyodide 真实 Python 引擎加载 & 执行
  // ---------------------------------------------------------------------------
  function setPyStatus(kind, text) {
    const badge = document.getElementById("pyStatusBadge");
    const label = document.getElementById("pyStatusText");
    badge.className = `py-status ${kind}`;
    label.textContent = text;
  }

  async function ensurePyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (pyodidePromise) return pyodidePromise;

    pyodidePromise = (async () => {
      try {
        if (typeof window.loadPyodide !== "function") {
          throw new Error("未加载到 Pyodide 脚本（请检查网络连接后刷新页面）");
        }
        setPyStatus("loading", "正在加载 Python 3...");
        const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
        await py.runPythonAsync(PYTHON_HARNESS);
        pyodideInstance = py;
        setPyStatus("ready", "Python 3 就绪");
        return py;
      } catch (err) {
        pyodidePromise = null;
        setPyStatus("error", "Python 加载失败");
        throw err;
      }
    })();

    return pyodidePromise;
  }

  async function executeCode(mode) {
    if (isRunning) return;
    const prob = getActiveProblem();
    if (!prob) return;

    const userCode = getEditorValue();
    const runTestBtn = document.getElementById("runTestBtn");
    const runScratchBtn = document.getElementById("runScratchBtn");
    const consoleBody = document.getElementById("consoleBody");
    const consoleSummary = document.getElementById("consoleSummary");

    isRunning = true;
    runTestBtn.disabled = true;
    runScratchBtn.disabled = true;
    consoleSummary.textContent = "⏳ 正在运行 Python...";
    consoleBody.innerHTML = `<div class="console-placeholder">⏳ 正在执行代码${pyodideInstance ? "" : "（首次启动需下载 Python 运行时，请稍等几秒）"}...</div>`;

    try {
      const py = await ensurePyodide();
      py.globals.set("_USER_CODE", userCode);
      py.globals.set("_TEST_CODE", prob.testCode || "");
      py.globals.set("_RUN_MODE", mode);

      const t0 = performance.now();
      const rawJson = await py.runPythonAsync(`_run_user_submission(_USER_CODE, _TEST_CODE, _RUN_MODE)`);
      const elapsed = Math.round(performance.now() - t0);
      const res = JSON.parse(rawJson);

      renderRunResult(prob, res, elapsed);
    } catch (err) {
      consoleSummary.textContent = "❌ 运行环境错误";
      consoleBody.innerHTML = `<div class="error-box">${escapeHtml(err.message || String(err))}</div>`;
    } finally {
      isRunning = false;
      runTestBtn.disabled = false;
      runScratchBtn.disabled = false;
    }
  }

  function renderRunResult(prob, res, elapsed) {
    const consoleBody = document.getElementById("consoleBody");
    const consoleSummary = document.getElementById("consoleSummary");
    let html = "";

    if (res.error) {
      consoleSummary.textContent = `❌ 执行出错 (${elapsed} ms)`;
      html += `<div class="result-banner fail">❌ Python 运行出错</div>`;
      if (res.stdout) {
        html += `<div class="stdout-box"><strong>📤 输出 (print)：</strong>\n${escapeHtml(res.stdout)}</div>`;
      }
      html += `<div class="error-box">${escapeHtml(res.error)}</div>`;
      consoleBody.innerHTML = html;
      return;
    }

    if (res.mode === "run") {
      consoleSummary.textContent = `✅ 执行完成 (${elapsed} ms)`;
      html += `<div class="result-banner info">✅ 代码已执行完成（未跑测试用例）</div>`;
      html += `<div class="stdout-box"><strong>📤 输出 (print)：</strong>\n${escapeHtml(res.stdout || "（无输出，你可以在代码底部加一行 print(...) 来调试）")}</div>`;
      consoleBody.innerHTML = html;
      return;
    }

    const total = res.cases.length;
    const passed = res.cases.filter((c) => c.passed).length;
    consoleSummary.textContent = `${passed}/${total} 用例通过 · ${elapsed} ms`;

    if (res.ok) {
      const rec = getRecord(prob.id);
      rec.passedEver = true;
      rec.lastPassedCode = getEditorValue();
      rec.codeDate = getTodayStr();
      let autoCheckedMsg = "";
      if (rec.lastReviewed !== getTodayStr()) {
        rec.lastReviewed = getTodayStr();
        rec.count += 1;
        autoCheckedMsg = " · 已自动打卡今日复习！";
      }
      saveState();
      refreshAllMetaViews();
      html += `<div class="result-banner pass"><span>🎉 全部 ${total} 个测试用例通过！${autoCheckedMsg}</span></div>`;
    } else {
      html += `<div class="result-banner fail"><span>❌ 通过 ${passed} / ${total} 个用例，看看下面哪里没对上：</span></div>`;
    }

    html += `<div class="case-list">`;
    for (const c of res.cases) {
      html += `
        <div class="case-card ${c.passed ? "pass" : "fail"}">
          <div class="case-head">${c.passed ? "✅" : "❌"} ${escapeHtml(c.name)}</div>
          <div>输入：${escapeHtml(c.input)}</div>
          <div>期望：${escapeHtml(c.expected)}</div>
          ${c.passed ? "" : `<div>实际：${escapeHtml(c.actual)}</div>`}
          ${c.error ? `<div style="color: var(--rose); margin-top: 4px;">报错：${escapeHtml(c.error)}</div>` : ""}
        </div>
      `;
    }
    html += `</div>`;

    if (res.stdout) {
      html += `<div class="stdout-box"><strong>📤 你的 print 输出：</strong>\n${escapeHtml(res.stdout)}</div>`;
    }

    consoleBody.innerHTML = html;
  }

  // ---------------------------------------------------------------------------
  // 编辑器初始化（CodeMirror 5 + 降级保护）
  // ---------------------------------------------------------------------------
  function initEditor() {
    const textarea = document.getElementById("fallbackEditor");
    if (typeof window.CodeMirror === "function") {
      cmEditor = window.CodeMirror.fromTextArea(textarea, {
        mode: "python",
        theme: state.theme === "dark" ? "material-darker" : "default",
        lineNumbers: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        matchBrackets: true,
        autoCloseBrackets: true,
        extraKeys: {
          "Tab": (cm) => {
            if (cm.somethingSelected()) {
              cm.indentSelection("add");
            } else {
              cm.replaceSelection("    ", "end");
            }
          },
          "Shift-Tab": (cm) => cm.indentSelection("subtract"),
          "Cmd-Enter": () => executeCode("test"),
          "Ctrl-Enter": () => executeCode("test")
        }
      });

      cmEditor.on("change", () => {
        if (suppressEditorChange) return;
        onCodeEdited(cmEditor.getValue());
      });
    } else {
      // 离线/CDN 降级模式
      textarea.addEventListener("input", () => onCodeEdited(textarea.value));
      textarea.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const s = textarea.selectionStart;
          const end = textarea.selectionEnd;
          textarea.value = textarea.value.slice(0, s) + "    " + textarea.value.slice(end);
          textarea.selectionStart = textarea.selectionEnd = s + 4;
          onCodeEdited(textarea.value);
        } else if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
          e.preventDefault();
          executeCode("test");
        }
      });
    }
  }

  function getEditorValue() {
    if (cmEditor) return cmEditor.getValue();
    return document.getElementById("fallbackEditor").value;
  }

  function setEditorValue(code) {
    suppressEditorChange = true;
    if (cmEditor) {
      cmEditor.setValue(code);
      setTimeout(() => cmEditor.refresh(), 0);
    } else {
      document.getElementById("fallbackEditor").value = code;
    }
    suppressEditorChange = false;
  }

  let saveTimer = null;
  function onCodeEdited(val) {
    const prob = getActiveProblem();
    if (!prob) return;
    const rec = getRecord(prob.id);
    rec.code = val;
    rec.codeDate = getTodayStr();
    const status = document.getElementById("saveStatus");
    status.textContent = "保存中...";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveState();
      status.textContent = "已自动保存";
    }, 250);
  }

  // ---------------------------------------------------------------------------
  // 渲染工作台（侧边栏 + 题目详情）
  // ---------------------------------------------------------------------------
  function renderTopTodayPill() {
    const total = PROBLEMS.length;
    const today = PROBLEMS.filter((p) => isReviewedToday(p.id)).length;
    document.getElementById("todayPill").textContent = `今日 ${today}/${total}`;
  }

  function renderSidebar() {
    const filterHost = document.getElementById("sidebarFilters");
    const listHost = document.getElementById("sidebarList");
    const topics = ["全部", "待复习", ...Array.from(new Set(PROBLEMS.map((p) => p.topic)))];

    filterHost.innerHTML = "";
    for (const f of topics) {
      const btn = document.createElement("button");
      btn.className = `chip${sidebarFilter === f ? " active" : ""}`;
      btn.textContent = f;
      btn.addEventListener("click", () => {
        sidebarFilter = f;
        renderSidebar();
      });
      filterHost.appendChild(btn);
    }

    const q = sidebarQuery.trim().toLowerCase();
    const items = PROBLEMS.filter((p) => {
      if (sidebarFilter === "待复习" && isReviewedToday(p.id)) return false;
      if (sidebarFilter !== "全部" && sidebarFilter !== "待复习" && p.topic !== sidebarFilter) return false;
      if (q && !`${p.num} ${p.title} ${p.topic} ${p.difficulty} ${p.batch}`.toLowerCase().includes(q)) return false;
      return true;
    });

    listHost.innerHTML = "";
    if (!items.length) {
      listHost.innerHTML = `<div style="padding: 16px; font-size: 12.5px; color: var(--text-muted); text-align: center;">没有匹配的题目 🎉</div>`;
      return;
    }

    for (const p of items) {
      const rec = getRecord(p.id);
      const reviewed = rec.lastReviewed === getTodayStr();
      const masteryIcon = rec.mastery === "mastered" ? "🟢" : rec.mastery === "learning" ? "🔴" : "🟡";
      const btn = document.createElement("button");
      btn.className = `sidebar-item${p.id === activeProblemId ? " active" : ""}`;
      btn.innerHTML = `
        <div class="sidebar-item-top">
          <span class="sidebar-item-title">${escapeHtml(p.num)}. ${escapeHtml(p.title)}</span>
          <span>${reviewed ? "✅" : "⬜"}</span>
        </div>
        <div class="sidebar-item-meta">
          <span>${masteryIcon}</span>
          <span>${escapeHtml(p.topic)}</span>
          ${p.status === "new" ? `<span style="color: var(--rose); font-weight: 600;">NEW</span>` : ""}
          <span>· ${rec.count}次</span>
        </div>
      `;
      btn.addEventListener("click", () => selectProblem(p.id));
      listHost.appendChild(btn);
    }
  }

  function selectProblem(id, switchToWorkbench = false) {
    activeProblemId = id;
    state.lastProblemId = id;
    saveState();

    if (switchToWorkbench) {
      switchView("workbench");
    }

    const prob = getActiveProblem();
    if (!prob) return;

    renderSidebar();
    renderProblemDetail(prob);

    const rec = getRecord(prob.id);
    setEditorValue(rec.code && rec.code.trim() ? rec.code : prob.starter);

    // 清空控制台提示
    document.getElementById("consoleSummary").textContent = "按 ⌘/Ctrl + Enter 或点击「运行测试」";
    document.getElementById("consoleBody").innerHTML = `<div class="console-placeholder">当前题目：<strong>${escapeHtml(prob.title)}</strong>。写完代码点击右上角 <strong>▶ 运行测试</strong> 即可运行全部用例。</div>`;
  }

  function renderProblemDetail(p) {
    const host = document.getElementById("problemDetail");
    const rec = getRecord(p.id);
    const reviewed = rec.lastReviewed === getTodayStr();
    const diffCls = getDiffClass(p.difficulty);

    host.innerHTML = `
      <div class="prob-header">
        <div class="prob-title-row">
          <span class="prob-num">#${escapeHtml(p.num)}</span>
          <h2 class="prob-title">${escapeHtml(p.title)}</h2>
        </div>
      </div>

      <div class="badges">
        <span class="badge topic">${escapeHtml(p.topic)}</span>
        <span class="badge ${diffCls}">${escapeHtml(p.difficulty)}</span>
        <span class="badge meta">${escapeHtml(p.batch)}</span>
        ${p.status === "new" ? `<span class="badge new-tag">🆕 新题</span>` : ""}
        <span class="badge meta">累计复习 ${rec.count} 次</span>
      </div>

      <div class="prob-actions">
        <button id="detailReviewBtn" class="review-btn ${reviewed ? "done" : ""}">
          ${reviewed ? "✅ 今日已复习" : "⬜ 打卡今日复习"}
        </button>
        <select id="detailMasterySelect" class="mastery-select">
          <option value="learning" ${rec.mastery === "learning" ? "selected" : ""}>🔴 还不熟</option>
          <option value="ok" ${rec.mastery === "ok" ? "selected" : ""}>🟡 巩固中</option>
          <option value="mastered" ${rec.mastery === "mastered" ? "selected" : ""}>🟢 已熟练</option>
        </select>
      </div>

      <div class="section-label">题目描述</div>
      <p class="desc-text">${escapeHtml(p.description)}</p>

      <div class="section-label">示例</div>
      <div class="example-box">${escapeHtml(p.example)}</div>

      <div class="accordion" id="accHint">
        <button class="accordion-trigger" data-acc="accHint">
          <span>💡 思路提示（卡壳时点开）</span>
          <span>▾</span>
        </button>
        <div class="accordion-body">${escapeHtml(p.hint)}</div>
      </div>

      <div class="accordion" id="accPitfall">
        <button class="accordion-trigger" data-acc="accPitfall">
          <span>⚠️ 我踩过的坑 &amp; 面试易错点 (${p.pitfalls.length})</span>
          <span>▾</span>
        </button>
        <div class="accordion-body">
          <ul class="pitfall-list">
            ${p.pitfalls.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="accordion" id="accAnswer">
        <button class="accordion-trigger" data-acc="accAnswer">
          <span>👀 参考代码 &amp; 复杂度（建议先自己写再看）</span>
          <span>▾</span>
        </button>
        <div class="accordion-body">
          <div class="complexity-row">
            <span>⏱️ 时间：<strong>${escapeHtml(p.timeComplexity)}</strong></span>
            <span>💾 空间：<strong>${escapeHtml(p.spaceComplexity)}</strong></span>
          </div>
          <div class="code-wrap">
            <pre>${highlightPython(p.code)}</pre>
          </div>
          <div class="code-actions">
            <button id="copyRefBtn" class="btn-ghost">📋 复制参考代码</button>
            <button id="loadRefBtn" class="btn-ghost">➡️ 填入编辑器运行</button>
            ${rec.lastPassedCode ? `<button id="loadPrevPassBtn" class="btn-ghost">📜 恢复我上次通过的代码</button>` : ""}
          </div>
        </div>
      </div>
    `;

    // 绑定详情面板交互
    document.getElementById("detailReviewBtn").addEventListener("click", () => {
      toggleReviewToday(p.id);
    });

    document.getElementById("detailMasterySelect").addEventListener("change", (e) => {
      getRecord(p.id).mastery = e.target.value;
      saveState();
      refreshAllMetaViews();
    });

    host.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = document.getElementById(btn.getAttribute("data-acc"));
        acc.classList.toggle("open");
      });
    });

    document.getElementById("copyRefBtn").addEventListener("click", (e) => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(p.code).then(() => {
          e.target.textContent = "✅ 已复制";
          setTimeout(() => { e.target.textContent = "📋 复制参考代码"; }, 1200);
        });
      }
    });

    document.getElementById("loadRefBtn").addEventListener("click", () => {
      setEditorValue(p.code + "\n");
      onCodeEdited(p.code + "\n");
    });

    const loadPrevBtn = document.getElementById("loadPrevPassBtn");
    if (loadPrevBtn) {
      loadPrevBtn.addEventListener("click", () => {
        const saved = getRecord(p.id).lastPassedCode;
        if (saved) {
          setEditorValue(saved);
          onCodeEdited(saved);
        }
      });
    }
  }

  function toggleReviewToday(id) {
    const rec = getRecord(id);
    const today = getTodayStr();
    if (rec.lastReviewed === today) {
      rec.lastReviewed = "";
      rec.count = Math.max(0, rec.count - 1);
    } else {
      rec.lastReviewed = today;
      rec.count += 1;
    }
    saveState();
    refreshAllMetaViews();
  }

  // ---------------------------------------------------------------------------
  // 渲染总览视图
  // ---------------------------------------------------------------------------
  function renderOverview() {
    const total = PROBLEMS.length;
    let today = 0, passed = 0, mastered = 0, learning = 0;
    for (const p of PROBLEMS) {
      const rec = getRecord(p.id);
      if (rec.lastReviewed === getTodayStr()) today++;
      if (rec.passedEver) passed++;
      if (rec.mastery === "mastered") mastered++;
      if (rec.mastery === "learning") learning++;
    }

    document.getElementById("ovTodayCount").textContent = today;
    document.getElementById("ovTotalCount").textContent = total;
    document.getElementById("ovPassedCount").textContent = passed;
    document.getElementById("ovMasteredCount").textContent = mastered;
    document.getElementById("ovLearningCount").textContent = learning;
    document.getElementById("ovDateLabel").textContent = `今天：${getTodayStr()}`;
    document.getElementById("ovProgressFill").style.width = total ? `${Math.round((today / total) * 100)}%` : "0%";

    const topics = ["全部", ...Array.from(new Set(PROBLEMS.map((p) => p.topic)))];
    const topicHost = document.getElementById("ovTopicFilters");
    topicHost.innerHTML = "";
    for (const t of topics) {
      const btn = document.createElement("button");
      btn.className = `btn-ghost${ovTopicFilter === t ? " active" : ""}`;
      const count = t === "全部" ? total : PROBLEMS.filter((p) => p.topic === t).length;
      btn.textContent = `${t} (${count})`;
      btn.addEventListener("click", () => {
        ovTopicFilter = t;
        renderOverview();
      });
      topicHost.appendChild(btn);
    }

    const q = ovQuery.trim().toLowerCase();
    const list = PROBLEMS.filter((p) => {
      if (ovTopicFilter !== "全部" && p.topic !== ovTopicFilter) return false;
      if (ovOnlyUnreviewed && isReviewedToday(p.id)) return false;
      if (q && !`${p.num} ${p.title} ${p.topic} ${p.difficulty} ${p.batch} ${p.description} ${p.pitfalls.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const grid = document.getElementById("overviewGrid");
    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML = `<div class="card" style="grid-column: 1 / -1; text-align: center; color: var(--text-muted);">没有符合条件的题目 🎉</div>`;
      return;
    }

    for (const p of list) {
      const rec = getRecord(p.id);
      const reviewed = rec.lastReviewed === getTodayStr();
      const diffCls = getDiffClass(p.difficulty);
      const card = document.createElement("div");
      card.className = `ov-card${reviewed ? " reviewed" : ""}`;
      card.innerHTML = `
        <div class="badges" style="margin-bottom: 0;">
          <span class="prob-num">#${escapeHtml(p.num)}</span>
          <span class="badge topic">${escapeHtml(p.topic)}</span>
          <span class="badge ${diffCls}">${escapeHtml(p.difficulty)}</span>
          ${rec.passedEver ? `<span class="badge easy">已测通</span>` : ""}
        </div>
        <h3 class="ov-card-title">${escapeHtml(p.title)}</h3>
        <p class="ov-card-desc">${escapeHtml(p.description)}</p>
        <div class="ov-card-footer">
          <button class="review-btn ${reviewed ? "done" : ""}" data-ov-review="${p.id}">
            ${reviewed ? "✅ 已复习" : "⬜ 打卡"} (${rec.count})
          </button>
          <button class="btn-primary" data-ov-open="${p.id}">💻 去写题</button>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  function refreshAllMetaViews() {
    renderTopTodayPill();
    renderSidebar();
    const prob = getActiveProblem();
    if (prob) {
      // 保留当前已展开的折叠面板，只刷新顶部按钮与状态
      const btn = document.getElementById("detailReviewBtn");
      const sel = document.getElementById("detailMasterySelect");
      if (btn && sel) {
        const rec = getRecord(prob.id);
        const reviewed = rec.lastReviewed === getTodayStr();
        btn.className = `review-btn ${reviewed ? "done" : ""}`;
        btn.textContent = reviewed ? "✅ 今日已复习" : "⬜ 打卡今日复习";
        sel.value = rec.mastery;
      }
    }
    renderOverview();
  }

  // ---------------------------------------------------------------------------
  // 视图切换、主题切换、导入导出
  // ---------------------------------------------------------------------------
  function switchView(name) {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-view") === name);
    });
    document.getElementById("workbenchView").classList.toggle("active", name === "workbench");
    document.getElementById("overviewView").classList.toggle("active", name === "overview");
    document.getElementById("cheatsheetView").classList.toggle("active", name === "cheatsheet");
    if (name === "workbench" && cmEditor) {
      setTimeout(() => cmEditor.refresh(), 0);
    }
    if (name === "overview") {
      renderOverview();
    }
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
    if (cmEditor) {
      cmEditor.setOption("theme", theme === "dark" ? "material-darker" : "default");
    }
    saveState();
  }

  // ---------------------------------------------------------------------------
  // 启动绑定
  // ---------------------------------------------------------------------------
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
  });

  document.getElementById("themeBtn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  document.getElementById("sidebarSearch").addEventListener("input", (e) => {
    sidebarQuery = e.target.value;
    renderSidebar();
  });

  document.getElementById("runTestBtn").addEventListener("click", () => executeCode("test"));
  document.getElementById("runScratchBtn").addEventListener("click", () => executeCode("run"));
  document.getElementById("autoResetToggleBtn").addEventListener("click", () => {
    state.autoDailyReset = state.autoDailyReset === false ? true : false;
    saveState();
    renderAutoResetToggle();
  });

  document.getElementById("resetCodeBtn").addEventListener("click", () => {
    const prob = getActiveProblem();
    if (!prob) return;
    setEditorValue(prob.starter);
    onCodeEdited(prob.starter);
  });

  document.getElementById("resetAllEditorsBtn").addEventListener("click", () => {
    if (!confirm("确认将所有题目的编辑器恢复为初始空模板吗？\n（你的累计复习次数、熟练度、今日打卡和上次通过代码备份都会保留）")) {
      return;
    }
    const cleared = resetAllEditorsNow();
    if (activeProblemId) selectProblem(activeProblemId);
    renderOverview();
    alert(cleared > 0 ? `已将 ${cleared} 道题的编辑器重置为空模板，可以重新开始盲写了！` : "所有题目当前已经是初始模板啦。");
  });

  document.getElementById("ovOnlyUnreviewedBtn").addEventListener("click", (e) => {
    ovOnlyUnreviewed = !ovOnlyUnreviewed;
    e.target.classList.toggle("active", ovOnlyUnreviewed);
    renderOverview();
  });

  document.getElementById("ovSearchInput").addEventListener("input", (e) => {
    ovQuery = e.target.value;
    renderOverview();
  });

  document.getElementById("overviewGrid").addEventListener("click", (e) => {
    const openId = e.target.getAttribute("data-ov-open");
    if (openId) {
      selectProblem(openId, true);
      return;
    }
    const reviewId = e.target.getAttribute("data-ov-review");
    if (reviewId) {
      toggleReviewToday(reviewId);
    }
  });

  // 导出 / 导入学习记录
  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `algo-review-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importBtn").addEventListener("click", () => {
    document.getElementById("importFileInput").click();
  });

  document.getElementById("importFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && typeof parsed.records === "object") {
          state = parsed;
          saveState();
          refreshAllMetaViews();
          if (activeProblemId) selectProblem(activeProblemId);
          alert("进度导入成功！");
        } else {
          alert("备份文件格式不正确");
        }
      } catch {
        alert("无法解析 JSON 备份文件");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // 初始化页面（先执行每日自动重置）
  const autoResetCount = runDailyAutoResetIfNeeded();
  document.getElementById("collectionsCode").innerHTML = highlightPython(COLLECTIONS_SNIPPET);
  applyTheme(state.theme || "light");
  renderAutoResetToggle();
  initEditor();
  renderTopTodayPill();
  if (activeProblemId) {
    selectProblem(activeProblemId);
  }
  renderOverview();

  if (autoResetCount > 0) {
    document.getElementById("consoleBody").innerHTML = `
      <div class="result-banner info">
        🌅 新的一天！已自动将 ${autoResetCount} 道之前做过的题重置为空模板，可以直接重新盲写复习啦（累计复习次数与熟练度均已保留）。
      </div>
    `;
  }

  // 页面跨天保持打开时，切回标签页自动检测日期变化并触发每日重置
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    const count = runDailyAutoResetIfNeeded();
    refreshAllMetaViews();
    if (count > 0 && activeProblemId) {
      selectProblem(activeProblemId);
      document.getElementById("consoleBody").innerHTML = `
        <div class="result-banner info">
          🌅 新的一天！已自动将 ${count} 道之前做过的题重置为空模板，可以直接重新盲写复习啦。
        </div>
      `;
    }
  });

  // 后台静默预热 Pyodide（打开页面后自动加载，点运行时基本秒开）
  ensurePyodide().catch(() => {});
})();
