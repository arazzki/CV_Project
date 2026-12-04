import { Code2, Compass, Layers, Wrench } from "lucide-react";

export const skillGroups = [
  {
    category: "Languages",
    icon: Code2,
    items: ["C++", "Golang", "JavaScript", "TypeScript", "Python", "HTML/CSS"],
    span: "md:col-span-2",
  },
  {
    category: "Frameworks & Libraries",
    icon: Layers,
    items: ["React.js", "Next.js", "Flutter", "Tailwind CSS", "Electron", "Node.js"],
    span: "md:col-span-1",
  },
  {
    category: "DevOps & Tools",
    icon: Wrench,
    items: ["Git", "Docker", "PostgreSQL"],
    span: "md:col-span-1",
  },
  {
    category: "Currently Exploring",
    icon: Compass,
    items: ["Cloud Computing", "Ethical Hacking", "SAP ERP"],
    span: "md:col-span-2",
  },
];
