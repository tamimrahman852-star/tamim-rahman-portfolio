import { createClient } from "@supabase/supabase-js";
import { sb } from "@/lib/supabase";
export const supa = createClient(sb.url || "http://localhost", sb.key || "anon", { auth: { persistSession: true, autoRefreshToken: true } });
export async function uploadFile(file: File): Promise<string> {
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "file";
  const path = `${Date.now()}-${base}.${ext}`;
  const { error } = await supa.storage.from("uploads").upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });
  if (error) throw new Error(error.message);
  return supa.storage.from("uploads").getPublicUrl(path).data.publicUrl;
}
