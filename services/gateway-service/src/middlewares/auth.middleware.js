const jwt = require('jsonwebtoken');

const JWT_SECRET   = process.env.JWT_SECRET   || 'ClaveSuperSecretaDePrueba1234567890';
const JWT_ISSUER   = process.env.JWT_ISSUER   || 'KinalReports';
const JWT_AUDIENCE = process.env.JWT_AUDIENCE || 'KinalReports';

// Public routes — no JWT required
// /api/v1/auth/* covers login, register, verify-email, forgot-password, reset-password
const PUBLIC_PREFIXES = [
  '/api/v1/auth',
  '/health',
  '/',
  '/api/users/docs',
  '/api/chat/docs',
  '/api/documents/docs',
  '/api/schedule/docs',
  '/api/sections/docs',
  '/api/events/docs',
  '/api/notifications/docs',
  '/api/teacher-status/docs',
  '/api/reports/docs'
];
// .NET role format: ALUMNO_ROLE → Node.js format: ALUMNO
const normalizeRole = (role) => (role || '').replace(/_ROLE$/, '');

const authMiddleware = (req, res, next) => {
  const isPublic = PUBLIC_PREFIXES.some(p => req.path === p || req.path.startsWith(p + '/'));
  if (isPublic) return next();

  const authHeader = req.headers['authorization'];
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'error',
      message: 'Token requerido. Incluye el header: Authorization: Bearer <token>'
    });
  }

  const token = authHeader.slice(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer:    JWT_ISSUER,
      audience:  JWT_AUDIENCE,
      algorithms: ['HS256']
    });

    const userId = decoded.sub;
    const role   = normalizeRole(decoded.role);

    if (!userId || !role) {
      return res.status(401).json({
        status: 'error',
        message: 'Token inválido: faltan claims requeridos (sub, role)'
      });
    }

    // Set trusted internal headers for downstream microservices
    req.headers['x-user-id'] = userId;
    req.headers['x-role']    = role;

    // Strip Authorization — microservices don't need it
    delete req.headers['authorization'];

    next();
  } catch (err) {
    const message =
      err.name === 'TokenExpiredError' ? 'El token ha expirado. Vuelve a iniciar sesión' :
      err.name === 'JsonWebTokenError' ? 'Token inválido o firma incorrecta' :
      'Error al verificar el token';

    return res.status(401).json({ status: 'error', message });
  }
};

module.exports = authMiddleware;
