import type { DbClient } from "./client";
import type { Database } from "./database.types";

type CompanyInsert = Database["public"]["Tables"]["companies"]["Insert"];

const CHUNK_SIZE = 500;

/**
 * corp_code가 있으면 보낸 column만 update
 */
export async function upsertCompanies(
  db: DbClient,
  companies: CompanyInsert[]
): Promise<void> {
  for (let start = 0; start < companies.length; start += CHUNK_SIZE) {
    const chunk = companies.slice(start, start + CHUNK_SIZE);
    const { error } = await db
      .from("companies")
      .upsert(chunk, { onConflict: "corp_code" });

    if (error) {
      throw new Error(
        `companies upsert 실패 (${start}번째부터): ${error.message}`
      );
    }
  }
}
