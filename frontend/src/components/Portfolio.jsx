import React, { useEffect, useMemo, useRef, useState } from "react";
import { initialData } from "../mock/mock";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { api } from "../lib/api";
import AIWidget from "./AIWidget";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Code2,
  Star,
  Camera,
  User,
  Wand2,
} from "lucide-react";

const Section = ({ id, children }) => (
  <section id={id} className="scroll-mt-24">
    {children}
  </section>
);

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function Nav() {
  const linkClass =
    "text-sm font-medium text-foreground/80 hover:text-yellow-500 transition-colors";
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-yellow-500 shadow-[0_0_20px_2px_rgba(234,179,8,0.6)]" />
          <span className="font-semibold">Kang Clone</span>
        </div>
        <nav className="flex items-center gap-6">
          <button className={linkClass} onClick={() => scrollTo("about")}>About</button>
          <button className={linkClass} onClick={() => scrollTo("projects")}>Projects</button>
          <button className={linkClass} onClick={() => scrollTo("skills")}>Skills</button>
          <button className={linkClass} onClick={() => scrollTo("experience")}>Experience</button>
          <Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-500/10" onClick={() => scrollTo("contact")}>
            Kontak
          </Button>
        </nav>
      </div>
    </header>
  );
}

function PhotoUploader({ value, onChange }) {
  const inputRef = useRef();
  const pick = () => inputRef.current?.click();
  const handle = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };
  return (
    <div className="relative group">
      <div className="h-40 w-40 rounded-full bg-neutral-900 border border-yellow-600 shadow-[0_0_60px_8px_rgba(234,179,8,0.12)] overflow-hidden flex items-center justify-center">
        {value ? (
          <img src={value} alt="Foto profil" className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-foreground/60">
            <User className="h-8 w-8" />
            <span className="text-xs">Upload foto</span>
          </div>
        )}
      </div>
      <Button size="sm" variant="secondary" className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black hover:bg-yellow-400" onClick={pick}>
        <Camera className="h-4 w-4 mr-1" /> Ganti Foto
      </Button>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handle} />
    </div>
  );
}

function Hero({ profilePhoto, setProfilePhoto, profile }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className="relative overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl pointer-events-none" />
      <div className={`mx-auto max-w-6xl px-4 pt-16 pb-24 grid md:grid-cols-2 gap-10 items-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-yellow-500">
            <Star className="h-4 w-4" /> Anak IT
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Kang Clone
            <span className="block text-lg md:text-2xl font-semibold text-foreground/70 mt-2">
              Software Engineer — fokus di web modern
            </span>
          </h1>
          <p className="text-foreground/80 max-w-xl">{profile.summary}</p>
          <div className="flex gap-3">
            <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() => {
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}>
              Lihat Proyek <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-500/10" onClick={() => alert("CV akan tersedia nanti.")}>
              <Download className="h-4 w-4 mr-2" /> Download CV
            </Button>
          </div>
          <div className="flex gap-4 pt-2">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-yellow-500 transition-colors">
              <Github />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-yellow-500 transition-colors">
              <Linkedin />
            </a>
            <a href={`mailto:${profile.email}`} className="text-foreground/70 hover:text-yellow-500 transition-colors">
              <Mail />
            </a>
          </div>
        </div>
        <div className="flex md:justify-end justify-center">
          <PhotoUploader value={profilePhoto} onChange={setProfilePhoto} />
        </div>
      </div>
    </div>
  );
}

function About({ profile }) {
  const { ref, visible } = useReveal();
  return (
    <Section id="about">
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        <Card>
          <CardHeader>
            <CardTitle>Tentang Saya</CardTitle>
          </CardHeader>
          <CardContent className="text-foreground/80">
            <p>{profile.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Badge className="bg-yellow-600 text-black hover:bg-yellow-500">{profile.location}</Badge>
              <Badge variant="outline" className="border-yellow-600 text-yellow-600">{profile.availability}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

function Projects({ items, onAdd, onImprove }) {
  const { ref, visible } = useReveal();
  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tags: "" });

  const submit = () => {
    if (!form.title) return;
    const newProject = {
      id: "p" + Math.random().toString(36).slice(2, 7),
      title: form.title,
      description: form.description,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      link: "#",
      created_at: new Date().toISOString(),
    };
    onAdd(newProject);
    setForm({ title: "", description: "", tags: "" });
    setOpenForm(false);
  };

  return (
    <Section id="projects">
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Proyek Pilihan</h2>
          <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() => setOpenForm((v) => !v)}>
            <Code2 className="h-4 w-4 mr-2" /> Tambah Proyek
          </Button>
        </div>
        {openForm && (
          <Card className="mb-6">
            <CardContent className="p-4 grid md:grid-cols-3 gap-3">
              <Input placeholder="Judul" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              <Input placeholder="Tag (pisah koma)" value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} />
              <div className="flex gap-2">
                <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={submit}>Simpan</Button>
                <Button variant="outline" onClick={() => setOpenForm(false)}>Batal</Button>
              </div>
              <div className="md:col-span-3">
                <Textarea rows={3} placeholder="Deskripsi" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>
            </CardContent>
          </Card>
        )}
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((p) => (
            <Card key={p.id} className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {p.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground/80">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="bg-neutral-800 text-yellow-400 border border-neutral-700">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4">
                  <Button variant="outline" className="border-yellow-600 text-yellow-600 hover:bg-yellow-500/10" onClick={() => onImprove(p)}>
                    <Wand2 className="h-4 w-4 mr-2" /> Perindah AI
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills({ items }) {
  const { ref, visible } = useReveal();
  return (
    <Section id="skills">
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        <h2 className="text-2xl font-bold mb-6">Keahlian</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((s) => (
            <Card key={s.name}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-sm text-yellow-500">{s.level}%</span>
                </div>
                <Progress value={s.level} className="h-2 bg-neutral-900" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Experience({ items }) {
  const { ref, visible } = useReveal();
  return (
    <Section id="experience">
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        <h2 className="text-2xl font-bold mb-6">Pengalaman</h2>
        <div className="relative pl-6">
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-neutral-800" />
          {items.map((e) => (
            <div key={e.id} className="relative mb-8">
              <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-yellow-500" />
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{e.role} — {e.company}</div>
                    <span className="text-sm text-foreground/60">{e.period}</span>
                  </div>
                  <ul className="mt-2 list-disc pl-5 text-sm text-foreground/80 space-y-1">
                    {e.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const { ref, visible } = useReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [draft, setDraft] = useState("");

  const submit = async () => {
    if (!form.name || !form.email || !form.message) return;
    try {
      await api.sendMessage(form);
    } catch (e) {
      // fallback local
      const inbox = JSON.parse(localStorage.getItem("kc_messages") || "[]");
      inbox.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("kc_messages", JSON.stringify(inbox));
    }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const genDraft = async () => {
    if (!form.name || !form.email || !form.message) return;
    try {
      const res = await api.aiReplyContact(form);
      setDraft(res.draft);
    } catch (e) {
      setDraft("Halo! Terima kasih sudah menghubungi. Saya akan balas segera. (Mock)");
    }
  };

  return (
    <Section id="contact">
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        <h2 className="text-2xl font-bold mb-6">Kontak</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-4 space-y-3">
              <Input placeholder="Nama" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              <Input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
              <Textarea rows={4} placeholder="Pesan" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
              <div className="flex gap-2">
                <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={submit}>Kirim</Button>
                <Button variant="outline" className="border-yellow-600 text-yellow-600 hover:bg-yellow-500/10" onClick={genDraft}><Wand2 className="h-4 w-4 mr-2"/>AI Draft</Button>
              </div>
              {sent && (
                <Alert>
                  <AlertTitle>Terkirim!</AlertTitle>
                  <AlertDescription>Pesanmu tersimpan (DB atau lokal jika offline).</AlertDescription>
                </Alert>
              )}
              {draft && (
                <Card className="bg-neutral-900">
                  <CardContent className="p-3 text-sm text-foreground/80">{draft}</CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 space-y-2 text-sm text-foreground/80">
              <p>Saya terbuka untuk kolaborasi, freelance, atau full-time.</p>
              <div className="flex gap-3 pt-2">
                <a href="#" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500">
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a href="#" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a href="mailto:kang.clone@example.com" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500">
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-12">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-foreground/60">© {new Date().getFullYear()} Kang Clone. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a href="#" className="text-foreground/70 hover:text-yellow-500"><Github className="h-4 w-4" /></a>
          <a href="#" className="text-foreground/70 hover:text-yellow-500"><Linkedin className="h-4 w-4" /></a>
          <a href="mailto:kang.clone@example.com" className="text-foreground/70 hover:text-yellow-500"><Mail className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [data, setData] = useLocalStorage("kc_data", initialData);
  const [photo, setPhoto] = useLocalStorage("kc_profile_photo", "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [profile, projects, skills, experience] = await Promise.all([
          api.getProfile(),
          api.listProjects(),
          api.listSkills(),
          api.listExperience(),
        ]);
        if (!mounted) return;
        setData({ profile, projects, skills, experience });
      } catch (e) {
        // fallback to mock already in localStorage
      } finally {
        setLoading(false);
      }
    }
    load();
    return () => { mounted = false };
  }, []);

  const addProject = async (p) => {
    // Optimistic
    setData((d) => ({ ...d, projects: [p, ...d.projects] }));
    try {
      const created = await api.createProject(p);
      setData((d) => ({ ...d, projects: d.projects.map((x) => (x.id === p.id ? created : x)) }));
    } catch (e) {
      // keep local
    }
  };

  const improveProject = async (project) => {
    try {
      const res = await api.aiSummarizeProject({
        title: project.title,
        description: project.description,
        tags: project.tags,
      });
      const updated = { description: res.improved };
      setData((d) => ({
        ...d,
        projects: d.projects.map((x) => (x.id === project.id ? { ...x, ...updated } : x)),
      }));
      // Try persist
      await api.updateProject(project.id, updated);
    } catch (e) {
      // ignore
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-foreground/70">Memuat...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero profilePhoto={photo} setProfilePhoto={setPhoto} profile={data.profile} />
        <About profile={data.profile} />
        <Projects items={data.projects} onAdd={addProject} onImprove={improveProject} />
        <Skills items={data.skills} />
        <Experience items={data.experience} />
        <Contact />
      </main>
      <Footer />
      <AIWidget />
    </div>
  );
}