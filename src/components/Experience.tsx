"use client";

import Reveal from "./Reveal";
import { Briefcase, Users, type LucideIcon } from "lucide-react";

const professional = [
  {
    role: "SAP FI/CO Consultant - Intern",
    org: "PT. Insaba",
    period: "2025",
    desc: "Mendukung stabilisasi sistem dan penutupan buku akhir periode. Menghubungkan proses bisnis keuangan dengan sistem SAP ERP.",
  },
  {
    role: "Bootcamp Ethical Hacking",
    org: "MBC LAB",
    period: "2024",
    desc: "Mempelajari fundamental ethical hacking - reconnaissance, vulnerability scanning, hingga exploitation dasar.",
  },
];

const organizational = [
  {
    role: "Staff Ahli Kemahasiswaan",
    org: "HMIT",
    period: "2026–2027",
    desc: "Berkontribusi di bidang kemahasiswaan Himpunan Mahasiswa Informatika Telkom.",
  },
  {
    role: "Ketua Pelaksana EVEREST",
    org: "HMIT",
    period: "2026",
    desc: "Memimpin ajang lomba olahraga tingkat prodi dari perencanaan hingga pelaksanaan.",
  },
  {
    role: "Event Planner Team (EPT)",
    org: "Proximiti 2026",
    period: "2026",
    desc: "Merancang konsep dan mengoordinasikan eksekusi seluruh rangkaian acara kaderisasi mahasiswa baru program studi Teknologi Informasi.",
  },
  {
    role: "Koordinator Liaison Officer",
    org: "Megabit 9.0",
    period: "2026",
    desc: "Mengelola tim LO dan menjembatani mahasiswa baru dengan divisi acara.",
  },
];

type Item = { role: string; org: string; period: string; desc: string };

function Timeline({ title, icon: Icon, items }: { title: string; icon: LucideIcon; items: Item[] }) {
  return (
    <Reveal>
      <h3 className="text-xs font-mono text-accent uppercase tracking-widest mb-5 flex items-center gap-2">
        <Icon size={14} aria-hidden="true" /> {title}
      </h3>
      <ol className="relative border-l border-surface-border ml-1.5 space-y-6">
        {items.map((item) => (
          <li key={`${item.org}-${item.role}`} className="relative pl-6">
            <span aria-hidden="true" className="absolute -left-[6.5px] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-bg" />
            <p className="text-xs font-mono text-muted mb-1">{item.period}</p>
            <h4 className="font-semibold leading-snug">{item.role}</h4>
            <p className="text-accent text-sm">{item.org}</p>
            <p className="text-sm text-muted leading-relaxed mt-1">{item.desc}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <Reveal className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
          Work & <span className="text-accent">Experience</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Timeline title="Professional" icon={Briefcase} items={professional} />
        <Timeline title="Organizations" icon={Users} items={organizational} />
      </div>
    </section>
  );
}
