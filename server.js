const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ---------- 团队信息 ----------
app.get('/api/team', (req, res) => {
  const rows = db.prepare('SELECT * FROM team_members ORDER BY sort_order ASC').all();
  res.json(rows);
});

// ---------- 公司历程 ----------
app.get('/api/milestones', (req, res) => {
  const rows = db.prepare('SELECT * FROM milestones ORDER BY sort_order ASC').all();
  res.json(rows);
});

// ---------- 服务列表 ----------
app.get('/api/services', (req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY sort_order ASC').all();
  const parsed = rows.map((r) => ({ ...r, features: JSON.parse(r.features) }));
  res.json(parsed);
});

// ---------- 联系表单 ----------
app.get('/api/contact', (req, res) => {
  const rows = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  res.json(rows);
});

app.post('/api/contact', (req, res) => {
  const { name, email, company, service_interest, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: '姓名、邮箱和留言内容为必填项' });
  }

  const stmt = db.prepare(
    `INSERT INTO contact_messages (name, email, company, service_interest, message) VALUES (?, ?, ?, ?, ?)`
  );
  const result = stmt.run(name, email, company || '', service_interest || '', message);

  res.status(201).json({ id: Number(result.lastInsertRowid), success: true });
});

// 简单的健康检查
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// 根路径提示：这里是 API 服务，不是网站页面
app.get('/', (req, res) => {
  res.type('text/plain').send(
    '这是晨曦科技的后端 API 服务，不是网站页面。\n' +
    '网站请访问前端地址，默认是 http://localhost:5173\n\n' +
    '可用接口：\n' +
    '  GET  /api/team\n' +
    '  GET  /api/milestones\n' +
    '  GET  /api/services\n' +
    '  GET  /api/contact   (查看客户留言)\n' +
    '  POST /api/contact   (提交客户留言)\n'
  );
});

app.listen(PORT, () => {
  console.log(`✅ 后端服务已启动: http://localhost:${PORT}`);
});
