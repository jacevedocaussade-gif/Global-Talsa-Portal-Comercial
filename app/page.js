import { cookies } from "next/headers";
import { COOKIE, readSession } from "@/lib/auth";
import Portal from "./Portal";

export default async function Home() {
  const user = await readSession((await cookies()).get(COOKIE)?.value);
  return <Portal user={user || ""} />;
}
