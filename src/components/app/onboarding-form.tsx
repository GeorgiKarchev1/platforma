"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { saveOnboarding, type OnboardingInput } from "@/server/actions/onboarding";

const GOAL_OPTIONS = [
  "Inbound leads",
  "Authority",
  "Community",
  "Sales conversations",
  "Hiring / talent",
];

const TONE_OPTIONS = [
  "Confident",
  "Warm",
  "Direct",
  "Witty",
  "Sharp",
  "Empathetic",
  "Bold",
  "Calm",
];

type Step = 0 | 1 | 2 | 3;

const STEPS = ["Business", "Audience", "Positioning", "Voice"] as const;

export function OnboardingForm() {
  const [step, setStep] = useState<Step>(0);
  const [pending, startTransition] = useTransition();
  const [data, setData] = useState<OnboardingInput>({
    businessName: "",
    industry: "",
    offer: "",
    audience: "",
    positioning: "",
    uniqueValue: "",
    goals: [],
    competitors: "",
    tone: [],
    style: "",
    doList: [],
    dontList: [],
    samples: [],
  });

  const update = <K extends keyof OnboardingInput>(
    key: K,
    value: OnboardingInput[K]
  ) => setData((d) => ({ ...d, [key]: value }));

  const next = () => setStep((s) => Math.min(3, s + 1) as Step);
  const back = () => setStep((s) => Math.max(0, s - 1) as Step);

  const submit = () => {
    startTransition(async () => {
      const res = await saveOnboarding(data);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success("Workspace ready");
    });
  };

  const stepValid = (() => {
    if (step === 0) return data.businessName.length >= 2 && data.offer.length >= 10;
    if (step === 1) return data.audience.length >= 10;
    if (step === 2) return data.goals.length >= 1;
    return true;
  })();

  return (
    <div className="rounded-2xl border border-border-bright bg-surface/60 backdrop-blur p-6 md:p-8">
      <Stepper step={step} />

      <div className="mt-8 space-y-5">
        {step === 0 && (
          <>
            <Field label="Business name" required>
              <Input
                value={data.businessName}
                onChange={(e) => update("businessName", e.target.value)}
                placeholder="e.g. Northside Studio"
                autoFocus
              />
            </Field>
            <Field label="Industry" hint="Optional, helps tone the outputs">
              <Input
                value={data.industry ?? ""}
                onChange={(e) => update("industry", e.target.value)}
                placeholder="e.g. B2B SaaS, coaching, creative agency"
              />
            </Field>
            <Field label="What do you offer?" required hint="What you sell, in your own words">
              <Textarea
                value={data.offer}
                onChange={(e) => update("offer", e.target.value)}
                placeholder="We help early-stage B2B founders turn product expertise into a steady stream of inbound leads through written content."
                rows={3}
              />
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <Field
              label="Who do you serve?"
              required
              hint="Be specific. 'Solo coaches earning $5k–$20k/mo' beats 'small businesses'."
            >
              <Textarea
                value={data.audience}
                onChange={(e) => update("audience", e.target.value)}
                placeholder="B2B SaaS founders pre-Series A, technical backgrounds, no marketing team."
                rows={3}
              />
            </Field>
            <Field
              label="What makes you different?"
              hint="Optional — your unique angle or unfair advantage"
            >
              <Textarea
                value={data.uniqueValue ?? ""}
                onChange={(e) => update("uniqueValue", e.target.value)}
                placeholder="We've built this exact growth motion 7 times. Most agencies have built it zero times."
                rows={2}
              />
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <Field
              label="What are your content goals?"
              required
              hint="Pick the outcomes you want from posting"
            >
              <Chips
                options={GOAL_OPTIONS}
                value={data.goals}
                onChange={(v) => update("goals", v)}
                max={5}
              />
            </Field>
            <Field label="Positioning statement" hint="Optional — 1–2 sentences">
              <Textarea
                value={data.positioning ?? ""}
                onChange={(e) => update("positioning", e.target.value)}
                placeholder="The only growth partner that brings actual founder-level GTM experience to the table — not a junior strategist running a playbook."
                rows={2}
              />
            </Field>
            <Field label="Competitors / alternatives" hint="Optional — helps us position you against the noise">
              <Input
                value={data.competitors ?? ""}
                onChange={(e) => update("competitors", e.target.value)}
                placeholder="HubSpot, generic content agencies, AI writing tools"
              />
            </Field>
          </>
        )}

        {step === 3 && (
          <>
            <Field label="Tone" hint="Pick 2–3 that fit your voice">
              <Chips
                options={TONE_OPTIONS}
                value={data.tone}
                onChange={(v) => update("tone", v)}
                max={5}
              />
            </Field>
            <Field label="Style notes" hint="How you write. Be specific.">
              <Textarea
                value={data.style ?? ""}
                onChange={(e) => update("style", e.target.value)}
                placeholder="Punchy short sentences. Concrete examples. No corporate jargon. Light humor at the end."
                rows={3}
              />
            </Field>
            <Field label="Writing sample" hint="Optional — paste 1–2 paragraphs you've written that sound like you">
              <Textarea
                value={data.samples[0] ?? ""}
                onChange={(e) =>
                  update("samples", e.target.value ? [e.target.value] : [])
                }
                placeholder="A real post or paragraph in your voice."
                rows={4}
              />
            </Field>
          </>
        )}
      </div>

      <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={back}
          disabled={step === 0 || pending}
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>

        {step < 3 ? (
          <Button onClick={next} disabled={!stepValid || pending}>
            Continue
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button onClick={submit} disabled={pending}>
            {pending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Setting up
              </>
            ) : (
              <>
                Finish setup
                <Check className="size-4" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  return (
    <div className="flex items-center gap-3">
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <div key={label} className="flex items-center gap-3 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className={cn(
                  "size-7 grid place-items-center rounded-full text-xs font-mono border",
                  done && "bg-accent/20 border-accent/40 text-accent",
                  active && "bg-accent text-accent-foreground border-accent",
                  !done && !active && "bg-surface border-border-bright text-muted-foreground"
                )}
              >
                {done ? <Check className="size-3.5" /> : i + 1}
              </div>
              <span
                className={cn(
                  "text-xs font-mono uppercase tracking-wider hidden sm:inline",
                  active ? "text-foreground" : "text-subtle-foreground"
                )}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-px",
                  done ? "bg-accent/50" : "bg-border"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </Label>
      {children}
      {hint && (
        <p className="mt-1.5 text-xs text-subtle-foreground">{hint}</p>
      )}
    </div>
  );
}

function Chips({
  options,
  value,
  onChange,
  max,
}: {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
  max: number;
}) {
  const toggle = (opt: string) => {
    if (value.includes(opt)) {
      onChange(value.filter((v) => v !== opt));
    } else if (value.length < max) {
      onChange([...value, opt]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = value.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            onClick={() => toggle(opt)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer",
              on
                ? "bg-accent/15 text-accent border-accent/40"
                : "bg-surface text-muted-foreground border-border hover:border-border-bright hover:text-foreground"
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
