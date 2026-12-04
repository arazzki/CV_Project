import { Bot, Code2, Newspaper, ScanLine, type LucideIcon } from "lucide-react";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  githubUrl?: string;
  /** Set only when the file exists in public/projects/. */
  image?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "nemesis-ide",
    title: "Nemesis IDE",
    category: "Desktop App",
    description: "IDE desktop modern & ringan berbasis Electron, React, dan Monaco Editor dengan live terminal runner serta sistem bridge Node.js lokal.",
    tags: ["Electron", "React", "Monaco Editor", "Node.js"],
    icon: Code2,
    githubUrl: "https://github.com/arazzki/NemesisIDE",
    featured: true,
  },
  {
    slug: "scanaja",
    title: "ScanAja",
    category: "Mobile App",
    description: "Aplikasi pemindai dokumen pintar, konversi berkas (PDF/Gambar), dan tanda tangan digital berbasis Flutter & Native Android.",
    tags: ["Flutter", "Dart", "Android"],
    icon: ScanLine,
    githubUrl: "https://github.com/arazzki/ScanAja",
  },
  {
    slug: "receipt-bot",
    title: "receipt_bot",
    category: "Bot",
    description: "Bot otomatis yang memproses dan menganalisis struk belanja — mengekstrak data pembelian secara otomatis dari gambar atau file.",
    tags: ["Python", "Telegram Bot"],
    icon: Bot,
    githubUrl: "https://github.com/arazzki/receipt_bot",
  },
  {
    slug: "journalink",
    title: "Journalink",
    category: "Web App",
    description: "Platform web untuk menulis dan mengelola jurnal secara digital dengan antarmuka modern yang responsif.",
    tags: ["Next.js", "JavaScript", "Tailwind", "Vite"],
    icon: Newspaper,
    githubUrl: "https://github.com/arazzki/Journalink",
  },
];
