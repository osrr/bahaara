import { createClient } from "@supabase/supabase-js";
import config from "../config/config";

export const supabase = createClient(config.supabase_url, config.supabase_key);

export const getFullAvatarLink = (key: string) => {
  return `${config.supabase_url}/storage/v1/object/public/avatars/${key}`;
};
