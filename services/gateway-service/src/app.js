require('dotenv').config();
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const authMiddleware = require('./middlewares/auth.middleware');

const app = express();

// ─── Upstream URLs ────────────────────────────────────────────────────────────
const SERVICES = {
  auth:             process.env.AUTH_SERVICE_URL            || 'http://localhost:5000',
  chat:             process.env.CHAT_SERVICE_URL            || 'http://localhost:3001',
  documents:        process.env.DOCUMENTS_SERVICE_URL       || 'http://localhost:3002',
  schedule:         process.env.SCHEDULE_SERVICE_URL        || 'http://localhost:3003',
  sections:         process.env.SECTIONS_SERVICE_URL        || 'http://localhost:3004',
  events:           process.env.EVENTS_SERVICE_URL          || 'http://localhost:3005',
  notifications:    process.env.NOTIFICATIONS_SERVICE_URL   || 'http://localhost:3006',
  'teacher-status': process.env.TEACHER_STATUS_SERVICE_URL  || 'http://localhost:3007',
  reports:          process.env.REPORTS_SERVICE_URL         || 'http://localhost:3008',
  users:            process.env.USERS_SERVICE_URL           || 'http://localhost:3009',
};

// ─── Helper para proxy de servicios Node.js ───────────────────────────────────
// Express strips the mount path → proxy sees only the remainder
// pathRewrite adds the service name back before forwarding
// Example: GET /api/users/123 → proxy sees /123 → sends /users/123 → localhost:3009
const makeServiceProxy = (name, target) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: (path) => {
      if (path.startsWith('/documentation') || path.startsWith('/docs')) {
        return path; // NO tocar docs
      }
      return `/${name}${path}`;
    },
    on: {
      error: (err, _req, res) => {
        console.error(`[Gateway] ${name}: ${err.message}`);
        res.status(502).json({ status: 'error', message: `Service '${name}' unavailable` });
      }
    }
  });

// ─── Helper para proxy del Auth service .NET ──────────────────────────────────
// Auth routes live at /api/v1/auth/... on the .NET side
// Frontend calls /api/v1/auth/login → Express strips /api/v1/auth → proxy sees /login
// pathRewrite adds /api/v1/auth back → .NET receives /api/v1/auth/login ✓
const makeAuthProxy = () =>
  createProxyMiddleware({
    target: SERVICES.auth,
    changeOrigin: true,
    pathRewrite: (path) => `/api/v1/auth${path}`,
    on: {
      error: (err, _req, res) => {
        console.error(`[Gateway] auth: ${err.message}`);
        res.status(502).json({ status: 'error', message: 'Auth service unavailable' });
      }
    }
  });

// ─── Health check (público) ───────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', gateway: 'Kinal Reports API Gateway' });
});

// ─── JWT Auth middleware — todas las rutas excepto /api/v1/auth y /health ─────
// app.use(authMiddleware);

// ─── Auth Service proxy (rutas públicas + protegidas del .NET) ────────────────
// Frontend calls: POST /api/v1/auth/login, POST /api/v1/auth/register, etc.
app.use('/api/v1/auth', makeAuthProxy());

// ─── Microservicios Node.js ───────────────────────────────────────────────────
// Frontend calls: GET /api/users, POST /api/documents, etc.
app.use('/api/chat',           makeServiceProxy('chat',           SERVICES.chat));
app.use('/api/documents',      makeServiceProxy('documents',      SERVICES.documents));
app.use('/api/schedule',       makeServiceProxy('schedule',       SERVICES.schedule));
app.use('/api/sections',       makeServiceProxy('sections',       SERVICES.sections));
app.use('/api/events',         makeServiceProxy('events',         SERVICES.events));
app.use('/api/notifications',  makeServiceProxy('notifications',  SERVICES.notifications));
app.use('/api/teacher-status', makeServiceProxy('teacher-status', SERVICES['teacher-status']));
app.use('/api/reports',        makeServiceProxy('reports',        SERVICES.reports));
app.use('/api/users',          makeServiceProxy('users',          SERVICES.users));

// ─── Ruta raíz ────────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    name: 'Kinal Reports API Gateway v1.0',
    auth: 'Bearer JWT required (except /api/v1/auth/*)',
    routes: {
      auth:             'POST /api/v1/auth/login | register | verify-email | forgot-password | reset-password',
      users:            '/api/users',
      documents:        '/api/documents',
      schedule:         '/api/schedule',
      sections:         '/api/sections',
      events:           '/api/events',
      notifications:    '/api/notifications',
      'teacher-status': '/api/teacher-status',
      reports:          '/api/reports',
      chat:             '/api/chat',
    }
  });
});

module.exports = app;
