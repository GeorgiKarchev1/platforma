import { SignIn } from "@clerk/nextjs";

export const metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="min-h-screen grid place-items-center relative overflow-hidden">
      <div className="absolute inset-0 glow-accent pointer-events-none" aria-hidden />
      <div className="relative">
        <SignIn />
      </div>
    </div>
  );
}
