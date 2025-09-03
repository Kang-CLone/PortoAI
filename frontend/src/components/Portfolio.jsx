import React, { useEffect, useMemo, useRef, useState } from "react";
import { initialData } from "../mock/mock";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Progress } from "./ui/progress";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Code2,
  Briefcase,
  Star,
  Image as ImageIcon,
  Camera,
  User,
} from "lucide-react";

const Section = ({ id, children }) =&gt; (
  <section id={id} className="scroll-mt-24"&gt;
    {children}
  </section&gt;
);

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() =&gt; {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =&gt; entries.forEach((e) =&gt; e.isIntersecting &amp;&amp; setVisible(true)),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () =&gt; io.disconnect();
  }, []);
  return { ref, visible };
}

function Nav() {
  const linkClass =
    "text-sm font-medium text-foreground/80 hover:text-yellow-500 transition-colors";
  const scrollTo = (id) =&gt; {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border"&gt;
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between"&gt;
        <div className="flex items-center gap-2"&gt;
          <div className="h-3 w-3 rounded-full bg-yellow-500 shadow-[0_0_20px_2px_rgba(234,179,8,0.6)]" /&gt;
          <span className="font-semibold"&gt;Kang Clone</span&gt;
        </div&gt;
        <nav className="flex items-center gap-6"&gt;
          <button className={linkClass} onClick={() =&gt; scrollTo("about")}&gt;About</button&gt;
          <button className={linkClass} onClick={() =&gt; scrollTo("projects")}&gt;Projects</button&gt;
          <button className={linkClass} onClick={() =&gt; scrollTo("skills")}&gt;Skills</button&gt;
          <button className={linkClass} onClick={() =&gt; scrollTo("experience")}&gt;Experience</button&gt;
          <Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-500/10" onClick={() =&gt; scrollTo("contact")}&gt;
            Kontak
          </Button&gt;
        </nav&gt;
      </div&gt;
    </header&gt;
  );
}

function PhotoUploader({ value, onChange }) {
  const inputRef = useRef();
  const pick = () =&gt; inputRef.current?.click();
  const handle = (e) =&gt; {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () =&gt; onChange(reader.result);
    reader.readAsDataURL(file);
  };
  return (
    <div className="relative group"&gt;
      <div className="h-40 w-40 rounded-full bg-neutral-900 border border-yellow-600 shadow-[0_0_60px_8px_rgba(234,179,8,0.12)] overflow-hidden flex items-center justify-center"&gt;
        {value ? (
          <img src={value} alt="Foto profil" className="h-full w-full object-cover" /&gt;
        ) : (
          <div className="flex flex-col items-center gap-2 text-foreground/60"&gt;
            <User className="h-8 w-8" /&gt;
            <span className="text-xs"&gt;Upload foto</span&gt;
          </div&gt;
        )}
      </div&gt;
      <Button size="sm" variant="secondary" className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black hover:bg-yellow-400" onClick={pick}&gt;
        <Camera className="h-4 w-4 mr-1" /&gt; Ganti Foto
      </Button&gt;
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handle} /&gt;
    </div&gt;
  );
}

function Hero({ profilePhoto, setProfilePhoto, profile }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className="relative overflow-hidden"&gt;
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl pointer-events-none" /&gt;
      <div className={`mx-auto max-w-6xl px-4 pt-16 pb-24 grid md:grid-cols-2 gap-10 items-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        <div className="space-y-6"&gt;
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-yellow-500"&gt;
            <Star className="h-4 w-4" /&gt; Anak IT
          </span&gt;
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight"&gt;
            Kang Clone
            <span className="block text-lg md:text-2xl font-semibold text-foreground/70 mt-2"&gt;
              Software Engineer — fokus di web modern
            </span&gt;
          </h1&gt;
          <p className="text-foreground/80 max-w-xl"&gt;{profile.summary}</p&gt;
          <div className="flex gap-3"&gt;
            <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() =&gt; {
              const el = document.getElementById("projects");
              el?.scrollIntoView({ behavior: "smooth" });
            }}&gt;
              Lihat Proyek <ArrowRight className="h-4 w-4 ml-2" /&gt;
            </Button&gt;
            <Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-500/10" onClick={() =&gt; alert("CV akan tersedia nanti.")}&gt;
              <Download className="h-4 w-4 mr-2" /&gt; Download CV
            </Button&gt;
          </div&gt;
          <div className="flex gap-4 pt-2"&gt;
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-yellow-500 transition-colors"&gt;
              <Github /&gt;
            </a&gt;
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-yellow-500 transition-colors"&gt;
              <Linkedin /&gt;
            </a&gt;
            <a href={`mailto:${profile.email}`} className="text-foreground/70 hover:text-yellow-500 transition-colors"&gt;
              <Mail /&gt;
            </a&gt;
          </div&gt;
        </div&gt;
        <div className="flex md:justify-end justify-center"&gt;
          <PhotoUploader value={profilePhoto} onChange={setProfilePhoto} /&gt;
        </div&gt;
      </div&gt;
    </div&gt;
  );
}

function About({ profile }) {
  const { ref, visible } = useReveal();
  return (
    <Section id="about"&gt;
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        <Card&gt;
          <CardHeader&gt;
            <CardTitle&gt;Tentang Saya</CardTitle&gt;
          </CardHeader&gt;
          <CardContent className="text-foreground/80"&gt;
            <p&gt;{profile.summary}</p&gt;
            <div className="mt-4 flex flex-wrap gap-2 text-sm"&gt;
              <Badge className="bg-yellow-600 text-black hover:bg-yellow-500"&gt;{profile.location}</Badge&gt;
              <Badge variant="outline" className="border-yellow-600 text-yellow-600"&gt;{profile.availability}</Badge&gt;
            </div&gt;
          </CardContent&gt;
        </Card&gt;
      </div&gt;
    </Section&gt;
  );
}

function Projects({ items, onAdd }) {
  const { ref, visible } = useReveal();
  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tags: "" });

  const submit = () =&gt; {
    if (!form.title) return;
    onAdd({
      id: "p" + Math.random().toString(36).slice(2, 7),
      title: form.title,
      description: form.description,
      tags: form.tags
        .split(",")
        .map((t) =&gt; t.trim())
        .filter(Boolean),
      link: "#",
    });
    setForm({ title: "", description: "", tags: "" });
    setOpenForm(false);
  };

  return (
    <Section id="projects"&gt;
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        <div className="flex items-center justify-between mb-6"&gt;
          <h2 className="text-2xl font-bold"&gt;Proyek Pilihan</h2&gt;
          <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() =&gt; setOpenForm((v) =&gt; !v)}&gt;
            <Code2 className="h-4 w-4 mr-2" /&gt; Tambah Proyek
          </Button&gt;
        </div&gt;
        {openForm &amp;&amp; (
          <Card className="mb-6"&gt;
            <CardContent className="p-4 grid md:grid-cols-3 gap-3"&gt;
              <Input placeholder="Judul" value={form.title} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, title: e.target.value }))} /&gt;
              <Input placeholder="Tag (pisah koma)" value={form.tags} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, tags: e.target.value }))} /&gt;
              <div className="flex gap-2"&gt;
                <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={submit}&gt;Simpan</Button&gt;
                <Button variant="outline" onClick={() =&gt; setOpenForm(false)}&gt;Batal</Button&gt;
              </div&gt;
              <div className="md:col-span-3"&gt;
                <Textarea rows={3} placeholder="Deskripsi" value={form.description} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, description: e.target.value }))} /&gt;
              </div&gt;
            </CardContent&gt;
          </Card&gt;
        )}
        <div className="grid md:grid-cols-3 gap-6"&gt;
          {items.map((p) =&gt; (
            <Card key={p.id} className="group hover:shadow-lg transition-shadow"&gt;
              <CardHeader&gt;
                <CardTitle className="flex items-center justify-between"&gt;
                  {p.title}
                </CardTitle&gt;
              </CardHeader&gt;
              <CardContent&gt;
                <p className="text-sm text-foreground/80"&gt;{p.description}</p&gt;
                <div className="mt-4 flex flex-wrap gap-2"&gt;
                  {p.tags.map((t) =&gt; (
                    <Badge key={t} variant="secondary" className="bg-neutral-800 text-yellow-400 border border-neutral-700"&gt;
                      {t}
                    </Badge&gt;
                  ))}
                </div&gt;
              </CardContent&gt;
            </Card&gt;
          ))}
        </div&gt;
      </div&gt;
    </Section&gt;
  );
}

function Skills({ items }) {
  const { ref, visible } = useReveal();
  return (
    <Section id="skills"&gt;
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        <h2 className="text-2xl font-bold mb-6"&gt;Keahlian</h2&gt;
        <div className="grid md:grid-cols-2 gap-6"&gt;
          {items.map((s) =&gt; (
            <Card key={s.name}&gt;
              <CardContent className="p-4"&gt;
                <div className="flex items-center justify-between mb-2"&gt;
                  <span className="font-medium"&gt;{s.name}</span&gt;
                  <span className="text-sm text-yellow-500"&gt;{s.level}%</span&gt;
                </div&gt;
                <Progress value={s.level} className="h-2 bg-neutral-900" /&gt;
              </CardContent&gt;
            </Card&gt;
          ))}
        </div&gt;
      </div&gt;
    </Section&gt;
  );
}

function Experience({ items }) {
  const { ref, visible } = useReveal();
  return (
    <Section id="experience"&gt;
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        <h2 className="text-2xl font-bold mb-6"&gt;Pengalaman</h2&gt;
        <div className="relative pl-6"&gt;
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-neutral-800" /&gt;
          {items.map((e) =&gt; (
            <div key={e.id} className="relative mb-8"&gt;
              <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-yellow-500" /&gt;
              <Card&gt;
                <CardContent className="p-4"&gt;
                  <div className="flex items-center justify-between"&gt;
                    <div className="font-semibold"&gt;{e.role} — {e.company}</div&gt;
                    <span className="text-sm text-foreground/60"&gt;{e.period}</span&gt;
                  </div&gt;
                  <ul className="mt-2 list-disc pl-5 text-sm text-foreground/80 space-y-1"&gt;
                    {e.bullets.map((b, i) =&gt; (
                      <li key={i}&gt;{b}</li&gt;
                    ))}
                  </ul&gt;
                </CardContent&gt;
              </Card&gt;
            </div&gt;
          ))}
        </div&gt;
      </div&gt;
    </Section&gt;
  );
}

function Contact() {
  const { ref, visible } = useReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = () =&gt; {
    if (!form.name || !form.email || !form.message) return;
    const inbox = JSON.parse(localStorage.getItem("kc_messages") || "[]");
    inbox.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem("kc_messages", JSON.stringify(inbox));
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() =&gt; setSent(false), 4000);
  };

  return (
    <Section id="contact"&gt;
      <div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        <h2 className="text-2xl font-bold mb-6"&gt;Kontak</h2&gt;
        <div className="grid md:grid-cols-2 gap-6"&gt;
          <Card&gt;
            <CardContent className="p-4 space-y-3"&gt;
              <Input placeholder="Nama" value={form.name} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, name: e.target.value }))} /&gt;
              <Input type="email" placeholder="Email" value={form.email} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, email: e.target.value }))} /&gt;
              <Textarea rows={4} placeholder="Pesan" value={form.message} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, message: e.target.value }))} /&gt;
              <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={submit}&gt;Kirim</Button&gt;
              {sent &amp;&amp; (
                <Alert&gt;
                  <AlertTitle&gt;Terkirim!</AlertTitle&gt;
                  <AlertDescription&gt;Pesanmu tersimpan secara lokal (mock).</AlertDescription&gt;
                </Alert&gt;
              )}
            </CardContent&gt;
          </Card&gt;
          <Card&gt;
            <CardContent className="p-4 space-y-2 text-sm text-foreground/80"&gt;
              <p&gt;Saya terbuka untuk kolaborasi, freelance, atau full-time.</p&gt;
              <div className="flex gap-3 pt-2"&gt;
                <a href="#" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500"&gt;
                  <Github className="h-4 w-4" /&gt; GitHub
                </a&gt;
                <a href="#" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500"&gt;
                  <Linkedin className="h-4 w-4" /&gt; LinkedIn
                </a&gt;
                <a href="mailto:kang.clone@example.com" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500"&gt;
                  <Mail className="h-4 w-4" /&gt; Email
                </a&gt;
              </div&gt;
            </CardContent&gt;
          </Card&gt;
        </div&gt;
      </div&gt;
    </Section&gt;
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-12"&gt;
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-4"&gt;
        <span className="text-foreground/60"&gt;© {new Date().getFullYear()} Kang Clone. All rights reserved.</span&gt;
        <div className="flex items-center gap-4"&gt;
          <a href="#" className="text-foreground/70 hover:text-yellow-500"&gt;<Github className="h-4 w-4" /&gt;</a&gt;
          <a href="#" className="text-foreground/70 hover:text-yellow-500"&gt;<Linkedin className="h-4 w-4" /&gt;</a&gt;
          <a href="mailto:kang.clone@example.com" className="text-foreground/70 hover:text-yellow-500"&gt;<Mail className="h-4 w-4" /&gt;</a&gt;
        </div&gt;
      </div&gt;
    </footer&gt;
  );
}

export default function Portfolio() {
  const [data, setData] = useLocalStorage("kc_data", initialData);
  const [photo, setPhoto] = useLocalStorage("kc_profile_photo", "");

  const addProject = (p) =&gt; {
    setData((d) =&gt; ({ ...d, projects: [p, ...d.projects] }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground"&gt;
      <Nav /&gt;
      <main&gt;
        <Hero profilePhoto={photo} setProfilePhoto={setPhoto} profile={data.profile} /&gt;
        <About profile={data.profile} /&gt;
        <Projects items={data.projects} onAdd={addProject} /&gt;
        <Skills items={data.skills} /&gt;
        <Experience items={data.experience} /&gt;
        <Contact /&gt;
      </main&gt;
      <Footer /&gt;
    </div&gt;
  );
}