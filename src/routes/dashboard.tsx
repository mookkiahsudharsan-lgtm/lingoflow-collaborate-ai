import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog";
import { createProject, getProjects, type Project } from "@/lib/store";
import { Plus, ArrowRight, Languages, Clock, CheckCircle2, FileText } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — LingoFlow" },
      { name: "description", content: "Your translation projects." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", sourceLang: "EN", targetLang: "FR" });

  useEffect(() => {
    setProjects(getProjects());
    const raw = localStorage.getItem("lingoflow:user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const onCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = createProject(form);
    setOpen(false);
    navigate({ to: "/editor/$projectId", params: { projectId: p.id } });
  };

  const stats = {
    total: projects.length,
    inReview: projects.filter((p) => p.status === "In Review").length,
    approved: projects.filter((p) => p.status === "Approved").length,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden text-right text-sm md:block">
              <div className="font-medium">{user?.name || "Translator"}</div>
              <div className="text-xs text-muted-foreground">{user?.email || "guest@lingoflow.app"}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary font-semibold text-primary-foreground shadow-glow">
              {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋
            </h1>
            <p className="mt-1 text-muted-foreground">Pick up where you left off, or start something new.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary shadow-glow hover:opacity-95">
                <Plus className="mr-2 h-4 w-4" /> New project
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create a new project</DialogTitle>
              </DialogHeader>
              <form onSubmit={onCreate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Project title</Label>
                  <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Marketing website Q1" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="src">Source language</Label>
                    <Input id="src" required value={form.sourceLang} onChange={(e) => setForm({ ...form, sourceLang: e.target.value.toUpperCase() })} maxLength={5} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tgt">Target language</Label>
                    <Input id="tgt" required value={form.targetLang} onChange={(e) => setForm({ ...form, targetLang: e.target.value.toUpperCase() })} maxLength={5} />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-gradient-primary shadow-glow hover:opacity-95">
                    Create & open editor
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard icon={<FileText className="h-5 w-5" />} label="Total projects" value={stats.total} />
          <StatCard icon={<Clock className="h-5 w-5" />} label="In review" value={stats.inReview} />
          <StatCard icon={<CheckCircle2 className="h-5 w-5" />} label="Approved" value={stats.approved} />
        </div>

        {/* Projects */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">Your projects</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <Link
                key={p.id}
                to="/editor/$projectId"
                params={{ projectId: p.id }}
                className="group rounded-2xl border border-border/60 bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow"
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Languages className="h-4 w-4" />
                  <span className="font-medium text-foreground">{p.sourceLang}</span>
                  <ArrowRight className="h-3 w-3" />
                  <span className="font-medium text-foreground">{p.targetLang}</span>
                </div>
                <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">
                  {p.source || "No source content yet."}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Updated {new Date(p.updatedAt).toLocaleDateString()}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Open <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Activity */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">Recent activity</h2>
          <div className="mt-4 divide-y divide-border/60 rounded-2xl border border-border/60 bg-card shadow-card">
            {[
              { who: "Maya", what: "approved", on: "FinTech Onboarding Emails", when: "2h ago" },
              { who: "Léo", what: "added a comment on", on: "Acme Q4 Product Launch", when: "5h ago" },
              { who: "AI", what: "suggested 12 translations in", on: "Wanderlust Travel Guide", when: "Yesterday" },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-4 p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-glow">
                  {a.who.charAt(0)}
                </div>
                <div className="flex-1 text-sm">
                  <span className="font-medium">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>{" "}
                  <span className="font-medium">{a.on}</span>
                </div>
                <span className="text-xs text-muted-foreground">{a.when}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          {icon}
        </div>
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="font-display text-2xl font-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const map = {
    Draft: "bg-muted text-muted-foreground",
    "In Review": "bg-accent text-accent-foreground",
    Approved: "bg-success/15 text-success",
  } as const;
  return <Badge variant="secondary" className={`${map[status]} border-0`}>{status}</Badge>;
}
