export const initialData = {
  profile: {
    name: "Kang Clone",
    role: "Software Engineer / Anak IT",
    summary:
      "Seorang anak IT yang suka ngoprek, membangun aplikasi web modern, dan mengutamakan clean code. Fokus di React, FastAPI, dan MongoDB.",
    location: "Indonesia",
    availability: "Open to Work / Freelance",
    email: "kang.clone@example.com",
    socials: {
      github: "https://github.com/kangclone",
      linkedin: "https://www.linkedin.com/in/kangclone",
    },
  },
  projects: [
    {
      id: "p1",
      title: "Sistem Absensi RFID",
      description:
        "Aplikasi absensi karyawan berbasis RFID dengan dashboard real-time dan ekspor laporan.",
      tags: ["React", "FastAPI", "MongoDB"],
      link: "#",
    },
    {
      id: "p2",
      title: "Portal Monitoring Server",
      description:
        "Monitoring resource server, alerting, dan audit log dengan UI responsif.",
      tags: ["Node.js", "Next.js", "Docker"],
      link: "#",
    },
    {
      id: "p3",
      title: "AI Code Assistant Mini",
      description:
        "Eksperimen LLM kecil untuk saran refactor dan snippet otomatis di VSCode.",
      tags: ["Python", "LLM", "Extension"],
      link: "#",
    },
  ],
  skills: [
    { name: "JavaScript/TypeScript", level: 85 },
    { name: "React", level: 88 },
    { name: "FastAPI", level: 80 },
    { name: "MongoDB", level: 78 },
    { name: "Docker", level: 70 },
  ],
  experience: [
    {
      id: "e1",
      company: "PT Teknologi Nusantara",
      role: "Frontend Engineer",
      period: "2023 — Sekarang",
      bullets: [
        "Membangun UI performa tinggi dengan React + Tailwind",
        "Integrasi API dan optimasi bundle size",
      ],
    },
    {
      id: "e2",
      company: "Freelance",
      role: "Fullstack Developer",
      period: "2021 — 2023",
      bullets: [
        "Bangun dashboard analitik, auth, dan CRUD end-to-end",
        "Deploy ke Docker/Kubernetes sederhana",
      ],
    },
  ],
};