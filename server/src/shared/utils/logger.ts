import config from "../config/config.ts";

const isDev = config.nodeEnv === "development";

export const logger = {
  info: (...args: any[]) => {
    if (isDev) console.log("📘 [INFO]:", ...args);
  },
  warn: (...args: any[]) => {
    if (isDev) console.warn("⚠ [WARN]:", ...args);
  },
  error: (...args: any[]) => {
    console.error("❌ [ERROR]:", ...args);
  },
};
