import { createClient } from "@/lib/supabase/server";

export type AuthProfile = {
  displayName: string;
  email: string;
  initials: string;
};

export async function getAuthProfile(): Promise<AuthProfile | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const rawName = user.user_metadata?.full_name;
  const profileName = typeof rawName === "string" ? rawName.trim() : "";
  const displayName =
    profileName || user.email?.split("@")[0] || "EkoRota kullanıcısı";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toLocaleUpperCase("tr-TR") || "ER";

  return {
    displayName,
    email: user.email ?? "",
    initials,
  };
}
