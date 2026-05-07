interface Config {
  nodeEnv: string;
  api_url: string;
  ngrok_url: string;
  supabase_url: string;
  supabase_key: string;
}

const config: Config = {
  nodeEnv: import.meta.env.VITE_NODE_ENV,
  api_url: import.meta.env.VITE_API_URL,
  ngrok_url: import.meta.env.VITE_NGROK_API_URL,
  supabase_url: import.meta.env.VITE_SUPABASE_URL,
  supabase_key: import.meta.env.VITE_SUPABASE_KEY,
};

export default config;
