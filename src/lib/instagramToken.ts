import mongoose from "mongoose";
import { env } from "@/lib/env";
import { connectToDatabase } from "@/lib/mongodb";
import getLogger from "@/lib/logger";

const logger = getLogger("InstagramToken");

/**
 * Instagram long-lived tokens expire 60 days after they were issued or last
 * refreshed. We refresh the token about once a week and keep the newest one in
 * the database, so the feed keeps working without anyone touching the server.
 *
 * Source of truth, in order:
 *  1. the newest refreshed token stored in Mongo (collection "integration_tokens")
 *  2. INSTAGRAM_ACCESS_TOKEN from the environment (the one pasted in at setup)
 * If the env token changes (someone pastes a new one), it replaces the stored one.
 */

const REFRESH_EVERY_MS = 7 * 24 * 60 * 60 * 1000;
const DOC_ID = "instagram";

type TokenDoc = { _id: string; token: string; seedToken: string; refreshedAt: Date };

let memo: { token: string; checkedAt: number } | null = null;

async function collection() {
  await connectToDatabase();
  const db = mongoose.connection.db;
  if (!db) throw new Error("No database connection");
  return db.collection<TokenDoc>("integration_tokens");
}

async function refresh(token: string): Promise<string | null> {
  const url = `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    const json = (await res.json().catch(() => ({}))) as { access_token?: string; error?: { message?: string } };
    if (!res.ok || !json.access_token) {
      logger.warn("Instagram token refresh failed", { status: res.status, error: json?.error?.message });
      return null;
    }
    return json.access_token;
  } catch (e: any) {
    logger.warn("Instagram token refresh error", { error: e?.message });
    return null;
  }
}

/** The Instagram token to use right now, or undefined if none is configured. */
export async function getInstagramToken(): Promise<string | undefined> {
  const envToken = env.INSTAGRAM_ACCESS_TOKEN;
  if (!envToken) return undefined;

  // Look at the database at most every 10 minutes per server process.
  if (memo && Date.now() - memo.checkedAt < 10 * 60 * 1000) return memo.token;

  try {
    const col = await collection();
    let doc = await col.findOne({ _id: DOC_ID });

    // First run, or a new token was pasted into the environment.
    if (!doc || doc.seedToken !== envToken) {
      doc = { _id: DOC_ID, token: envToken, seedToken: envToken, refreshedAt: new Date(0) };
      await col.updateOne({ _id: DOC_ID }, { $set: doc }, { upsert: true });
    }

    if (Date.now() - new Date(doc.refreshedAt).getTime() > REFRESH_EVERY_MS) {
      const fresh = await refresh(doc.token);
      if (fresh) {
        await col.updateOne({ _id: DOC_ID }, { $set: { token: fresh, refreshedAt: new Date() } });
        doc.token = fresh;
        logger.info("Instagram token refreshed");
      }
    }

    memo = { token: doc.token, checkedAt: Date.now() };
    return doc.token;
  } catch (e: any) {
    logger.warn("Instagram token store unavailable, using env token", { error: e?.message });
    return envToken;
  }
}
