import type { Metadata } from "next";
import { AuthPortal } from "@/components/auth/auth-portal";
import { safeNextPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Sign in" };
type Params = Promise<Record<string, string | string[] | undefined>>;

export default async function LoginPage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const next = safeNextPath(typeof params.next === "string" ? params.next : null);
  const error = typeof params.error === "string" ? params.error : undefined;
  return <AuthPortal initialMode="login" next={next} queryError={error} />;
}
