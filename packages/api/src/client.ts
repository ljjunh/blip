import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

/**
 * secret key로 DB에 접근하는 client
 * RLS를 건너뛰므로 서버에서 도는 코드에서만 사용
 */
export function createDbClient(url: string, secretKey: string) {
  return createClient<Database>(url, secretKey);
}

export type DbClient = ReturnType<typeof createDbClient>;
