import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Sparkles, Users, FileCheck2, FolderKanban, Languages, Zap, Check } from "lucide-react";
import heroImage from "@/assets/hero-visual.png";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" aria-hidden />
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI-assisted, human-perfect
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Collaborative Translation,{" "}
              <span className="text-gradient">Powered by AI</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
              LingoFlow brings translators, reviewers, and clients into one real-time
              workspace. Cut delivery time in half — without sacrificing quality.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-primary shadow-glow hover:opacity-95">
                  Start Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#how">
                <Button size="lg" variant="outline">
                  See how it works
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> No credit card</span>
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> 14-day Pro trial</span>
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> 30+ languages</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-primary opacity-20 blur-3xl" aria-hidden />
            <img
              src={heroImage}
              alt="Floating translucent translation documents in multiple languages"
              width={1280}
              height={1280}
              className="relative w-full rounded-2xl border border-border/40 shadow-card"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border/40 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Features</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Everything localization teams need
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              One workspace for translation, review, and client approval.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Users className="h-5 w-5" />}
              title="Real-time collaboration"
              desc="Multiple translators in one document with live cursors, presence, and zero conflicts."
            />
            <FeatureCard
              icon={<Sparkles className="h-5 w-5" />}
              title="AI suggestions inline"
              desc="Context-aware suggestions you can accept, edit, or reject in a single keystroke."
            />
            <FeatureCard
              icon={<FileCheck2 className="h-5 w-5" />}
              title="Client approval flow"
              desc="Share a clean review link. Comments and approvals — no Word file ping-pong."
            />
            <FeatureCard
              icon={<FolderKanban className="h-5 w-5" />}
              title="Project management"
              desc="Organize files by client, language, deadline. See status at a glance."
            />
            <FeatureCard
              icon={<Languages className="h-5 w-5" />}
              title="30+ languages"
              desc="From EN→FR to JA→AR, with locale-aware formatting baked in."
            />
            <FeatureCard
              icon={<Zap className="h-5 w-5" />}
              title="2× faster delivery"
              desc="Teams using LingoFlow report cutting turnaround time in half on average."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
              From source to sign-off in three steps
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Create a project", d: "Upload your source content and pick target languages." },
              { n: "02", t: "Translate together", d: "Collaborate live with AI suggestions and translation memory." },
              { n: "03", t: "Get client approval", d: "Send a review link. Track comments and approvals in one view." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-border/60 bg-card p-8 shadow-card">
                <div className="font-display text-5xl font-bold text-gradient">{s.n}</div>
                <h3 className="mt-4 font-display text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-border/40 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Pricing</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Simple plans for every team
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <PriceCard name="Free" price="$0" desc="For solo translators starting out." features={["1 active project", "AI suggestions (50/mo)", "Client review links"]} />
            <PriceCard name="Pro" price="$19" desc="For freelancers and small teams." featured features={["Unlimited projects", "Unlimited AI suggestions", "Up to 5 collaborators", "Translation memory"]} />
            <PriceCard name="Agency" price="$49" desc="For localization agencies." features={["Everything in Pro", "Unlimited collaborators", "Advanced approval workflow", "Priority support"]} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-10 text-center shadow-card md:p-16">
            <div className="absolute inset-0 bg-hero-gradient opacity-80" aria-hidden />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Ready to translate together?
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">
                Join hundreds of translators delivering faster with LingoFlow.
              </p>
              <Link to="/signup" className="mt-6 inline-block">
                <Button size="lg" className="bg-gradient-primary shadow-glow hover:opacity-95">
                  Start Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="group rounded-2xl border border-border/60 bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function PriceCard({
  name, price, desc, features, featured,
}: {
  name: string; price: string; desc: string; features: string[]; featured?: boolean;
}) {
  return (
    <div
      className={`relative rounded-2xl border p-8 shadow-card ${
        featured
          ? "border-primary/60 bg-card ring-1 ring-primary/30"
          : "border-border/60 bg-card"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-glow">
          Most popular
        </span>
      )}
      <h3 className="font-display text-xl font-semibold">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-5xl font-bold">{price}</span>
        <span className="text-muted-foreground">/mo</span>
      </div>
      <ul className="mt-6 space-y-3 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Link to="/signup" className="mt-8 block">
        <Button
          className={`w-full ${featured ? "bg-gradient-primary shadow-glow hover:opacity-95" : ""}`}
          variant={featured ? "default" : "outline"}
        >
          Get started
        </Button>
      </Link>
    </div>
  );
}
