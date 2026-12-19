
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  ADMIN_EMAIL,
  GUEST_EMAIL,
} from "@/lib/supabase/admin";

export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/admin/login");
  }

  const email = user.email?.toLowerCase();

  const isOwner = email === ADMIN_EMAIL.toLowerCase();
  const isGuest = email === GUEST_EMAIL.toLowerCase();

  if (!isOwner && !isGuest) {
    redirect("/");
  }

  return user;
}
