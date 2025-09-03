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
  &lt;section id={id} className="scroll-mt-24"&gt;
    {children}
  &lt;/section&gt;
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
    &lt;header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border"&gt;
      &lt;div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between"&gt;
        &lt;div className="flex items-center gap-2"&gt;
          &lt;div className="h-3 w-3 rounded-full bg-yellow-500 shadow-[0_0_20px_2px_rgba(234,179,8,0.6)]" /&gt;
          &lt;span className="font-semibold"&gt;Kang Clone&lt;/span&gt;
        &lt;/div&gt;
        &lt;nav className="flex items-center gap-6"&gt;
          &lt;button className={linkClass} onClick={() =&gt; scrollTo("about")}&gt;About&lt;/button&gt;
          &lt;button className={linkClass} onClick={() =&gt; scrollTo("projects")}&gt;Projects&lt;/button&gt;
          &lt;button className={linkClass} onClick={() =&gt; scrollTo("skills")}&gt;Skills&lt;/button&gt;
          &lt;button className={linkClass} onClick={() =&gt; scrollTo("experience")}&gt;Experience&lt;/button&gt;
          &lt;Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-500/10" onClick={() =&gt; scrollTo("contact")}&gt;
            Kontak
          &lt;/Button&gt;
        &lt;/nav&gt;
      &lt;/div&gt;
    &lt;/header&gt;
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
    &lt;div className="relative group"&gt;
      &lt;div className="h-40 w-40 rounded-full bg-neutral-900 border border-yellow-600 shadow-[0_0_60px_8px_rgba(234,179,8,0.12)] overflow-hidden flex items-center justify-center"&gt;
        {value ? (
          &lt;img src={value} alt="Foto profil" className="h-full w-full object-cover" /&gt;
        ) : (
          &lt;div className="flex flex-col items-center gap-2 text-foreground/60"&gt;
            &lt;User className="h-8 w-8" /&gt;
            &lt;span className="text-xs"&gt;Upload foto&lt;/span&gt;
          &lt;/div&gt;
        )}
      &lt;/div&gt;
      &lt;Button size="sm" variant="secondary" className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black hover:bg-yellow-400" onClick={pick}&gt;
        &lt;Camera className="h-4 w-4 mr-1" /&gt; Ganti Foto
      &lt;/Button&gt;
      &lt;input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handle} /&gt;
    &lt;/div&gt;
  );
}

function Hero({ profilePhoto, setProfilePhoto, profile }) {
  const { ref, visible } = useReveal();
  return (
    &lt;div ref={ref} className="relative overflow-hidden"&gt;
      &lt;div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl pointer-events-none" /&gt;
      &lt;div className={`mx-auto max-w-6xl px-4 pt-16 pb-24 grid md:grid-cols-2 gap-10 items-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        &lt;div className="space-y-6"&gt;
          &lt;span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-yellow-500"&gt;
            &lt;Star className="h-4 w-4" /&gt; Anak IT
          &lt;/span&gt;
          &lt;h1 className="text-3xl md:text-5xl font-extrabold leading-tight"&gt;
            Kang Clone
            &lt;span className="block text-lg md:text-2xl font-semibold text-foreground/70 mt-2"&gt;
              Software Engineer — fokus di web modern
            &lt;/span&gt;
          &lt;/h1&gt;
          &lt;p className="text-foreground/80 max-w-xl"&gt;{profile.summary}&lt;/p&gt;
          &lt;div className="flex gap-3"&gt;
            &lt;Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() =&gt; {
              const el = document.getElementById("projects");
              el?.scrollIntoView({ behavior: "smooth" });
            }}&gt;
              Lihat Proyek &lt;ArrowRight className="h-4 w-4 ml-2" /&gt;
            &lt;/Button&gt;
            &lt;Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-500/10" onClick={() =&gt; alert("CV akan tersedia nanti.")}&gt;
              &lt;Download className="h-4 w-4 mr-2" /&gt; Download CV
            &lt;/Button&gt;
          &lt;/div&gt;
          &lt;div className="flex gap-4 pt-2"&gt;
            &lt;a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-yellow-500 transition-colors"&gt;
              &lt;Github /&gt;
            &lt;/a&gt;
            &lt;a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-foreground/70 hover:text-yellow-500 transition-colors"&gt;
              &lt;Linkedin /&gt;
            &lt;/a&gt;
            &lt;a href={`mailto:${profile.email}`} className="text-foreground/70 hover:text-yellow-500 transition-colors"&gt;
              &lt;Mail /&gt;
            &lt;/a&gt;
          &lt;/div&gt;
        &lt;/div&gt;
        &lt;div className="flex md:justify-end justify-center"&gt;
          &lt;PhotoUploader value={profilePhoto} onChange={setProfilePhoto} /&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  );
}

function About({ profile }) {
  const { ref, visible } = useReveal();
  return (
    &lt;Section id="about"&gt;
      &lt;div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        &lt;Card&gt;
          &lt;CardHeader&gt;
            &lt;CardTitle&gt;Tentang Saya&lt;/CardTitle&gt;
          &lt;/CardHeader&gt;
          &lt;CardContent className="text-foreground/80"&gt;
            &lt;p&gt;{profile.summary}&lt;/p&gt;
            &lt;div className="mt-4 flex flex-wrap gap-2 text-sm"&gt;
              &lt;Badge className="bg-yellow-600 text-black hover:bg-yellow-500"&gt;{profile.location}&lt;/Badge&gt;
              &lt;Badge variant="outline" className="border-yellow-600 text-yellow-600"&gt;{profile.availability}&lt;/Badge&gt;
            &lt;/div&gt;
          &lt;/CardContent&gt;
        &lt;/Card&gt;
      &lt;/div&gt;
    &lt;/Section&gt;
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
    &lt;Section id="projects"&gt;
      &lt;div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        &lt;div className="flex items-center justify-between mb-6"&gt;
          &lt;h2 className="text-2xl font-bold"&gt;Proyek Pilihan&lt;/h2&gt;
          &lt;Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() =&gt; setOpenForm((v) =&gt; !v)}&gt;
            &lt;Code2 className="h-4 w-4 mr-2" /&gt; Tambah Proyek
          &lt;/Button&gt;
        &lt;/div&gt;
        {openForm &amp;&amp; (
          &lt;Card className="mb-6"&gt;
            &lt;CardContent className="p-4 grid md:grid-cols-3 gap-3"&gt;
              &lt;Input placeholder="Judul" value={form.title} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, title: e.target.value }))} /&gt;
              &lt;Input placeholder="Tag (pisah koma)" value={form.tags} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, tags: e.target.value }))} /&gt;
              &lt;div className="flex gap-2"&gt;
                &lt;Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={submit}&gt;Simpan&lt;/Button&gt;
                &lt;Button variant="outline" onClick={() =&gt; setOpenForm(false)}&gt;Batal&lt;/Button&gt;
              &lt;/div&gt;
              &lt;div className="md:col-span-3"&gt;
                &lt;Textarea rows={3} placeholder="Deskripsi" value={form.description} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, description: e.target.value }))} /&gt;
              &lt;/div&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;
        )}
        &lt;div className="grid md:grid-cols-3 gap-6"&gt;
          {items.map((p) =&gt; (
            &lt;Card key={p.id} className="group hover:shadow-lg transition-shadow"&gt;
              &lt;CardHeader&gt;
                &lt;CardTitle className="flex items-center justify-between"&gt;
                  {p.title}
                &lt;/CardTitle&gt;
              &lt;/CardHeader&gt;
              &lt;CardContent&gt;
                &lt;p className="text-sm text-foreground/80"&gt;{p.description}&lt;/p&gt;
                &lt;div className="mt-4 flex flex-wrap gap-2"&gt;
                  {p.tags.map((t) =&gt; (
                    &lt;Badge key={t} variant="secondary" className="bg-neutral-800 text-yellow-400 border border-neutral-700"&gt;
                      {t}
                    &lt;/Badge&gt;
                  ))}
                &lt;/div&gt;
              &lt;/CardContent&gt;
            &lt;/Card&gt;
          ))}
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/Section&gt;
  );
}

function Skills({ items }) {
  const { ref, visible } = useReveal();
  return (
    &lt;Section id="skills"&gt;
      &lt;div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        &lt;h2 className="text-2xl font-bold mb-6"&gt;Keahlian&lt;/h2&gt;
        &lt;div className="grid md:grid-cols-2 gap-6"&gt;
          {items.map((s) =&gt; (
            &lt;Card key={s.name}&gt;
              &lt;CardContent className="p-4"&gt;
                &lt;div className="flex items-center justify-between mb-2"&gt;
                  &lt;span className="font-medium"&gt;{s.name}&lt;/span&gt;
                  &lt;span className="text-sm text-yellow-500"&gt;{s.level}%&lt;/span&gt;
                &lt;/div&gt;
                &lt;Progress value={s.level} className="h-2 bg-neutral-900" /&gt;
              &lt;/CardContent&gt;
            &lt;/Card&gt;
          ))}
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/Section&gt;
  );
}

function Experience({ items }) {
  const { ref, visible } = useReveal();
  return (
    &lt;Section id="experience"&gt;
      &lt;div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        &lt;h2 className="text-2xl font-bold mb-6"&gt;Pengalaman&lt;/h2&gt;
        &lt;div className="relative pl-6"&gt;
          &lt;div className="absolute left-2 top-0 bottom-0 w-0.5 bg-neutral-800" /&gt;
          {items.map((e) =&gt; (
            &lt;div key={e.id} className="relative mb-8"&gt;
              &lt;div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-yellow-500" /&gt;
              &lt;Card&gt;
                &lt;CardContent className="p-4"&gt;
                  &lt;div className="flex items-center justify-between"&gt;
                    &lt;div className="font-semibold"&gt;{e.role} — {e.company}&lt;/div&gt;
                    &lt;span className="text-sm text-foreground/60"&gt;{e.period}&lt;/span&gt;
                  &lt;/div&gt;
                  &lt;ul className="mt-2 list-disc pl-5 text-sm text-foreground/80 space-y-1"&gt;
                    {e.bullets.map((b, i) =&gt; (
                      &lt;li key={i}&gt;{b}&lt;/li&gt;
                    ))}
                  &lt;/ul&gt;
                &lt;/CardContent&gt;
              &lt;/Card&gt;
            &lt;/div&gt;
          ))}
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/Section&gt;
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
    &lt;Section id="contact"&gt;
      &lt;div ref={ref} className={`mx-auto max-w-6xl px-4 py-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}&gt;
        &lt;h2 className="text-2xl font-bold mb-6"&gt;Kontak&lt;/h2&gt;
        &lt;div className="grid md:grid-cols-2 gap-6"&gt;
          &lt;Card&gt;
            &lt;CardContent className="p-4 space-y-3"&gt;
              &lt;Input placeholder="Nama" value={form.name} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, name: e.target.value }))} /&gt;
              &lt;Input type="email" placeholder="Email" value={form.email} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, email: e.target.value }))} /&gt;
              &lt;Textarea rows={4} placeholder="Pesan" value={form.message} onChange={(e) =&gt; setForm((f) =&gt; ({ ...f, message: e.target.value }))} /&gt;
              &lt;Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={submit}&gt;Kirim&lt;/Button&gt;
              {sent &amp;&amp; (
                &lt;Alert&gt;
                  &lt;AlertTitle&gt;Terkirim!&lt;/AlertTitle&gt;
                  &lt;AlertDescription&gt;Pesanmu tersimpan secara lokal (mock).&lt;/AlertDescription&gt;
                &lt;/Alert&gt;
              )}
            &lt;/CardContent&gt;
          &lt;/Card&gt;
          &lt;Card&gt;
            &lt;CardContent className="p-4 space-y-2 text-sm text-foreground/80"&gt;
              &lt;p&gt;Saya terbuka untuk kolaborasi, freelance, atau full-time.&lt;/p&gt;
              &lt;div className="flex gap-3 pt-2"&gt;
                &lt;a href="#" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500"&gt;
                  &lt;Github className="h-4 w-4" /&gt; GitHub
                &lt;/a&gt;
                &lt;a href="#" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500"&gt;
                  &lt;Linkedin className="h-4 w-4" /&gt; LinkedIn
                &lt;/a&gt;
                &lt;a href="mailto:kang.clone@example.com" className="inline-flex items-center gap-2 text-foreground/70 hover:text-yellow-500"&gt;
                  &lt;Mail className="h-4 w-4" /&gt; Email
                &lt;/a&gt;
              &lt;/div&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/Section&gt;
  );
}

function Footer() {
  return (
    &lt;footer className="border-t border-border mt-12"&gt;
      &lt;div className="mx-auto max-w-6xl px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-4"&gt;
        &lt;span className="text-foreground/60"&gt;© {new Date().getFullYear()} Kang Clone. All rights reserved.&lt;/span&gt;
        &lt;div className="flex items-center gap-4"&gt;
          &lt;a href="#" className="text-foreground/70 hover:text-yellow-500"&gt;&lt;Github className="h-4 w-4" /&gt;&lt;/a&gt;
          &lt;a href="#" className="text-foreground/70 hover:text-yellow-500"&gt;&lt;Linkedin className="h-4 w-4" /&gt;&lt;/a&gt;
          &lt;a href="mailto:kang.clone@example.com" className="text-foreground/70 hover:text-yellow-500"&gt;&lt;Mail className="h-4 w-4" /&gt;&lt;/a&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/footer&gt;
  );
}

export default function Portfolio() {
  const [data, setData] = useLocalStorage("kc_data", initialData);
  const [photo, setPhoto] = useLocalStorage("kc_profile_photo", "");

  const addProject = (p) =&gt; {
    setData((d) =&gt; ({ ...d, projects: [p, ...d.projects] }));
  };

  return (
    &lt;div className="min-h-screen bg-background text-foreground"&gt;
      &lt;Nav /&gt;
      &lt;main&gt;
        &lt;Hero profilePhoto={photo} setProfilePhoto={setPhoto} profile={data.profile} /&gt;
        &lt;About profile={data.profile} /&gt;
        &lt;Projects items={data.projects} onAdd={addProject} /&gt;
        &lt;Skills items={data.skills} /&gt;
        &lt;Experience items={data.experience} /&gt;
        &lt;Contact /&gt;
      &lt;/main&gt;
      &lt;Footer /&gt;
    &lt;/div&gt;
  );
}