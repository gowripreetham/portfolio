export type IconName =
  | "gem"
  | "flame"
  | "star"
  | "coin"
  | "shield"
  | "bolt"
  | "key"
  | "orb";

export interface PowerUp {
  icon: IconName;
  name: string;
  level: string;
}

export interface PowerUpCategory {
  title: string;
  items: PowerUp[];
}

export const skills: PowerUpCategory[] = [
  {
    title: "► LANGUAGES",
    items: [
      { icon: "flame", name: "Python", level: "LV 99" },
      { icon: "bolt", name: "SQL", level: "LV 92" },
      { icon: "gem", name: "JavaScript", level: "LV 78" },
      { icon: "shield", name: "Java", level: "LV 80" },
    ],
  },
  {
    title: "► ML / AI",
    items: [
      { icon: "star", name: "LLMs / RAG", level: "LV 95" },
      { icon: "orb", name: "PyTorch", level: "LV 88" },
      { icon: "flame", name: "Transformers", level: "LV 90" },
      { icon: "key", name: "LangChain", level: "LV 87" },
    ],
  },
  {
    title: "► CLOUD / DEVOPS",
    items: [
      { icon: "shield", name: "AWS", level: "LV 82" },
      { icon: "bolt", name: "Docker", level: "LV 85" },
      { icon: "gem", name: "GitHub Actions", level: "LV 80" },
      { icon: "orb", name: "Linux", level: "LV 88" },
    ],
  },
  {
    title: "► DATABASES",
    items: [
      { icon: "coin", name: "PostgreSQL", level: "LV 90" },
      { icon: "orb", name: "PostGIS", level: "LV 84" },
      { icon: "gem", name: "DuckDB", level: "LV 80" },
      { icon: "key", name: "FAISS / Chroma", level: "LV 85" },
    ],
  },
];
