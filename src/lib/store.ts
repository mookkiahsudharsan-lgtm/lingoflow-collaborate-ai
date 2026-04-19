// Lightweight in-memory + localStorage placeholder store.
// Ready to be swapped for Lovable Cloud (Supabase) integration later.

export type Project = {
  id: string;
  title: string;
  sourceLang: string;
  targetLang: string;
  status: "Draft" | "In Review" | "Approved";
  updatedAt: string;
  source: string;
  translation: string;
};

const KEY = "lingoflow:projects";

const seed: Project[] = [
  {
    id: "p1",
    title: "Acme Q4 Product Launch",
    sourceLang: "EN",
    targetLang: "FR",
    status: "In Review",
    updatedAt: new Date().toISOString(),
    source:
      "Introducing our most powerful release yet. Built for teams that move fast and ship often.",
    translation:
      "Découvrez notre version la plus puissante à ce jour. Conçue pour les équipes qui avancent vite et livrent souvent.",
  },
  {
    id: "p2",
    title: "Wanderlust Travel Guide",
    sourceLang: "EN",
    targetLang: "JA",
    status: "Draft",
    updatedAt: new Date().toISOString(),
    source: "Discover hidden gems across the Mediterranean coast.",
    translation: "",
  },
  {
    id: "p3",
    title: "FinTech Onboarding Emails",
    sourceLang: "EN",
    targetLang: "ES",
    status: "Approved",
    updatedAt: new Date().toISOString(),
    source: "Welcome aboard! Let's set up your account in under 2 minutes.",
    translation: "¡Bienvenido! Configuremos tu cuenta en menos de 2 minutos.",
  },
];

function isBrowser() {
  return typeof window !== "undefined";
}

export function getProjects(): Project[] {
  if (!isBrowser()) return seed;
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw) as Project[];
  } catch {
    return seed;
  }
}

export function getProject(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id);
}

export function saveProjects(projects: Project[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(projects));
}

export function upsertProject(project: Project) {
  const all = getProjects();
  const idx = all.findIndex((p) => p.id === project.id);
  if (idx >= 0) all[idx] = project;
  else all.unshift(project);
  saveProjects(all);
}

export function createProject(input: {
  title: string;
  sourceLang: string;
  targetLang: string;
}): Project {
  const project: Project = {
    id: `p${Date.now()}`,
    title: input.title,
    sourceLang: input.sourceLang,
    targetLang: input.targetLang,
    status: "Draft",
    updatedAt: new Date().toISOString(),
    source: "",
    translation: "",
  };
  upsertProject(project);
  return project;
}
