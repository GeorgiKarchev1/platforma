import { OnboardingForm } from "@/components/app/onboarding-form";

export const metadata = { title: "Get set up" };

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <div className="text-center mb-12">
        <div className="eyebrow mx-auto">
          <span className="dot" /> Set up · 90 seconds
        </div>
        <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight">
          Tell KarchX about your business.
        </h1>
        <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
          This is the context every output runs on. Be specific — the sharper this
          gets, the more your content will sound like <em>your</em> business.
        </p>
      </div>

      <OnboardingForm />
    </div>
  );
}
