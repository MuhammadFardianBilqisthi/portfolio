// Konfigurasi PM2 untuk menjalankan API di server (EC2).
// Pakai: pm2 start ecosystem.config.js   |   update: pm2 reload portfolio-api
module.exports = {
  apps: [
    {
      name: 'portfolio-api',
      script: 'server.js',
      cwd: __dirname,
      // Cukup 1 proses: rate limiter menyimpan hitungan di memori proses
      instances: 1,
      env: { NODE_ENV: 'production' },
      max_memory_restart: '300M',
    },
  ],
};
