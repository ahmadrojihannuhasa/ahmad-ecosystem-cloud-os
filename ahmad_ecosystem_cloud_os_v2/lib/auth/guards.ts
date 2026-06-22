import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}

export async function requireRole(allowed: string[]) {
  const { supabase, user } = await requireUser();
  const { data } = await supabase
    .from("memberships")
    .select("role, org_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();
  if (!data || !allowed.includes(data.role)) redirect("/admin/no-access");
  return { supabase, user, membership: data };
}
