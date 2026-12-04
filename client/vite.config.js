import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { profile } from './src/data/profile.js';

// Mengisi %PROFILE_NAME%, %PROFILE_ROLE%, dll. di index.html dari src/data/profile.js,
// sehingga data pribadi cukup diubah di satu tempat
const escapeHtml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function profileMetaPlugin(siteUrl) {
  const values = {
    PROFILE_NAME: profile.name,
    PROFILE_ROLE: profile.role,
    PROFILE_SITE_TITLE: profile.siteTitle,
    PROFILE_PITCH: profile.pitch,
    SITE_URL: siteUrl.replace(/\/$/, ''),
  };
  return {
    name: 'profile-meta',
    transformIndexHtml: (html) => html.replace(/%(PROFILE_\w+|SITE_URL)%/g, (match, key) => (key in values ? escapeHtml(values[key]) : match)),
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: [react(), tailwindcss(), profileMetaPlugin(env.VITE_SITE_URL || 'http://localhost:5173')],
  };
});
