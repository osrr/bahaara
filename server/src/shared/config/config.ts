import dotenv from "dotenv";

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  jwt_secret: string;
  // supabase database
  database_url: string;
  direct_url: string;
  direct_url_session: string;
  // supabase-js
  supabase_url: string;
  supabase_key: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 8080,
  nodeEnv: process.env.NODE_ENV || "development",
  jwt_secret: process.env.JWT_SECRET!,
  database_url: process.env.DATABASE_URL!,
  direct_url: process.env.DIRECT_URL!,
  direct_url_session: process.env.DIRECT_URL_SESSION!,
  supabase_key: process.env.SUPABASE_SECRET_KEY!,
  supabase_url: process.env.SUPABASE_URL!,
};

export default config;
