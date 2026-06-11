/**
 * 课前摸底问卷 - 收集系统（Railway 部署版）
 * https://railway.app — 免费部署，公网可访问
 */

const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3456;
const DATA_FILE = path.join(__dirname, 'questionnaire-data.json');

app.use(express.json());

// ── 数据读写 ──
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch (e) {
    console.error('读取数据文件失败:', e.message);
  }
  return [];
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ── 问卷填写页 ──
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>课前摸底问卷 - 拥抱AI赋能未来</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: -apple-system, "Microsoft YaHei", "PingFang SC", sans-serif;
    background: linear-gradient(135deg, #0f2640 0%, #1B3A5C 50%, #0d1f35 100%);
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    padding: 20px;
  }
  .card {
    background: #fff;
    border-radius: 16px;
    max-width: 600px; width: 100%;
    padding: 40px 36px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  }
  .header {
    text-align: center; margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 2px solid #f0f0f0;
  }
  .header h1 {
    font-size: 24px; color: #1B3A5C; margin-bottom: 8px;
  }
  .header .sub {
    font-size: 14px; color: #888;
  }
  .q-block {
    margin-bottom: 28px;
  }
  .q-title {
    font-size: 15px; font-weight: 700; color: #1B3A5C;
    margin-bottom: 12px;
    display: flex; align-items: flex-start; gap: 8px;
  }
  .q-num {
    background: #E87722; color: #fff; border-radius: 50%;
    width: 24px; height: 24px; display: flex; align-items: center;
    justify-content: center; font-size: 13px; flex-shrink: 0;
  }
  .options { display: flex; flex-direction: column; gap: 8px; }
  .opt {
    display: flex; align-items: center; gap: 10px; padding: 10px 14px;
    border: 1.5px solid #e0e0e0; border-radius: 10px;
    cursor: pointer; transition: all 0.2s;
    font-size: 14px; color: #333;
  }
  .opt:hover { border-color: #E87722; background: #fff8f3; }
  .opt.selected { border-color: #E87722; background: #fff3e8; }
  .opt input[type="radio"],
  .opt input[type="checkbox"] { accent-color: #E87722; transform: scale(1.2); }
  textarea {
    width: 100%; min-height: 80px; padding: 12px 14px;
    border: 1.5px solid #e0e0e0; border-radius: 10px;
    font-size: 14px; font-family: inherit; resize: vertical;
    transition: border-color 0.2s;
  }
  textarea:focus { outline: none; border-color: #E87722; }
  .btn-submit {
    width: 100%; padding: 14px; background: #E87722;
    color: #fff; border: none; border-radius: 10px;
    font-size: 16px; font-weight: 700; cursor: pointer;
    margin-top: 12px; transition: background 0.2s;
  }
  .btn-submit:hover { background: #d0691e; }
  .btn-submit:disabled { background: #ccc; cursor: not-allowed; }
  .success-msg {
    display: none; text-align: center; padding: 60px 20px;
  }
  .success-msg .icon { font-size: 64px; margin-bottom: 20px; }
  .success-msg h2 { color: #1B3A5C; margin-bottom: 12px; }
  .success-msg p { color: #666; font-size: 14px; }
  .error-msg {
    color: #d32f2f; font-size: 13px; text-align: center;
    margin-bottom: 8px; display: none;
  }
</style>
</head>
<body>
<div class="card" id="formCard">
  <div class="header">
    <h1>课前摸底问卷</h1>
    <div class="sub">《拥抱AI 赋能未来》全员培训 · 匿名填写 · 约2分钟</div>
  </div>

  <form id="surveyForm">
    <div class="q-block">
      <div class="q-title"><span class="q-num">1</span> 你之前是否使用过AI工具？（如ChatGPT、豆包、文心一言等）</div>
      <div class="options" data-name="q1">
        <label class="opt"><input type="radio" name="q1" value="A"> A. 经常使用（每天至少1次）</label>
        <label class="opt"><input type="radio" name="q1" value="B"> B. 经常使用（每周2-3次）</label>
        <label class="opt"><input type="radio" name="q1" value="C"> C. 偶尔使用（每月1-2次）</label>
        <label class="opt"><input type="radio" name="q1" value="D"> D. 只用过1-2次</label>
        <label class="opt"><input type="radio" name="q1" value="E"> E. 从未使用过</label>
      </div>
    </div>

    <div class="q-block">
      <div class="q-title"><span class="q-num">2</span> 你最常用的AI工具是？（可多选，没用过可不选）</div>
      <div class="options" data-name="q2">
        <label class="opt"><input type="checkbox" name="q2" value="ChatGPT"> ChatGPT</label>
        <label class="opt"><input type="checkbox" name="q2" value="豆包"> 豆包</label>
        <label class="opt"><input type="checkbox" name="q2" value="文心一言"> 文心一言</label>
        <label class="opt"><input type="checkbox" name="q2" value="通义千问"> 通义千问</label>
        <label class="opt"><input type="checkbox" name="q2" value="Kimi"> Kimi</label>
        <label class="opt"><input type="checkbox" name="q2" value="其他"> 其他（请在下方补充）</label>
      </div>
      <textarea name="q2_other" placeholder="如果选「其他」，请在此补充工具名称..." style="margin-top:8px;min-height:40px;"></textarea>
    </div>

    <div class="q-block">
      <div class="q-title"><span class="q-num">3</span> 你觉得AI对你目前的工作有帮助吗？</div>
      <div class="options" data-name="q3">
        <label class="opt"><input type="radio" name="q3" value="A"> A. 很有帮助，已经在用了</label>
        <label class="opt"><input type="radio" name="q3" value="B"> B. 可能有帮助，但还不会用</label>
        <label class="opt"><input type="radio" name="q3" value="C"> C. 不太了解，今天来学习了解</label>
        <label class="opt"><input type="radio" name="q3" value="D"> D. 目前工作中还用不到</label>
      </div>
    </div>

    <div class="q-block">
      <div class="q-title"><span class="q-num">4</span> 你最希望用AI帮你解决什么问题？</div>
      <textarea name="q4" placeholder="例如：写报告、做PPT、分析数据、整理资料..."></textarea>
    </div>

    <div class="q-block">
      <div class="q-title"><span class="q-num">5</span> 你对本次培训最期待的内容是？</div>
      <textarea name="q5" placeholder="例如：实际案例演示、常用工具教学、提问技巧..."></textarea>
    </div>

    <div class="error-msg" id="errorMsg"></div>
    <button type="submit" class="btn-submit">提交问卷</button>
  </form>

  <div class="success-msg" id="successMsg">
    <div class="icon">✅</div>
    <h2>提交成功！</h2>
    <p>感谢你的参与，我们培训见！</p>
  </div>
</div>

<script>
document.querySelectorAll('.opt input').forEach(input => {
  input.addEventListener('change', function() {
    const parent = this.closest('.options');
    if (this.type === 'radio') {
      parent.querySelectorAll('.opt').forEach(o => o.classList.remove('selected'));
    }
    if (this.checked) {
      this.closest('.opt').classList.add('selected');
    } else {
      this.closest('.opt').classList.remove('selected');
    }
  });
});

document.getElementById('surveyForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');
  const err = document.getElementById('errorMsg');

  if (!q1) { err.textContent = '请回答第1题'; err.style.display = 'block'; return; }
  if (!q3) { err.textContent = '请回答第3题'; err.style.display = 'block'; return; }
  err.style.display = 'none';

  const q2Checked = document.querySelectorAll('input[name="q2"]:checked');
  const q2Values = Array.from(q2Checked).map(cb => cb.value);

  const data = {
    q1: q1.value,
    q2: q2Values,
    q2_other: document.querySelector('textarea[name="q2_other"]').value.trim(),
    q3: q3.value,
    q4: document.querySelector('textarea[name="q4"]').value.trim(),
    q5: document.querySelector('textarea[name="q5"]').value.trim(),
    submittedAt: new Date().toISOString()
  };

  const btn = document.querySelector('.btn-submit');
  btn.disabled = true;
  btn.textContent = '提交中...';

  try {
    const resp = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (resp.ok) {
      document.getElementById('formCard').querySelector('form').style.display = 'none';
      document.querySelector('.btn-submit').style.display = 'none';
      document.getElementById('successMsg').style.display = 'block';
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    document.getElementById('errorMsg').textContent = '提交失败，请检查网络后重试';
    document.getElementById('errorMsg').style.display = 'block';
    btn.disabled = false;
    btn.textContent = '提交问卷';
  }
});
</script>
</body>
</html>`);
});

// ── API：提交问卷 ──
app.post('/api/submit', (req, res) => {
  const data = loadData();
  data.push(req.body);
  saveData(data);
  console.log(`[${new Date().toLocaleTimeString()}] 收到第 ${data.length} 份问卷`);
  res.json({ success: true, count: data.length });
});

// ── 查看结果页 ──
app.get('/results', (req, res) => {
  const data = loadData();
  res.send(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>问卷结果汇总</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, "Microsoft YaHei", sans-serif; background: #f5f5f5; padding: 20px; }
  .wrap { max-width: 900px; margin: 0 auto; }
  h1 { color: #1B3A5C; margin-bottom: 8px; }
  .meta { color: #888; font-size: 13px; margin-bottom: 24px; }
  .item {
    background: #fff; border-radius: 12px; padding: 20px 24px;
    margin-bottom: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }
  .item .num { font-size: 12px; color: #E87722; font-weight: 700; margin-bottom: 8px; }
  .item .row { margin-bottom: 6px; font-size: 14px; }
  .item .row strong { color: #1B3A5C; }
  .no-data { text-align: center; padding: 60px; color: #999; font-size: 16px; }
  .stats {
    background: #fff; border-radius: 12px; padding: 20px 24px;
    margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }
  .stats h2 { color: #1B3A5C; font-size: 16px; margin-bottom: 12px; }
  .bar-wrap { margin-top: 8px; }
  .bar-label { font-size: 13px; color: #333; margin-bottom: 4px; display: flex; justify-content: space-between; }
  .bar-track { height: 20px; background: #eee; border-radius: 10px; overflow: hidden; }
  .bar-fill { height: 100%; background: #E87722; border-radius: 10px; transition: width 0.3s; }
  .btn-refresh {
    display: inline-block; padding: 8px 20px; background: #1B3A5C; color: #fff;
    border: none; border-radius: 8px; font-size: 14px; cursor: pointer;
    margin-bottom: 16px;
  }
  .btn-refresh:hover { background: #0f2640; }
</style>
</head>
<body>
<div class="wrap">
  <h1>课前摸底问卷 · 结果汇总</h1>
  <div class="meta">共 <strong>${data.length}</strong> 份提交</div>
  <button class="btn-refresh" onclick="location.reload()">手动刷新</button>
  ${data.length === 0 ? '<div class="no-data">暂无数据，等待同事提交中...</div>' : renderStats(data) + renderList(data)}
</div>
<script>
  setTimeout(() => location.reload(), 30000);
</script>
</body>
</html>`);
});

function renderStats(data) {
  const total = data.length;
  const q1Count = {};
  const q2Count = {};
  const q3Count = {};

  data.forEach(d => {
    q1Count[d.q1] = (q1Count[d.q1] || 0) + 1;
    if (Array.isArray(d.q2)) {
      d.q2.forEach(v => { q2Count[v] = (q2Count[v] || 0) + 1; });
    }
    q3Count[d.q3] = (q3Count[d.q3] || 0) + 1;
  });

  let html = '<div class="stats"><h2>Q1. AI工具使用频率</h2>';
  const q1Labels = {A:'每天至少1次', B:'每周2-3次', C:'每月1-2次', D:'只用过1-2次', E:'从未使用'};
  for (const [k, v] of Object.entries(q1Labels)) {
    const cnt = q1Count[k] || 0;
    const pct = total > 0 ? Math.round(cnt/total*100) : 0;
    html += `<div class="bar-wrap"><div class="bar-label"><span>${k}. ${v}</span><span>${cnt}人 (${pct}%)</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div></div>`;
  }
  html += '</div>';

  html += '<div class="stats"><h2>Q3. AI对工作的帮助</h2>';
  const q3Labels = {A:'很有帮助', B:'可能有帮助但不会用', C:'不太了解', D:'还用不到'};
  for (const [k, v] of Object.entries(q3Labels)) {
    const cnt = q3Count[k] || 0;
    const pct = total > 0 ? Math.round(cnt/total*100) : 0;
    html += `<div class="bar-wrap"><div class="bar-label"><span>${k}. ${v}</span><span>${cnt}人 (${pct}%)</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div></div>`;
  }
  html += '</div>';

  html += '<div class="stats"><h2>Q2. 常用AI工具（多选）</h2>';
  const sortedQ2 = Object.entries(q2Count).sort((a,b) => b[1] - a[1]);
  if (sortedQ2.length === 0) {
    html += '<div style="color:#999;font-size:13px;">暂无数据</div>';
  } else {
    sortedQ2.forEach(([tool, cnt]) => {
      const pct = Math.round(cnt/total*100);
      html += `<div class="bar-wrap"><div class="bar-label"><span>${tool}</span><span>${cnt}人 (${pct}%)</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:#1B3A5C"></div></div></div>`;
    });
  }
  html += '</div>';
  return html;
}

function renderList(data) {
  let html = '<h2 style="color:#1B3A5C;margin:20px 0 12px;">逐条记录</h2>';
  const q1Labels = {A:'每天至少1次', B:'每周2-3次', C:'每月1-2次', D:'只用过1-2次', E:'从未使用'};
  const q3Labels = {A:'很有帮助', B:'可能有帮助但不会用', C:'不太了解', D:'还用不到'};
  data.forEach((d, i) => {
    const q2Str = Array.isArray(d.q2) ? d.q2.join('、') || '未选择' : '未选择';
    html += `<div class="item">
      <div class="num">第 ${i+1} 份 · ${new Date(d.submittedAt).toLocaleString('zh-CN')}</div>
      <div class="row"><strong>Q1 使用频率：</strong>${q1Labels[d.q1] || d.q1 || '-'}</div>
      <div class="row"><strong>Q2 常用工具：</strong>${q2Str}</div>
      ${d.q2_other ? `<div class="row"><strong>Q2 补充工具：</strong>${d.q2_other}</div>` : ''}
      <div class="row"><strong>Q3 对工作帮助：</strong>${q3Labels[d.q3] || d.q3 || '-'}</div>
      <div class="row"><strong>Q4 想解决的问题：</strong>${d.q4 || '未填写'}</div>
      <div class="row"><strong>Q5 最期待内容：</strong>${d.q5 || '未填写'}</div>
    </div>`;
  });
  return html;
}

// ── 启动 ──
app.listen(PORT, '0.0.0.0', () => {
  console.log(`问卷系统已启动，端口: ${PORT}`);
  console.log(`填写页面: http://localhost:${PORT}`);
  console.log(`结果页面: http://localhost:${PORT}/results`);
});
