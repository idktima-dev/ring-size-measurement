import { File } from "expo-file-system";
import { decode } from "base64-arraybuffer";

import { SUPABASE_STORAGE_BUCKET_RING_IMAGES } from "@/constants/supabase";
import { supabase } from "@/lib/supabase";

export async function uploadImage(uri: string): Promise<string> {
  const file = new File(uri);

  const base64 = file.base64Sync();

  const filePath = `${Date.now()}-${Math.floor(Math.random() * 100000)}.jpg`;

  const { data, error } = await supabase.storage
  .from(SUPABASE_STORAGE_BUCKET_RING_IMAGES)
  .upload(filePath, decode(base64), {
    contentType: "image/jpeg",
    upsert: false,
  });

console.log("Upload result:", data);

if (error) {
  throw error;
}

return data.path;
}

export async function createSignedUrl(path: string): Promise<string> {
    console.log("Creating signed URL for:", path);
  const { data, error } = await supabase.storage
    .from(SUPABASE_STORAGE_BUCKET_RING_IMAGES)
    .createSignedUrl(path, 60);

  if (error) {
    throw error;
  }

  return data.signedUrl;
}