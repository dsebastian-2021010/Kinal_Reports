require('dotenv').config();
const app = require('./app');

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Kinal Reports API Gateway running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
  console.log('\n   Rutas disponibles:');
  const services = [
    'chat', 'documents', 'schedule', 'sections', 'events',
    'notifications', 'teacher-status', 'reports', 'users', 'auth'
  ];
  services.forEach(s => console.log(`   → http://localhost:${PORT}/api/${s}`));
  console.log('');
});
