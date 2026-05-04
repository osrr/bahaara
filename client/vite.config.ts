import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  // server: {
  //   host: true,
  //   allowedHosts: ["exponent-habitable-sprout.ngrok-free.dev"],
  //   hmr: {
  //     host: "exponent-habitable-sprout.ngrok-free.dev",
  //     protocol: "wss", // Use secure web sockets for ngrok
  //   },
  //   proxy: {
  //     "/api": {
  //       target: "http://localhost:8080/api/v1",
  //       changeOrigin: true,
  //       secure: false,
  //       rewrite: (path) => path.replace(/^\/api/, ""),
  //     },
  //   },
  // },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

// add this to make ngrok work
// also change axios default to ngrok_url
// server: {
//   host: true,
//   allowedHosts: ["exponent-habitable-sprout.ngrok-free.dev"],
//   hmr: {
//     host: "exponent-habitable-sprout.ngrok-free.dev",
//     protocol: "wss", // Use secure web sockets for ngrok
//   },
//   proxy: {
//     "/api": {
//       target: "http://localhost:8080/api/v1",
//       changeOrigin: true,
//       secure: false,
//       rewrite: (path) => path.replace(/^\/api/, ""),
//     },
//   },
// },
