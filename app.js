// ==========================================
// CA Inter Study Tracker — Enhanced App Logic
// New Features: Chapter Weightage, PYQs, Notes,
// Advanced Stats, Manual Log Entry
// ==========================================

const CA_SUBJECTS = {
  group1: {
    label: "Group I",
    subjects: [
      {
        id: "advanced_accounting", name: "Advanced Accounting", code: "Paper 1", short: "Adv. Acctg.",
        chapters: [
          "Introduction to Accounting Standards",
          "Framework for Preparation and Presentation of Financial Statements",
          "Applicability of Accounting Standards",
          "AS 1 – Disclosure of Accounting Policies",
          "AS 2 – Valuation of Inventories",
          "AS 3 – Cash Flow Statements",
          "AS 4 – Contingencies and Events Occurring After the Balance Sheet Date",
          "AS 5 – Net Profit or Loss, Prior Period Items and Changes in Accounting Policies",
          "AS 7 – Construction Contracts",
          "AS 9 – Revenue Recognition",
          "AS 10 – Property, Plant and Equipment",
          "AS 11 – Effects of Changes in Foreign Exchange Rates",
          "AS 12 – Accounting for Government Grants",
          "AS 13 – Accounting for Investments",
          "AS 14 – Accounting for Amalgamations",
          "AS 15 – Employee Benefits",
          "AS 16 – Borrowing Costs",
          "AS 17 – Segment Reporting",
          "AS 18 – Related Party Disclosures",
          "AS 19 – Leases",
          "AS 20 – Earnings Per Share",
          "AS 21 – Consolidated Financial Statements",
          "AS 22 – Accounting for Taxes on Income",
          "AS 23 – Accounting for Investments in Associates in CFS",
          "AS 24 – Discontinuing Operations",
          "AS 25 – Interim Financial Reporting",
          "AS 26 – Intangible Assets",
          "AS 27 – Financial Reporting of Interests in Joint Ventures",
          "AS 28 – Impairment of Assets",
          "AS 29 – Provisions, Contingent Liabilities and Contingent Assets",
          "Financial Statements of Companies",
          "Buyback of Securities",
          "Amalgamation of Companies",
          "Accounting for Reconstruction of Companies",
          "Accounting for Branches including Foreign Branches"
        ]
      },
      {
        id: "corporate_laws", name: "Corporate & Other Laws", code: "Paper 2", short: "Corp. Laws",
        chapters: [
          "Preliminary",
          "Incorporation of Company and Matters Incidental Thereto",
          "Prospectus and Allotment of Securities",
          "Share Capital and Debentures",
          "Acceptance of Deposits by Companies",
          "Registration of Charges",
          "Management and Administration",
          "Declaration and Payment of Dividend",
          "Accounts of Companies",
          "Audit and Auditors",
          "Companies Incorporated Outside India",
          "The Limited Liability Partnership Act, 2008",
          "The General Clauses Act, 1897",
          "Interpretation of Statutes",
          "The Foreign Exchange Management Act, 1999"
        ]
      },
      {
        id: "income_tax", name: "Taxation – Income Tax", code: "Paper 3A", short: "Income Tax",
        chapters: [
          "Basic Concepts",
          "Residence and Scope of Total Income",
          "Heads of Income",
          "Income from Salary",
          "Income from House Property",
          "Capital Gains",
          "Profit or Gain from Business or Profession",
          "Income from Other Sources",
          "Income of Other Persons Included in Assessee's Total Income",
          "Aggregation of Income, Set-Off and Carry Forward of Losses",
          "Deductions from Gross Total Income",
          "Advance Tax, TDS and Tax Collection at Source",
          "Provisions for Filing Return of Income and Self-Assessment",
          "Income Tax Liabilities – Computation and Optimization"
        ]
      },
      {
        id: "gst", name: "Taxation – GST", code: "Paper 3B", short: "GST",
        chapters: [
          "GST in India – Introduction",
          "Supply",
          "Charge of GST",
          "Place of Supply",
          "Exemption from GST",
          "Time of Supply",
          "Value of Supply"
        ]
      }
    ]
  },
  group2: {
    label: "Group II",
    subjects: [
      {
        id: "cost_accounting", name: "Cost & Management Accounting", code: "Paper 4", short: "Cost & MA",
        chapters: [
          "Introduction to Cost and Management Accounting",
          "Material Cost",
          "Employee Cost and Direct Expenses",
          "Overheads – Absorption Costing Method",
          "Activity Based Costing",
          "Cost Sheet",
          "Cost Accounting Systems",
          "Unit and Batch Costing",
          "Job Costing",
          "Process and Operation Costing",
          "Joint Products and By Products",
          "Service Costing",
          "Standard Costing",
          "Marginal Costing",
          "Budgets and Budgetary Control"
        ]
      },
      {
        id: "auditing", name: "Auditing & Ethics", code: "Paper 5", short: "Auditing",
        chapters: [
          "Nature, Objective and Scope of Audit",
          "Audit Strategy, Audit Planning and Audit Programme",
          "Risk Assessment and Internal Control",
          "Audit Evidence",
          "Audit of Items of Financial Statements",
          "Audit Documentation",
          "Completion and Review",
          "Audit Report",
          "Special Features of Audit of Different Type of Entities",
          "Audit of Banks",
          "Ethics and Terms of Audit Engagements"
        ]
      },
      {
        id: "financial_management", name: "Financial Management", code: "Paper 6A", short: "Fin. Mgmt.",
        chapters: [
          "Scope and Objectives of Financial Management",
          "Types of Financing",
          "Financial Analysis and Planning – Ratio Analysis",
          "Cost of Capital",
          "Financing Decisions: Capital Structure",
          "Financing Decisions: Leverages",
          "Investment Decisions",
          "Dividend Decision",
          "Management of Working Capital"
        ]
      },
      {
        id: "strategic_management", name: "Strategic Management", code: "Paper 6B", short: "Strat. Mgmt.",
        chapters: [
          "Introduction to Strategic Management",
          "Strategic Analysis: External Environment",
          "Strategic Analysis: Internal Environment",
          "Strategic Choices",
          "Strategy Implementation and Evaluation"
        ]
      }
    ]
  }
};

// ---- Storage Keys ----
const STORAGE_KEY       = 'ca_study_logs';
const PREFS_KEY         = 'ca_study_prefs';
const WEIGHTAGE_KEY     = 'ca_study_weightage';
const PYQ_KEY           = 'ca_study_pyq';
const NOTES_KEY         = 'ca_study_notes';

// ---- Storage Helpers ----
function getLogs()     { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); } catch { return []; } }
function saveLogs(l)   { localStorage.setItem(STORAGE_KEY, JSON.stringify(l)); }
function getPrefs()    { try { return JSON.parse(localStorage.getItem(PREFS_KEY)||'{}'); } catch { return {}; } }
function savePrefs(p)  { localStorage.setItem(PREFS_KEY, JSON.stringify({ ...getPrefs(), ...p })); }
function getWeightage(){ try { return JSON.parse(localStorage.getItem(WEIGHTAGE_KEY)||'{}'); } catch { return {}; } }
function saveWeightage(w){ localStorage.setItem(WEIGHTAGE_KEY, JSON.stringify(w)); }
function getPYQs()     { try { return JSON.parse(localStorage.getItem(PYQ_KEY)||'[]'); } catch { return []; } }
function savePYQs(p)   { localStorage.setItem(PYQ_KEY, JSON.stringify(p)); }
function getNotes()    { try { return JSON.parse(localStorage.getItem(NOTES_KEY)||'[]'); } catch { return []; } }
function saveNotes(n)  { localStorage.setItem(NOTES_KEY, JSON.stringify(n)); }

// ---- Utility ----
function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
function formatHours(seconds) {
  const h = seconds / 3600;
  return h >= 1 ? `${h.toFixed(1)}h` : `${Math.round(seconds/60)}m`;
}
function todayStr() { return new Date().toISOString().slice(0, 10); }
function weekAgoStr() { const d = new Date(); d.setDate(d.getDate()-6); return d.toISOString().slice(0,10); }
function monthAgoStr() { const d = new Date(); d.setDate(d.getDate()-29); return d.toISOString().slice(0,10); }
function toast(msg, type='') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast show ${type}`;
  setTimeout(() => { el.className = 'toast'; }, 2800);
}
function allSubjects() { return [...CA_SUBJECTS.group1.subjects, ...CA_SUBJECTS.group2.subjects]; }
function findSubject(id) { return allSubjects().find(s => s.id === id); }

// ---- Ring Progress ----
const RING_CIRC = 2 * Math.PI * 100;
function setRing(ratio, mode='study') {
  const ring = document.getElementById('ringProgress');
  const offset = RING_CIRC * (1 - Math.max(0, Math.min(1, ratio)));
  ring.style.strokeDashoffset = offset;
  ring.className = 'ring-progress' + (mode === 'break' ? ' break-mode' : ' running');
}
function resetRing() {
  const ring = document.getElementById('ringProgress');
  ring.style.strokeDashoffset = RING_CIRC;
  ring.className = 'ring-progress';
}

// ==========================================
// TIMER ENGINE
// ==========================================
let timerState = {
  mode: 'stopwatch', running: false, elapsed: 0, display: 0,
  target: 0, startTs: null, intervalId: null,
  pomoSession: 0, pomoPhase: 'focus', pomoFocusLeft: 0, savedElapsed: 0,
};

function getTimerConfig() {
  return {
    countdownSecs: (parseInt(document.getElementById('timerHours').value)||0)*3600 + (parseInt(document.getElementById('timerMinutes').value)||0)*60,
    pomoFocus: (parseInt(document.getElementById('pomoFocus').value)||25)*60,
    pomoShort: (parseInt(document.getElementById('pomoShort').value)||5)*60,
    pomoLong:  (parseInt(document.getElementById('pomoLong').value)||15)*60,
  };
}

function startTimer() {
  if (timerState.running) return;
  timerState.running = true;
  timerState.startTs = Date.now() - timerState.elapsed * 1000;
  const cfg = getTimerConfig();
  if (timerState.mode === 'timer') {
    if (!timerState.target) timerState.target = cfg.countdownSecs;
    if (!timerState.display) timerState.display = cfg.countdownSecs;
  }
  if (timerState.mode === 'pomodoro') {
    if (timerState.pomoSession === 0 && timerState.pomoPhase === 'focus') {
      timerState.pomoFocusLeft = cfg.pomoFocus;
      timerState.display = cfg.pomoFocus;
    }
    updatePomoUI();
  }
  timerState.intervalId = setInterval(tickTimer, 500);
  updateTimerBtn();
  document.getElementById('saveBtn').disabled = false;
}

function tickTimer() {
  const cfg = getTimerConfig();
  const now = Date.now();
  const rawElapsed = Math.floor((now - timerState.startTs) / 1000);
  if (timerState.mode === 'stopwatch') {
    timerState.elapsed = rawElapsed;
    timerState.display = rawElapsed;
    setRing(Math.min(rawElapsed / 7200, 1));
    document.getElementById('timerDigits').textContent = formatDuration(rawElapsed);
    document.getElementById('timerLabel').textContent = 'Studying…';
  } else if (timerState.mode === 'timer') {
    timerState.elapsed = rawElapsed;
    const remaining = Math.max(0, timerState.target - rawElapsed);
    timerState.display = remaining;
    setRing(remaining / timerState.target);
    document.getElementById('timerDigits').textContent = formatDuration(remaining);
    document.getElementById('timerLabel').textContent = remaining > 0 ? 'Time remaining' : '✓ Done!';
    if (remaining === 0) { pauseTimer(); playBeep(); toast('⏰ Timer complete! Great work!', 'success'); }
  } else if (timerState.mode === 'pomodoro') {
    const phaseElapsed = Math.floor((now - timerState.startTs) / 1000) - timerState.savedElapsed;
    let phaseTotal;
    if (timerState.pomoPhase === 'focus') {
      phaseTotal = cfg.pomoFocus;
      timerState.elapsed = timerState.savedElapsed + phaseElapsed;
      const remaining = Math.max(0, phaseTotal - phaseElapsed);
      setRing(remaining / phaseTotal, 'study');
      document.getElementById('timerDigits').textContent = formatDuration(remaining);
      if (remaining === 0) {
        timerState.savedElapsed += phaseElapsed;
        timerState.pomoSession++;
        const isLong = timerState.pomoSession % 4 === 0;
        timerState.pomoPhase = isLong ? 'long' : 'short';
        timerState.startTs = now;
        updatePomoUI(); playBeep();
        toast(`🎉 Focus done! Take a ${isLong ? 'long' : 'short'} break.`, 'success');
      }
    } else {
      phaseTotal = timerState.pomoPhase === 'long' ? cfg.pomoLong : cfg.pomoShort;
      const remaining = Math.max(0, phaseTotal - phaseElapsed);
      setRing(remaining / phaseTotal, 'break');
      document.getElementById('timerDigits').textContent = formatDuration(remaining);
      if (remaining === 0) {
        timerState.pomoPhase = 'focus'; timerState.startTs = now;
        updatePomoUI(); playBeep(); toast('🔁 Break over! Back to focus.', '');
      }
    }
    updatePomoUI();
  }
}

function pauseTimer() {
  if (!timerState.running) return;
  clearInterval(timerState.intervalId);
  timerState.running = false;
  if (timerState.mode === 'stopwatch' || timerState.mode === 'timer')
    timerState.elapsed = Math.floor((Date.now() - timerState.startTs) / 1000);
  updateTimerBtn();
}

function resetTimer() {
  clearInterval(timerState.intervalId);
  timerState = {
    mode: timerState.mode, running: false, elapsed: 0, display: 0,
    target: 0, startTs: null, intervalId: null,
    pomoSession: 0, pomoPhase: 'focus', pomoFocusLeft: 0, savedElapsed: 0
  };
  resetRing();
  document.getElementById('timerDigits').textContent = '00:00:00';
  document.getElementById('timerLabel').textContent = 'Ready to study';
  document.getElementById('saveBtn').disabled = true;
  updateTimerBtn(); updatePomoUI();
  localStorage.removeItem(TIMER_STATE_KEY); // clear any saved background state
}

function updateTimerBtn() {
  document.getElementById('startBtn').textContent = timerState.running ? '⏸ Pause' : '▶ Start';
}

function updatePomoUI() {
  const wrap = document.getElementById('pomodoroCount');
  const circles = document.getElementById('pomoCircles');
  const phase = document.getElementById('pomoPhase');
  if (timerState.mode !== 'pomodoro') { wrap.style.display = 'none'; return; }
  wrap.style.display = 'flex';
  circles.innerHTML = Array.from({ length: 4 }, (_, i) => {
    let cls = 'pomo-dot';
    if (i < timerState.pomoSession % 4) cls += ' done';
    if (i === timerState.pomoSession % 4 && timerState.running) cls += ' active';
    return `<span class="${cls}"></span>`;
  }).join('');
  phase.textContent = timerState.pomoPhase === 'focus' ? '🎯 Focus Session'
    : timerState.pomoPhase === 'short' ? '☕ Short Break' : '🛌 Long Break';
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.8);
  } catch {}
}

// ==========================================
// SUBJECTS & TOPICS DROPDOWNS
// ==========================================
function initDropdowns() {
  const subSel    = document.getElementById('subjectSelect');
  const paperSel  = document.getElementById('paperSelect');
  const topicSel  = document.getElementById('topicSelect');
  const filterSub = document.getElementById('filterSubject');
  const manualSub = document.getElementById('manualSubject');
  const resSub    = document.getElementById('resourceSubjectSelect');

  allSubjects().forEach(s => {
    subSel.appendChild(new Option(`${s.code} — ${s.name}`, s.id));
    filterSub.appendChild(new Option(s.name, s.id));
    manualSub.appendChild(new Option(`${s.code} — ${s.name}`, s.id));
    resSub.appendChild(new Option(`${s.code} — ${s.name}`, s.id));
  });

  subSel.addEventListener('change', () => {
    const sid = subSel.value;
    paperSel.innerHTML = '<option value="">— Choose Paper —</option>';
    topicSel.innerHTML = '<option value="">— Choose Chapter —</option>';
    topicSel.disabled = true;
    if (!sid) { paperSel.disabled = true; return; }
    const subj = findSubject(sid);
    if (!subj) return;
    paperSel.innerHTML = `<option value="${sid}">${subj.code} — ${subj.name}</option>`;
    paperSel.disabled = false;
    paperSel.value = sid;
    populateTopics(subj, topicSel);
    updateQuickStats(sid);
    savePrefs({ lastSubject: sid });
  });

  paperSel.addEventListener('change', () => {
    const sid = paperSel.value;
    if (!sid) return;
    populateTopics(findSubject(sid), topicSel);
  });

  manualSub.addEventListener('change', () => {
    const sid = manualSub.value;
    const mt = document.getElementById('manualTopic');
    mt.innerHTML = '<option value="">— Choose Chapter —</option>';
    if (!sid) { mt.disabled = true; return; }
    populateTopics(findSubject(sid), mt);
  });

  resSub.addEventListener('change', () => {
    const sid = resSub.value;
    document.getElementById('resourceTabs').style.display = sid ? 'flex' : 'none';
    if (sid) renderResourcePanel(sid, currentResTab);
  });

  const prefs = getPrefs();
  if (prefs.lastSubject) {
    subSel.value = prefs.lastSubject;
    subSel.dispatchEvent(new Event('change'));
  }

  // Set manual date default
  document.getElementById('manualDate').value = todayStr();
}

function populateTopics(subj, sel) {
  sel.innerHTML = '<option value="">— Choose Chapter —</option>';
  if (!subj) { sel.disabled = true; return; }
  subj.chapters.forEach(ch => sel.appendChild(new Option(ch, ch)));
  sel.disabled = false;
}

// ==========================================
// SAVE SESSION LOG (Timer)
// ==========================================
function saveSession() {
  const subjectId = document.getElementById('subjectSelect').value;
  const topic     = document.getElementById('topicSelect').value;
  const note      = document.getElementById('sessionNote').value.trim();
  const seconds   = timerState.elapsed;

  if (!subjectId) { toast('⚠ Please select a subject', 'error'); return; }
  if (seconds < 30) { toast('⚠ Session too short (min 30s)', 'error'); return; }

  const subj = findSubject(subjectId);
  const log = {
    id: Date.now().toString(),
    date: todayStr(),
    timestamp: new Date().toISOString(),
    subjectId,
    subjectName: subj?.name || subjectId,
    subjectCode: subj?.code || '',
    topic: topic || '',
    seconds,
    mode: timerState.mode,
    note,
    isManual: false
  };

  saveLogs([...getLogs(), log]);
  toast(`✓ Saved — ${formatHours(seconds)} for ${subj?.short || subjectId}`, 'success');
  resetTimer();
  document.getElementById('sessionNote').value = '';
  renderLogs(); updateQuickStats(subjectId);
}

// ==========================================
// MANUAL LOG ENTRY
// ==========================================
function toggleManualLog() {
  const form = document.getElementById('manualLogForm');
  const icon = document.getElementById('manualToggleIcon');
  const isOpen = form.style.display !== 'none';
  form.style.display = isOpen ? 'none' : 'block';
  icon.textContent = isOpen ? '▼' : '▲';
}

function saveManualLog() {
  const subjectId = document.getElementById('manualSubject').value;
  const topic     = document.getElementById('manualTopic').value;
  const date      = document.getElementById('manualDate').value;
  const hours     = parseInt(document.getElementById('manualHours').value) || 0;
  const mins      = parseInt(document.getElementById('manualMinutes').value) || 0;
  const note      = document.getElementById('manualNote').value.trim();
  const seconds   = hours * 3600 + mins * 60;

  if (!subjectId) { toast('⚠ Please select a subject', 'error'); return; }
  if (!date) { toast('⚠ Please select a date', 'error'); return; }
  if (seconds < 60) { toast('⚠ Duration must be at least 1 minute', 'error'); return; }

  const subj = findSubject(subjectId);
  const log = {
    id: `manual_${Date.now()}`,
    date,
    timestamp: new Date(`${date}T12:00:00`).toISOString(),
    subjectId,
    subjectName: subj?.name || subjectId,
    subjectCode: subj?.code || '',
    topic: topic || '',
    seconds,
    mode: 'manual',
    note,
    isManual: true
  };

  saveLogs([...getLogs(), log]);
  toast(`✓ Manual log added — ${formatHours(seconds)} for ${subj?.short || subjectId}`, 'success');
  // Reset form
  document.getElementById('manualSubject').value = '';
  document.getElementById('manualTopic').innerHTML = '<option value="">— Choose Chapter —</option>';
  document.getElementById('manualTopic').disabled = true;
  document.getElementById('manualDate').value = todayStr();
  document.getElementById('manualHours').value = '0';
  document.getElementById('manualMinutes').value = '30';
  document.getElementById('manualNote').value = '';
  renderLogs(); renderAnalytics();
}

// ==========================================
// LOGS RENDERING
// ==========================================
function renderLogs() {
  const container = document.getElementById('logsList');
  let logs = getLogs();
  const dateFilter = document.getElementById('filterDate').value;
  const subFilter  = document.getElementById('filterSubject').value;

  if (dateFilter) logs = logs.filter(l => l.date === dateFilter);
  if (subFilter)  logs = logs.filter(l => l.subjectId === subFilter);
  logs.sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  if (!logs.length) {
    container.innerHTML = `<div class="no-logs"><div class="icon">📭</div>No sessions found.<br>Start studying to see your logs here!</div>`;
    return;
  }

  const byDate = {};
  logs.forEach(l => { if (!byDate[l.date]) byDate[l.date] = []; byDate[l.date].push(l); });

  container.innerHTML = Object.entries(byDate).sort((a,b) => b[0].localeCompare(a[0])).map(([date, items]) => {
    const dateLabel = date === todayStr() ? '📅 Today'
      : new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short' });
    const totalSec = items.reduce((s, l) => s + l.seconds, 0);
    return `
      <div class="group-header">${dateLabel} — ${formatHours(totalSec)} total</div>
      ${items.map(log => renderLogCard(log)).join('')}
    `;
  }).join('');
}

function renderLogCard(log) {
  const manualBadge = log.isManual ? '<span class="log-tag manual-tag">✏️ Manual</span>' : '';
  return `
    <div class="log-card">
      <div class="log-header">
        <div>
          <div class="log-subject">${log.subjectCode} ${log.subjectName}</div>
          ${log.topic ? `<div class="log-topic">${log.topic}</div>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="log-duration">${formatHours(log.seconds)}</div>
          <button class="log-delete" onclick="deleteLog('${log.id}')">🗑</button>
        </div>
      </div>
      <div class="log-meta">
        <span class="log-tag">${new Date(log.timestamp).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</span>
        <span class="log-tag">${log.mode || 'study'}</span>
        ${log.seconds >= 3600 ? `<span class="log-tag">${(log.seconds/3600).toFixed(1)}h</span>` : ''}
        ${manualBadge}
      </div>
      ${log.note ? `<div class="log-note">"${log.note}"</div>` : ''}
    </div>
  `;
}

function deleteLog(id) {
  if (!confirm('Delete this log?')) return;
  saveLogs(getLogs().filter(l => l.id !== id));
  renderLogs(); renderAnalytics();
  toast('Log deleted');
}

// ==========================================
// ANALYTICS
// ==========================================
let currentPeriod = 'day';

function filterByPeriod(logs, period) {
  const today = todayStr();
  if (period === 'day')   return logs.filter(l => l.date === today);
  if (period === 'week')  return logs.filter(l => l.date >= weekAgoStr());
  if (period === 'month') return logs.filter(l => l.date >= monthAgoStr());
  return logs;
}

function renderAnalytics() {
  const allLogs = getLogs();
  const logs = filterByPeriod(allLogs, currentPeriod);
  renderSummary(logs, currentPeriod);
  renderEnhancedStats(allLogs, logs);
  renderSubjectChart(logs);
  renderTrendChart(allLogs, currentPeriod);
  renderDowChart(allLogs);
}

function renderSummary(logs, period) {
  const totalSec     = logs.reduce((sum, l) => sum + l.seconds, 0);
  const uniqueDays   = [...new Set(logs.map(l => l.date))].length;
  const avgSec       = uniqueDays > 0 ? totalSec / uniqueDays : 0;
  const sessions     = logs.length;
  const uniqueSubjects = [...new Set(logs.map(l => l.subjectId))].length;

  const allDays = [...new Set(getLogs().map(l => l.date))].sort();
  let streak = 0, d = new Date();
  while (true) {
    const s = d.toISOString().slice(0, 10);
    if (allDays.includes(s)) { streak++; d.setDate(d.getDate()-1); } else break;
  }

  document.getElementById('summaryGrid').innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Total Time</div>
      <div class="stat-value">${(totalSec/3600).toFixed(1)}<span class="unit">h</span></div>
      <div class="stat-sub">${sessions} sessions</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Daily Average</div>
      <div class="stat-value">${(avgSec/3600).toFixed(1)}<span class="unit">h</span></div>
      <div class="stat-sub">over ${uniqueDays} day${uniqueDays!==1?'s':''}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Subjects Covered</div>
      <div class="stat-value">${uniqueSubjects}<span class="unit"> / 8</span></div>
      <div class="stat-sub">of 8 CA Inter papers</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Study Streak</div>
      <div class="stat-value">${streak}<span class="unit"> days</span></div>
      <div class="stat-sub">${streak>=7?'🔥 On fire!':streak>0?'Keep going!':'Start today!'}</div>
    </div>
  `;
}

// ==========================================
// ENHANCED STATS — Avg hours, Most studied, etc.
// ==========================================
function renderEnhancedStats(allLogs, periodLogs) {
  const el = document.getElementById('enhancedStats');
  if (!allLogs.length) { el.innerHTML = ''; return; }

  // Most studied subject (all time)
  const bySubj = {};
  allLogs.forEach(l => { bySubj[l.subjectId] = (bySubj[l.subjectId]||0) + l.seconds; });
  const topSubjId = Object.entries(bySubj).sort((a,b)=>b[1]-a[1])[0];
  const topSubj = topSubjId ? findSubject(topSubjId[0]) : null;

  // Most studied chapter (all time)
  const byCh = {};
  allLogs.forEach(l => { if (l.topic) { byCh[l.topic] = (byCh[l.topic]||0) + l.seconds; } });
  const topChEntry = Object.entries(byCh).sort((a,b)=>b[1]-a[1])[0];

  // Avg hours per study day (all time)
  const dayTotals = {};
  allLogs.forEach(l => { dayTotals[l.date] = (dayTotals[l.date]||0) + l.seconds; });
  const dayVals = Object.values(dayTotals);
  const avgPerDay = dayVals.length ? dayVals.reduce((a,b)=>a+b,0)/dayVals.length : 0;
  const maxDay = dayVals.length ? Math.max(...dayVals) : 0;
  const maxDayDate = dayVals.length ? Object.entries(dayTotals).sort((a,b)=>b[1]-a[1])[0][0] : null;

  // Best subject this period
  const periodBySubj = {};
  periodLogs.forEach(l => { periodBySubj[l.subjectId] = (periodBySubj[l.subjectId]||0) + l.seconds; });
  const periodTop = Object.entries(periodBySubj).sort((a,b)=>b[1]-a[1])[0];
  const periodTopSubj = periodTop ? findSubject(periodTop[0]) : null;

  el.innerHTML = `
    <div class="enhanced-stats-grid">
      <div class="enh-stat-card accent-gold">
        <div class="enh-icon">🏆</div>
        <div class="enh-label">Most Studied</div>
        <div class="enh-value">${topSubj ? topSubj.short : '—'}</div>
        <div class="enh-sub">${topSubjId ? formatHours(topSubjId[1]) : ''} all time</div>
      </div>
      <div class="enh-stat-card accent-green">
        <div class="enh-icon">📊</div>
        <div class="enh-label">Avg Study Day</div>
        <div class="enh-value">${(avgPerDay/3600).toFixed(1)}<span class="enh-unit">h</span></div>
        <div class="enh-sub">across ${dayVals.length} days</div>
      </div>
      <div class="enh-stat-card accent-blue">
        <div class="enh-icon">🔥</div>
        <div class="enh-label">Best Day</div>
        <div class="enh-value">${maxDay ? formatHours(maxDay) : '—'}</div>
        <div class="enh-sub">${maxDayDate ? new Date(maxDayDate+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}) : ''}</div>
      </div>
      <div class="enh-stat-card accent-purple">
        <div class="enh-icon">📌</div>
        <div class="enh-label">Top Chapter</div>
        <div class="enh-value enh-value-sm">${topChEntry ? topChEntry[0].split('—')[0].trim().slice(0,18) : '—'}</div>
        <div class="enh-sub">${topChEntry ? formatHours(topChEntry[1]) : ''}</div>
      </div>
      ${periodTopSubj ? `
      <div class="enh-stat-card accent-orange" style="grid-column:1/-1;">
        <div class="enh-icon">⭐</div>
        <div class="enh-label">Period Focus</div>
        <div class="enh-value">${periodTopSubj.short}</div>
        <div class="enh-sub">${formatHours(periodTop[1])} in this period</div>
      </div>` : ''}
    </div>
  `;
}

function renderSubjectChart(logs) {
  const subjects = allSubjects();
  const bySubject = {};
  logs.forEach(l => { bySubject[l.subjectId] = (bySubject[l.subjectId]||0) + l.seconds; });
  const rows = subjects.map((s,i) => ({s, sec: bySubject[s.id]||0, idx:i}))
    .filter(r => r.sec > 0).sort((a,b)=>b.sec-a.sec);

  if (!rows.length) {
    document.getElementById('subjectChart').innerHTML = '<div style="color:var(--text-muted);font-size:13px;padding:12px 0;">No data for this period</div>';
    return;
  }
  const maxSec = rows[0].sec;
  document.getElementById('subjectChart').innerHTML = rows.map(r => `
    <div class="bar-row">
      <div class="bar-label" title="${r.s.name}">${r.s.short}</div>
      <div class="bar-track">
        <div class="bar-fill" data-color="${r.idx%8}" style="width:${(r.sec/maxSec*100).toFixed(1)}%"></div>
      </div>
      <div class="bar-val">${formatHours(r.sec)}</div>
    </div>
  `).join('');
}

function renderTrendChart(allLogs, period) {
  let days = period==='day'?1:period==='week'?7:period==='month'?30:14;
  const dates = [];
  for (let i=days-1;i>=0;i--) { const d=new Date(); d.setDate(d.getDate()-i); dates.push(d.toISOString().slice(0,10)); }
  const byDate = {};
  allLogs.forEach(l => { byDate[l.date] = (byDate[l.date]||0) + l.seconds; });
  const vals = dates.map(d => byDate[d]||0);
  const maxVal = Math.max(...vals, 1);
  document.getElementById('trendChart').innerHTML = dates.map((d,i) => {
    const h = vals[i]/3600;
    const pct = Math.max((vals[i]/maxVal)*100, vals[i]>0?4:0);
    const label = new Date(d+'T00:00:00').toLocaleDateString('en-IN',{weekday:'short'}).slice(0,2);
    return `
      <div class="trend-col">
        <div class="trend-bar-wrap">
          <div class="trend-bar" style="height:${pct}%" data-val="${h.toFixed(1)}h"></div>
        </div>
        <div class="trend-label">${label}</div>
      </div>
    `;
  }).join('');
}

function renderDowChart(allLogs) {
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const sums=[0,0,0,0,0,0,0], counts=[0,0,0,0,0,0,0], seen={};
  allLogs.forEach(l => {
    const dow = new Date(l.date+'T00:00:00').getDay();
    sums[dow] += l.seconds;
    const key=`${dow}-${l.date}`;
    if (!seen[key]) { counts[dow]++; seen[key]=true; }
  });
  const avgs = sums.map((s,i) => counts[i]>0?s/counts[i]:0);
  const maxAvg = Math.max(...avgs,1);
  document.getElementById('dowChart').innerHTML = days.map((d,i) => `
    <div class="bar-row">
      <div class="bar-label">${d}</div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(avgs[i]/maxAvg*100).toFixed(1)}%"></div>
      </div>
      <div class="bar-val">${avgs[i]>0?formatHours(avgs[i]):'—'}</div>
    </div>
  `).join('');
}

// ==========================================
// SUBJECTS TAB
// ==========================================
function renderSubjectsTab() {
  const logs = getLogs();
  const bySubject={}, byTopic={};
  logs.forEach(l => {
    bySubject[l.subjectId] = (bySubject[l.subjectId]||0) + l.seconds;
    const key=`${l.subjectId}::${l.topic}`;
    byTopic[key] = (byTopic[key]||0) + l.seconds;
  });

  const weightage = getWeightage();
  const container = document.getElementById('subjectsList');
  const groups = [CA_SUBJECTS.group1, CA_SUBJECTS.group2];
  container.innerHTML = groups.map(g => `
    <div class="group-header">${g.label}</div>
    ${g.subjects.map(s => {
      const totalSec = bySubject[s.id]||0;
      const topicRows = s.chapters.map(ch => {
        const sec = byTopic[`${s.id}::${ch}`]||0;
        const w = weightage[s.id]?.[ch] || 0;
        const wBadge = w ? `<span class="weight-badge">${w}%</span>` : '';
        return sec > 0 || w > 0 ? `
          <div class="topic-row">
            <div class="topic-name">${ch} ${wBadge}</div>
            <div class="topic-hours">${sec>0?formatHours(sec):'—'}</div>
          </div>
        ` : '';
      }).filter(Boolean).join('');

      return `
        <div class="subject-item" id="subj-${s.id}">
          <div class="subject-header" onclick="toggleSubject('${s.id}')">
            <div>
              <div class="subject-name">${s.name}</div>
              <div class="subject-code">${s.code}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button class="weight-edit-btn" onclick="event.stopPropagation();openWeightageModal('${s.id}')">⚖️ Weightage</button>
              <div class="subject-hours">${totalSec>0?formatHours(totalSec):'—'}</div>
              <div class="subject-expand">▼</div>
            </div>
          </div>
          <div class="subject-topics">
            ${topicRows || '<div style="color:var(--text-muted);font-size:12px;padding:8px 0;">No sessions recorded yet</div>'}
          </div>
        </div>
      `;
    }).join('')}
  `).join('');
}

function toggleSubject(id) {
  document.getElementById(`subj-${id}`).classList.toggle('open');
}

// ==========================================
// QUICK STATS
// ==========================================
function updateQuickStats(subjectId) {
  if (!subjectId) return;
  const logs = getLogs().filter(l => l.subjectId === subjectId);
  const today = logs.filter(l => l.date === todayStr());
  const totalSec = logs.reduce((s,l)=>s+l.seconds,0);
  const todaySec = today.reduce((s,l)=>s+l.seconds,0);
  document.getElementById('quickStats').innerHTML = `
    <div class="qs-card">
      <div class="qs-label">Today</div>
      <div class="qs-value">${formatHours(todaySec)}</div>
      <div class="qs-sub">${today.length} session${today.length!==1?'s':''}</div>
    </div>
    <div class="qs-card">
      <div class="qs-label">All Time</div>
      <div class="qs-value">${formatHours(totalSec)}</div>
      <div class="qs-sub">${logs.length} sessions total</div>
    </div>
  `;
}

// ==========================================
// CHAPTER WEIGHTAGE MODAL
// ==========================================
function openWeightageModal(subjectId) {
  const subj = findSubject(subjectId);
  if (!subj) return;
  const weightage = getWeightage();
  const existing = weightage[subjectId] || {};

  document.getElementById('weightageModalSubj').textContent = `${subj.code} — ${subj.name}`;
  document.getElementById('weightageFormRows').innerHTML = subj.chapters.map(ch => `
    <div class="weight-row">
      <div class="weight-ch-name">${ch}</div>
      <div class="weight-input-wrap">
        <input type="number" class="weight-input" data-chapter="${ch}" 
          value="${existing[ch]||''}" min="0" max="100" placeholder="0" />
        <span class="weight-pct-label">%</span>
      </div>
    </div>
  `).join('');

  // Total display
  const totalEl = document.createElement('div');
  totalEl.className = 'weight-total';
  totalEl.id = 'weightageTotal';
  document.getElementById('weightageFormRows').appendChild(totalEl);
  updateWeightageTotal();

  document.getElementById('weightageModal').style.display = 'flex';
  document.getElementById('weightageFormRows').querySelectorAll('.weight-input').forEach(inp => {
    inp.addEventListener('input', updateWeightageTotal);
  });

  document.getElementById('saveWeightage').onclick = () => saveWeightageData(subjectId);
}

function updateWeightageTotal() {
  const inputs = document.querySelectorAll('.weight-input');
  const total = Array.from(inputs).reduce((s,i)=>s+(parseFloat(i.value)||0),0);
  const el = document.getElementById('weightageTotal');
  if (el) {
    el.innerHTML = `<span>Total: <strong style="color:${total>100?'var(--red)':total===100?'var(--green)':'var(--gold)'}">${total.toFixed(0)}%</strong>${total===100?' ✓':total>100?' ⚠ Over 100%':''}</span>`;
  }
}

function saveWeightageData(subjectId) {
  const inputs = document.querySelectorAll('.weight-input');
  const data = {};
  inputs.forEach(inp => { const v=parseFloat(inp.value)||0; if(v>0) data[inp.dataset.chapter]=v; });
  const weightage = getWeightage();
  weightage[subjectId] = data;
  saveWeightage(weightage);
  document.getElementById('weightageModal').style.display = 'none';
  toast('⚖️ Weightage saved!', 'success');
  renderSubjectsTab();
}

// ==========================================
// RESOURCES TAB — PYQs & Notes
// ==========================================
let currentResTab = 'weightage';
let currentResSubject = '';

function initResourceTabs() {
  document.querySelectorAll('.res-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.res-tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      currentResTab = tab.dataset.res;
      const sid = document.getElementById('resourceSubjectSelect').value;
      if (sid) renderResourcePanel(sid, currentResTab);
    });
  });
}

function renderResourcePanel(subjectId, tab) {
  currentResSubject = subjectId;
  const subj = findSubject(subjectId);

  // Hide all panels
  document.querySelectorAll('.res-panel').forEach(p=>p.style.display='none');
  const panel = document.getElementById(`res-${tab}`);
  if (panel) panel.style.display='block';

  if (tab === 'weightage') renderWeightagePanel(subjectId, subj);
  else if (tab === 'pyq') renderPYQPanel(subjectId, subj);
  else if (tab === 'notes') renderNotesPanel(subjectId, subj);
}

function renderWeightagePanel(subjectId, subj) {
  const panel = document.getElementById('res-weightage');
  const weightage = getWeightage();
  const data = weightage[subjectId] || {};
  const totalW = Object.values(data).reduce((s,v)=>s+v,0);
  const logs = getLogs().filter(l=>l.subjectId===subjectId);
  const totalStudy = logs.reduce((s,l)=>s+l.seconds,0);
  const byChapter = {};
  logs.forEach(l=>{ if(l.topic) byChapter[l.topic]=(byChapter[l.topic]||0)+l.seconds; });

  const hasWeightage = Object.keys(data).length > 0;

  panel.innerHTML = `
    <div class="res-section-header">
      <span>⚖️ Chapter Weightage — ${subj.name}</span>
      <button class="small-btn" onclick="openWeightageModal('${subjectId}')">✏️ Edit</button>
    </div>
    ${!hasWeightage ? `
      <div class="res-empty">
        <div class="res-icon">⚖️</div>
        <p>No weightage set yet.</p>
        <button class="ctrl-btn primary" onclick="openWeightageModal('${subjectId}')">Set Chapter Weightage</button>
      </div>
    ` : `
      <div class="weightage-list">
        ${subj.chapters.map(ch => {
          const w = data[ch]||0;
          const studiedSec = byChapter[ch]||0;
          const studiedPct = totalStudy>0 ? (studiedSec/totalStudy*100) : 0;
          const covered = w > 0 && studiedSec > 0;
          return `
            <div class="weightage-item ${!w?'zero-weight':''}">
              <div class="wi-header">
                <span class="wi-name">${ch}</span>
                <span class="wi-marks">${w>0?`${w}%`:''}</span>
              </div>
              ${w>0?`
                <div class="wi-bars">
                  <div class="wi-bar-wrap">
                    <div class="wi-bar-label">Exam Weight</div>
                    <div class="wi-bar-track"><div class="wi-bar-fill gold" style="width:${Math.min(w/Math.max(...Object.values(data),1)*100,100)}%"></div></div>
                  </div>
                  <div class="wi-bar-wrap">
                    <div class="wi-bar-label">Study Time ${studiedSec>0?'('+formatHours(studiedSec)+')':''}</div>
                    <div class="wi-bar-track"><div class="wi-bar-fill green" style="width:${Math.min(studiedPct,100).toFixed(0)}%"></div></div>
                  </div>
                </div>
              `:w===0&&studiedSec>0?`<div class="wi-bars"><div class="wi-bar-wrap"><div class="wi-bar-label">Studied: ${formatHours(studiedSec)}</div></div></div>`:''}
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function renderPYQPanel(subjectId, subj) {
  const panel = document.getElementById('res-pyq');
  const pyqs = getPYQs().filter(q=>q.subjectId===subjectId);

  panel.innerHTML = `
    <div class="res-section-header">
      <span>📝 Past Year Questions — ${subj.name}</span>
      <button class="small-btn" onclick="openPYQModal('${subjectId}')">+ Add PYQ</button>
    </div>
    ${!pyqs.length ? `
      <div class="res-empty">
        <div class="res-icon">📝</div>
        <p>No PYQs added yet.</p>
        <button class="ctrl-btn primary" onclick="openPYQModal('${subjectId}')">Add First Question</button>
      </div>
    ` : `
      <div class="pyq-filters">
        <select onchange="filterPYQs('${subjectId}', this.value, document.getElementById('pyqDiffFilter').value)" id="pyqChFilter">
          <option value="">All Chapters</option>
          ${subj.chapters.map(ch=>`<option>${ch}</option>`).join('')}
        </select>
        <select id="pyqDiffFilter" onchange="filterPYQs('${subjectId}', document.getElementById('pyqChFilter').value, this.value)">
          <option value="">All Difficulty</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
      <div id="pyqList" class="pyq-list">
        ${renderPYQCards(pyqs)}
      </div>
    `}
  `;
}

function filterPYQs(subjectId, chapter, diff) {
  let pyqs = getPYQs().filter(q=>q.subjectId===subjectId);
  if (chapter) pyqs = pyqs.filter(q=>q.chapter===chapter);
  if (diff) pyqs = pyqs.filter(q=>q.difficulty===diff);
  const el = document.getElementById('pyqList');
  if (el) el.innerHTML = renderPYQCards(pyqs);
}

function renderPYQCards(pyqs) {
  if (!pyqs.length) return '<div class="res-empty"><p>No questions match filter.</p></div>';
  return pyqs.sort((a,b)=>b.id-a.id).map(q => `
    <div class="pyq-card">
      <div class="pyq-header">
        <div>
          <span class="pyq-year">${q.year}</span>
          ${q.marks?`<span class="pyq-marks">${q.marks} marks</span>`:''}
          <span class="diff-badge diff-${q.difficulty}">${q.difficulty}</span>
        </div>
        <button class="log-delete" onclick="deletePYQ(${q.id})">🗑</button>
      </div>
      ${q.chapter?`<div class="pyq-chapter">📌 ${q.chapter}</div>`:''}
      <div class="pyq-question">${q.question}</div>
      ${q.answer?`
        <div class="pyq-answer-wrap">
          <button class="toggle-answer-btn" onclick="toggleAnswer(this)">Show Answer ▼</button>
          <div class="pyq-answer" style="display:none;">${q.answer}</div>
        </div>
      `:''}
    </div>
  `).join('');
}

function toggleAnswer(btn) {
  const ans = btn.nextElementSibling;
  const isOpen = ans.style.display !== 'none';
  ans.style.display = isOpen ? 'none' : 'block';
  btn.textContent = isOpen ? 'Show Answer ▼' : 'Hide Answer ▲';
}

function renderNotesPanel(subjectId, subj) {
  const panel = document.getElementById('res-notes');
  const notes = getNotes().filter(n=>n.subjectId===subjectId);

  panel.innerHTML = `
    <div class="res-section-header">
      <span>🗒️ Notes — ${subj.name}</span>
      <button class="small-btn" onclick="openNotesModal('${subjectId}')">+ Add Note</button>
    </div>
    ${!notes.length ? `
      <div class="res-empty">
        <div class="res-icon">🗒️</div>
        <p>No notes added yet.</p>
        <button class="ctrl-btn primary" onclick="openNotesModal('${subjectId}')">Add First Note</button>
      </div>
    ` : `
      <div class="notes-list" id="notesList">
        ${renderNoteCards(notes)}
      </div>
    `}
  `;
}

function renderNoteCards(notes) {
  return notes.sort((a,b)=>b.id-a.id).map(n => `
    <div class="note-card">
      <div class="note-header">
        <div>
          <div class="note-title">${n.title || 'Untitled'}</div>
          ${n.chapter?`<div class="note-chapter">📌 ${n.chapter}</div>`:''}
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          ${n.tag?`<span class="note-tag-badge">${n.tag}</span>`:''}
          <button class="log-delete" onclick="deleteNote(${n.id})">🗑</button>
        </div>
      </div>
      <div class="note-content">${n.content}</div>
      <div class="note-date">${new Date(n.id).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
    </div>
  `).join('');
}

// ==========================================
// PYQ MODAL
// ==========================================
let currentPYQSubject = '';
let selectedDifficulty = 'medium';

function openPYQModal(subjectId) {
  currentPYQSubject = subjectId;
  const subj = findSubject(subjectId);
  const chSel = document.getElementById('pyqChapter');
  chSel.innerHTML = '<option value="">— Select Chapter —</option>';
  subj.chapters.forEach(ch => chSel.appendChild(new Option(ch, ch)));
  document.getElementById('pyqYear').value = '';
  document.getElementById('pyqMarks').value = '';
  document.getElementById('pyqQuestion').value = '';
  document.getElementById('pyqAnswer').value = '';
  selectedDifficulty = 'medium';
  document.querySelectorAll('.diff-pill').forEach(p=>p.classList.toggle('active',p.dataset.diff==='medium'));
  document.getElementById('pyqModal').style.display = 'flex';
}

function savePYQ() {
  const question = document.getElementById('pyqQuestion').value.trim();
  if (!question) { toast('⚠ Please enter a question', 'error'); return; }
  const pyq = {
    id: Date.now(),
    subjectId: currentPYQSubject,
    chapter: document.getElementById('pyqChapter').value,
    year: document.getElementById('pyqYear').value.trim() || 'Unknown',
    marks: parseInt(document.getElementById('pyqMarks').value)||0,
    question,
    answer: document.getElementById('pyqAnswer').value.trim(),
    difficulty: selectedDifficulty
  };
  savePYQs([...getPYQs(), pyq]);
  document.getElementById('pyqModal').style.display = 'none';
  toast('📝 PYQ saved!', 'success');
  renderResourcePanel(currentPYQSubject, 'pyq');
}

function deletePYQ(id) {
  if (!confirm('Delete this question?')) return;
  savePYQs(getPYQs().filter(q=>q.id!==id));
  renderResourcePanel(currentResSubject, 'pyq');
  toast('PYQ deleted');
}

// ==========================================
// NOTES MODAL
// ==========================================
let currentNoteSubject = '';

function openNotesModal(subjectId) {
  currentNoteSubject = subjectId;
  const subj = findSubject(subjectId);
  const chSel = document.getElementById('noteChapter');
  chSel.innerHTML = '<option value="">— Select Chapter —</option>';
  subj.chapters.forEach(ch => chSel.appendChild(new Option(ch, ch)));
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteContent').value = '';
  document.getElementById('noteTag').value = '';
  document.getElementById('notesModal').style.display = 'flex';
}

function saveNoteData() {
  const content = document.getElementById('noteContent').value.trim();
  if (!content) { toast('⚠ Please enter note content', 'error'); return; }
  const note = {
    id: Date.now(),
    subjectId: currentNoteSubject,
    chapter: document.getElementById('noteChapter').value,
    title: document.getElementById('noteTitle').value.trim(),
    content,
    tag: document.getElementById('noteTag').value.trim()
  };
  saveNotes([...getNotes(), note]);
  document.getElementById('notesModal').style.display = 'none';
  toast('🗒️ Note saved!', 'success');
  renderResourcePanel(currentNoteSubject, 'notes');
}

function deleteNote(id) {
  if (!confirm('Delete this note?')) return;
  saveNotes(getNotes().filter(n=>n.id!==id));
  renderResourcePanel(currentResSubject, 'notes');
  toast('Note deleted');
}

// ==========================================
// SHARE & EXPORT
// ==========================================
function generateShareText() {
  const logs = getLogs();
  const totalSec = logs.reduce((s,l)=>s+l.seconds,0);
  const today = logs.filter(l=>l.date===todayStr());
  const todaySec = today.reduce((s,l)=>s+l.seconds,0);
  const bySubject = {};
  logs.forEach(l => { bySubject[l.subjectName]=(bySubject[l.subjectName]||0)+l.seconds; });
  const subjLines = Object.entries(bySubject).sort((a,b)=>b[1]-a[1]).map(([n,s])=>`  • ${n}: ${formatHours(s)}`).join('\n');
  return `📚 CA Inter Study Report\n━━━━━━━━━━━━━━━━━━━━━━━━\n📅 Today: ${formatHours(todaySec)}\n📊 Total: ${formatHours(totalSec)} (${logs.length} sessions)\n\nHours by Subject:\n${subjLines}\n\nGenerated by CA Study Tracker ⚡`;
}

function initShareModal() {
  document.getElementById('shareBtn').addEventListener('click', () => { document.getElementById('shareModal').style.display='flex'; });
  document.getElementById('exportBtn').addEventListener('click', exportJSON);
  document.getElementById('closeShare').addEventListener('click', () => { document.getElementById('shareModal').style.display='none'; });
  document.getElementById('shareText').addEventListener('click', () => {
    const text = generateShareText();
    navigator.clipboard.writeText(text).then(()=>toast('📋 Copied to clipboard!','success')).catch(()=>{
      const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); toast('📋 Copied!','success');
    });
    document.getElementById('shareModal').style.display='none';
  });
  document.getElementById('shareJSON').addEventListener('click', ()=>{ exportJSON(); document.getElementById('shareModal').style.display='none'; });
  document.getElementById('shareWebShare').addEventListener('click', async()=>{
    const text=generateShareText();
    if (navigator.share) { try { await navigator.share({title:'CA Study Progress',text}); document.getElementById('shareModal').style.display='none'; } catch{} }
    else toast('Web Share not supported on this device','error');
  });
  document.getElementById('importData').addEventListener('click', ()=>document.getElementById('importFile').click());
  document.getElementById('importFile').addEventListener('change', e=>{
    const file=e.target.files[0]; if(!file) return;
    const reader=new FileReader();
    reader.onload=ev=>{
      try {
        const data=JSON.parse(ev.target.result);
        if (!Array.isArray(data)) throw new Error('Invalid');
        const existing=getLogs(), existingIds=new Set(existing.map(l=>l.id));
        const newLogs=data.filter(l=>!existingIds.has(l.id));
        saveLogs([...existing,...newLogs]);
        toast(`✓ Imported ${newLogs.length} new sessions`,'success');
        renderLogs(); renderAnalytics(); renderSubjectsTab();
        document.getElementById('shareModal').style.display='none';
      } catch { toast('Invalid file format','error'); }
    };
    reader.readAsText(file); e.target.value='';
  });
}

function exportJSON() {
  const data=JSON.stringify({logs:getLogs(),weightage:getWeightage(),pyqs:getPYQs(),notes:getNotes()},null,2);
  const blob=new Blob([data],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url; a.download=`ca-study-full-backup-${todayStr()}.json`; a.click();
  URL.revokeObjectURL(url);
  toast('📁 Full data exported!','success');
}

// ==========================================
// TIMER PERSISTENCE (survives backgrounding & page reload)
// ==========================================
const TIMER_STATE_KEY = 'ca_timer_state';

function persistTimerState() {
  if (!timerState.running && timerState.elapsed === 0) {
    localStorage.removeItem(TIMER_STATE_KEY);
    return;
  }
  const snapshot = {
    mode:         timerState.mode,
    running:      timerState.running,
    elapsed:      timerState.elapsed,
    target:       timerState.target,
    savedElapsed: timerState.savedElapsed,
    pomoSession:  timerState.pomoSession,
    pomoPhase:    timerState.pomoPhase,
    // Store the absolute wall-clock time the timer started so we can
    // compute how much time passed while the app was in the background
    startEpoch:   timerState.running ? timerState.startTs : null,
    subjectId:    document.getElementById('subjectSelect').value,
    topicVal:     document.getElementById('topicSelect').value,
    noteVal:      document.getElementById('sessionNote').value,
  };
  localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(snapshot));
}

function restoreTimerState() {
  try {
    const raw = localStorage.getItem(TIMER_STATE_KEY);
    if (!raw) return;
    const snap = JSON.parse(raw);

    // Reconcile elapsed time — even if tab was suspended
    let correctedElapsed = snap.elapsed;
    if (snap.running && snap.startEpoch) {
      correctedElapsed = Math.floor((Date.now() - snap.startEpoch) / 1000);
    }

    // If timer mode finished while we were away, treat as paused at 0
    if (snap.mode === 'timer' && correctedElapsed >= snap.target && snap.target > 0) {
      correctedElapsed = snap.target;
    }

    // Set mode pill UI
    document.querySelectorAll('.mode-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.mode === snap.mode);
    });
    document.getElementById('timerInputGroup').style.display    = snap.mode === 'timer'    ? '' : 'none';
    document.getElementById('pomodoroSettings').style.display   = snap.mode === 'pomodoro' ? '' : 'none';
    document.getElementById('pomodoroCount').style.display      = snap.mode === 'pomodoro' ? 'flex' : 'none';

    // Restore subject/topic selectors
    if (snap.subjectId) {
      const subSel = document.getElementById('subjectSelect');
      subSel.value = snap.subjectId;
      subSel.dispatchEvent(new Event('change'));
      setTimeout(() => {
        if (snap.topicVal) document.getElementById('topicSelect').value = snap.topicVal;
      }, 50);
    }
    if (snap.noteVal) document.getElementById('sessionNote').value = snap.noteVal;

    // Rebuild timerState from snapshot
    timerState = {
      mode:         snap.mode,
      running:      false,
      elapsed:      correctedElapsed,
      display:      correctedElapsed,
      target:       snap.target,
      startTs:      Date.now() - correctedElapsed * 1000,
      intervalId:   null,
      savedElapsed: snap.savedElapsed || 0,
      pomoSession:  snap.pomoSession  || 0,
      pomoPhase:    snap.pomoPhase    || 'focus',
      pomoFocusLeft: 0,
    };

    // Update the display to show the restored time
    document.getElementById('timerDigits').textContent = formatDuration(
      snap.mode === 'timer' ? Math.max(0, snap.target - correctedElapsed) : correctedElapsed
    );
    document.getElementById('timerLabel').textContent = snap.running ? 'Paused (was running)' : 'Paused';
    document.getElementById('saveBtn').disabled = correctedElapsed === 0;
    updateTimerBtn();
    updatePomoUI();

    if (correctedElapsed > 0) {
      toast('⏸ Timer restored — tap Start to continue', '');
    }
  } catch (e) {
    localStorage.removeItem(TIMER_STATE_KEY);
  }
}

// Auto-persist every 10 seconds while timer is running
setInterval(() => {
  if (timerState.running) persistTimerState();
}, 10000);

// ==========================================
// INIT
// ==========================================
function init() {
  // Tab switching
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      const panel=document.getElementById(`tab-${tab.dataset.tab}`);
      if (panel) panel.classList.add('active');
      if (tab.dataset.tab==='logs') renderLogs();
      if (tab.dataset.tab==='analytics') renderAnalytics();
      if (tab.dataset.tab==='subjects') renderSubjectsTab();
    });
  });

  // Timer controls
  document.getElementById('startBtn').addEventListener('click', ()=>{ if(timerState.running) pauseTimer(); else startTimer(); });
  document.getElementById('resetBtn').addEventListener('click', resetTimer);
  document.getElementById('saveBtn').addEventListener('click', saveSession);

  // Mode pills
  document.querySelectorAll('.mode-pill').forEach(pill=>{
    pill.addEventListener('click',()=>{
      if (timerState.running) { toast('Pause timer before switching mode','error'); return; }
      document.querySelectorAll('.mode-pill').forEach(p=>p.classList.remove('active'));
      pill.classList.add('active');
      timerState.mode = pill.dataset.mode;
      resetTimer();
      document.getElementById('timerInputGroup').style.display = pill.dataset.mode==='timer'?'':'none';
      document.getElementById('pomodoroSettings').style.display = pill.dataset.mode==='pomodoro'?'':'none';
      document.getElementById('pomodoroCount').style.display = pill.dataset.mode==='pomodoro'?'flex':'none';
    });
  });

  // Analytics period
  document.querySelectorAll('.period-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.period-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      currentPeriod = btn.dataset.period;
      renderAnalytics();
    });
  });

  // Filters
  document.getElementById('filterDate').addEventListener('change', renderLogs);
  document.getElementById('filterSubject').addEventListener('change', renderLogs);
  document.getElementById('clearFilter').addEventListener('click',()=>{
    document.getElementById('filterDate').value='';
    document.getElementById('filterSubject').value='';
    renderLogs();
  });
  document.getElementById('filterDate').value = todayStr();

  // Manual log
  document.getElementById('saveManualBtn').addEventListener('click', saveManualLog);

  // PYQ modal
  document.getElementById('closePYQ').addEventListener('click',()=>document.getElementById('pyqModal').style.display='none');
  document.getElementById('savePYQ').addEventListener('click', savePYQ);
  document.querySelectorAll('.diff-pill').forEach(p=>{
    p.addEventListener('click',()=>{
      document.querySelectorAll('.diff-pill').forEach(x=>x.classList.remove('active'));
      p.classList.add('active');
      selectedDifficulty = p.dataset.diff;
    });
  });

  // Notes modal
  document.getElementById('closeNote').addEventListener('click',()=>document.getElementById('notesModal').style.display='none');
  document.getElementById('saveNote').addEventListener('click', saveNoteData);

  // Weightage modal
  document.getElementById('closeWeightage').addEventListener('click',()=>document.getElementById('weightageModal').style.display='none');

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay=>{
    overlay.addEventListener('click', e=>{ if(e.target===overlay) overlay.style.display='none'; });
  });

  initDropdowns();
  initShareModal();
  initResourceTabs();
  renderLogs();
  renderAnalytics();

  // ---- Service Worker registration ----
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => {
        // Listen for a new SW waiting — prompt user to update
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              toast('🔄 App updated! Reload to get the latest version.', '');
            }
          });
        });
      })
      .catch(() => {});

    // Listen for messages from SW (e.g. sync complete)
    navigator.serviceWorker.addEventListener('message', event => {
      if (event.data && event.data.type === 'SYNC_COMPLETE') {
        toast('✅ ' + event.data.message, 'success');
      }
    });
  }

  // ---- Online / Offline indicator ----
  function updateOnlineStatus() {
    if (navigator.onLine) {
      toast('🌐 Back online', 'success');
    } else {
      toast('📵 You are offline — all data still saved locally', '');
    }
  }
  window.addEventListener('online',  updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  // ---- Page Visibility: persist & restore timer across backgrounding ----
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      // App going to background — save timer state so it survives
      persistTimerState();
    } else {
      // App coming back to foreground — reconcile elapsed time
      restoreTimerState();
    }
  });

  // Also restore on initial load in case of a hard reload while timer was running
  restoreTimerState();
}

document.addEventListener('DOMContentLoaded', init);
