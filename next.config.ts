import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // ตั้งค่าการเชื่อมต่อฐานข้อมูล MySQL (XAMPP)
  env: {
    MYSQL_HOST: "127.0.0.1",
    MYSQL_USER: "root",
    MYSQL_PASSWORD: "",
    MYSQL_DATABASE: "ws_db",
  },
};

export default nextConfig;
