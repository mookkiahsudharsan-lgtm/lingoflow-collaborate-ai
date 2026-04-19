import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { getProject, upsertProject, type Project } from "@/lib/store";
import {
  ArrowLeft, Sparkles, Check, X, Pencil, Share2, CheckCircle2, Users,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/editor/$projectId")({
  head: () => ({
    meta: [
      { title: "Editor — LingoFlow" },
      { name: "description", content: "Collaborative translation editor." },
    ],
  }),
  component: Editor,
});

function Editor() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  useEffect(() => {
    const p = getProject(projectId);
    if (!p) {
      navigate({ to: "/dashboard" });
      return;
    }
    setProject(p);
  }, [projectId, navigate]);

  const collaborators = useMemo(
    () => [
      { name: "You", color: "bg-gradient-primary" },
      { name: "Maya", color: "bg-chart-3" },
      { name: "Léo", color: "bg-chart-5" },
    ],
    []
  );

  if (!project) return null;

  const update = (patch: Partial<Project>) => {
    const next = { ...project, ...patch, updatedAt: new Date().toISOString() };
    setProject(next);
    upsertProject(next);
  };

  const generateSuggestion = () => {
    const placeholders: Record<string, string> = {
      FR: "Suggestion IA : « Découvrez une expérience de traduction repensée pour les équipes modernes. »",
      JA: "AI提案：「現代のチームのために再設計された翻訳体験をご覧ください。」",
      ES: "Sugerencia IA: «Descubre una experiencia de traducción rediseñada para equipos modernos.»",
      AR: "اقتراح الذكاء الاصطناعي: «اكتشف تجربة ترجمة أُعيد تصميمها للفِرَق الحديثة.»",
      DE: "KI-Vorschlag: „Entdecken Sie ein Übersetzungserlebnis, das für moderne Teams neu gedacht wurde.“",
    };
    setSuggestion(placeholders[project.targetLang] ?? `AI suggestion (${project.targetLang}): A polished translation tailored for your audience.`);
  };

  const acceptSuggestion = () => {
    if (!suggestion) return;
    const trimmed = suggestion.replace(/^[^:]+:\s*«?/, "").replace(/»$/, "").replace(/^"|"$/g, "");
    update({ translation: project.translation ? `${project.translation}\n${trimmed}` : trimmed });
    setSuggestion(null);
    toast.success("Suggestion accepted");
  };

  const approve = () => {
    update({ status: "Approved" });
    toast.success("Document approved");
  };

  const share = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(`${window.location.origin}/editor/${project.id}?review=1`);
    }
    update({ status: "In Review" });
    toast.success("Review link copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon" aria-label="Back to dashboard">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Logo className="hidden sm:flex" />
          </div>

          <div className="flex flex-1 items-center justify-center gap-3 truncate">
            <h1 className="truncate font-display text-base font-semibold sm:text-lg">{project.title}</h1>
            <StatusBadge status={project.status} />
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center -space-x-2 md:flex">
              {collaborators.map((c) => (
                <div
                  key={c.name}
                  title={c.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-xs font-semibold text-primary-foreground ${c.color}`}
                >
                  {c.name.charAt(0)}
                </div>
              ))}
            </div>
            <ThemeToggle />
            <Button variant="outline" size="sm" onClick={share}>
              <Share2 className="mr-2 h-4 w-4" /> Share
            </Button>
            <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90" onClick={approve}>
              <CheckCircle2 className="mr-2 h-4 w-4" /> Approve
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{collaborators.length} collaborators editing live</span>
          <span className="ml-2 inline-flex h-2 w-2 animate-pulse rounded-full bg-success" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Pane title="Source" lang={project.sourceLang}>
            <Textarea
              value={project.source}
              onChange={(e) => update({ source: e.target.value })}
              placeholder="Paste or type the source content here..."
              className="min-h-[420px] resize-none border-0 bg-transparent text-base leading-relaxed shadow-none focus-visible:ring-0"
            />
          </Pane>

          <Pane title="Translation" lang={project.targetLang} accent>
            <Textarea
              value={project.translation}
              onChange={(e) => update({ translation: e.target.value })}
              placeholder="Translate here, or use AI to get a head start..."
              className="min-h-[420px] resize-none border-0 bg-transparent text-base leading-relaxed shadow-none focus-visible:ring-0"
            />
          </Pane>
        </div>

        {/* AI suggestion bar */}
        <div className="mt-6 rounded-2xl border border-border/60 bg-card p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-sm font-semibold">AI Translation Assistant</div>
                <div className="text-xs text-muted-foreground">
                  Generate context-aware suggestions for the target language.
                </div>
              </div>
            </div>
            <Button onClick={generateSuggestion} className="bg-gradient-primary shadow-glow hover:opacity-95">
              <Sparkles className="mr-2 h-4 w-4" /> Suggest translation
            </Button>
          </div>

          {suggestion && (
            <div className="mt-4 rounded-xl border border-primary/30 bg-accent/40 p-4">
              <p className="text-sm leading-relaxed">{suggestion}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" onClick={acceptSuggestion}>
                  <Check className="mr-1.5 h-3.5 w-3.5" /> Accept
                </Button>
                <Button size="sm" variant="outline" onClick={() => toast.info("Edit mode — tweak below")}>
                  <Pencil className="mr-1.5 h-3.5 w-3.5" /> Edit
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setSuggestion(null)}>
                  <X className="mr-1.5 h-3.5 w-3.5" /> Reject
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Pane({
  title, lang, accent, children,
}: {
  title: string; lang: string; accent?: boolean; children: React.ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-card shadow-card ${
        accent ? "border-primary/30" : "border-border/60"
      }`}
    >
      <div className="flex items-center justify-between border-b border-border/60 bg-muted/40 px-5 py-3">
        <div className="font-display text-sm font-semibold">{title}</div>
        <Badge variant="secondary" className="border-0 bg-background font-mono text-xs">
          {lang}
        </Badge>
      </div>
      <div className="p-2">{children}</div>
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
