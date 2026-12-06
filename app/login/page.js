import { redirect } from "next/navigation";

// El portal ya no pide login; links antiguos a /login van al inicio.
export default function Login() {
  redirect("/");
}
