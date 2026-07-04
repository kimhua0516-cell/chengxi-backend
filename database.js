const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

const db = new DatabaseSync(path.join(__dirname, 'company.db'));

// ---------- 建表 ----------
db.exec(`
  CREATE TABLE IF NOT EXISTS team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    bio TEXT NOT NULL,
    avatar_color TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS milestones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    year TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    icon TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    features TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    service_interest TEXT,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// ---------- 初始种子数据（只在表为空时插入） ----------
const teamCount = db.prepare('SELECT COUNT(*) AS c FROM team_members').get().c;
if (teamCount === 0) {
  const insertTeam = db.prepare(
    `INSERT INTO team_members (name, role, bio, avatar_color, sort_order) VALUES (?, ?, ?, ?, ?)`
  );
  const team = [
    ['林晓阳', '创始人 & CEO', '连续创业者，曾主导多个 AI 产品从 0 到 1，相信技术应该让服务更有温度。', '#FF6B4A', 1],
    ['陈雨', '联合创始人 & CTO', '前大型云计算公司架构师，专注对话式 AI 与大模型工程化落地。', '#FFB627', 2],
    ['赵敏', '设计负责人', '关注品牌与体验的一致性，主导公司官网及产品视觉系统设计。', '#2EC4B6', 3],
    ['王浩', '客户成功负责人', '深耕企业服务客户成功领域 8 年，帮助数百家客户落地 AI 客服方案。', '#1C2B33', 4],
  ];
  for (const t of team) insertTeam.run(...t);
}

const milestoneCount = db.prepare('SELECT COUNT(*) AS c FROM milestones').get().c;
if (milestoneCount === 0) {
  const insertMilestone = db.prepare(
    `INSERT INTO milestones (year, title, description, sort_order) VALUES (?, ?, ?, ?)`
  );
  const milestones = [
    ['2021', '晨曦成立', '三位创始人在一间小办公室里，立下要用 AI 让企业服务更简单的初心。', 1],
    ['2022', '首个 AI 客服上线', '为第一批 20 家客户部署智能客服系统，平均响应时间缩短 80%。', 2],
    ['2023', '建站业务启动', '推出企业官网定制服务，将设计与技术能力延伸到品牌数字化第一步。', 3],
    ['2024', '服务客户破千', '产品覆盖电商、教育、金融等多个行业，累计服务客户超过 1000 家。', 4],
    ['2026', '迈向新阶段', '持续投入大模型与自动化能力，致力于成为企业数字化最信赖的伙伴。', 5],
  ];
  for (const m of milestones) insertMilestone.run(...m);
}

const serviceCount = db.prepare('SELECT COUNT(*) AS c FROM services').get().c;
if (serviceCount === 0) {
  const insertService = db.prepare(
    `INSERT INTO services (icon, title, description, features, sort_order) VALUES (?, ?, ?, ?, ?)`
  );
  const services = [
    [
      '💬',
      'AI 智能客服',
      '基于大模型的对话式客服系统，7x24 小时响应，理解上下文，持续学习优化。',
      JSON.stringify(['多轮对话理解', '知识库自动同步', '人机无缝转接', '多语言支持']),
      1,
    ],
    [
      '🌐',
      '企业官网建设',
      '从品牌调研到上线部署，为企业量身定制干净、专业、易于维护的官方网站。',
      JSON.stringify(['响应式设计', 'SEO 基础优化', '内容管理后台', '持续技术支持']),
      2,
    ],
    [
      '📈',
      '数字化咨询',
      '结合行业经验，为企业提供从客服流程到线上获客的一体化数字化建议。',
      JSON.stringify(['业务流程梳理', 'AI 落地路径规划', '数据看板搭建', '效果持续跟踪']),
      3,
    ],
  ];
  for (const s of services) insertService.run(...s);
}

module.exports = db;
