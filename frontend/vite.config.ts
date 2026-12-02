// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   server: {
//     port: 5173,
//     host: true,
//   },
// });



// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   server: {
//     port: 5173,
//     host: true,
//     //allowedHosts: ['blue-ravens-doubt.loca.lt'],
//     //allowedHosts: ['public-llamas-change.loca.lt'],
//     //allowedHosts: ['fast-bobcats-cough.loca.lt'],
//     allowedHosts: ['chatty-moles-chew.loca.lt'],
//   },
// });



import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    host: true,
    //allowedHosts: ['fires-relocation-porcelain-champagne.trycloudflare.com'],
    //allowedHosts: ['whats-christ-cents-bright.trycloudflare.com'],
    //allowedHosts: ['ins-protection-deliver-may.trycloudflare.com'],
    //allowedHosts: ['holders-fifth-happens-curriculum.trycloudflare.com'],
    //allowedHosts: ['checklist-finds-legislative-thesaurus.trycloudflare.com'],
    allowedHosts: ['comparing-provide-broke-portion.trycloudflare.com'],
  },
});
