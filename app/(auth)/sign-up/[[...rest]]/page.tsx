import { SignUp } from "@clerk/nextjs";

export const metadata = { title: "Sign up" };

export default function SignUpPage() {
  return (
    <div className="min-h-screen grid place-items-center relative overflow-hidden">
      <div className="absolute inset-0 glow-accent pointer-events-none" aria-hidden />
      <div className="relative">
        <SignUp />
      </div>
    </div>
  );
}
