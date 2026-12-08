import type { Metadata } from "next";
import { AuthPortal } from "@/components/auth/auth-portal";
import { safeNextPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Create account" };
type Params = Promise<Record<string, string | string[] | undefined>>;

export default async function SignupPage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const next = safeNextPath(typeof params.next === "string" ? params.next : null);
  return <AuthPortal initialMode="signup" next={next} />;
}
