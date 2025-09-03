import React, { useEffect, useRef, useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { api } from "../lib/api";
import { MessageCircle, Sparkles } from "lucide-react";

export default function AIWidget() {
  const [open, setOpen] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).slice(2));
  const [items, setItems] = useState([{ role: "assistant", text: "Hai! Aku AI asisten Kang Clone. Tanyakan apa saja tentang profil atau proyek." }]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const send = async () => {
    const text = msg.trim();
    if (!text) return;
    setItems((arr) => [...arr, { role: "user", text }]);
    setMsg("");
    setLoading(true);
    try {
      const res = await api.aiChat({ sessionId, message: text });
      setItems((arr) => [...arr, { role: "assistant", text: res.reply }]);
    } catch (e) {
      setItems((arr) => [...arr, { role: "assistant", text: "Maaf, AI belum aktif. (Mock)" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button className="bg-yellow-500 text-black hover:bg-yellow-400 shadow-lg">
            <MessageCircle className="h-4 w-4 mr-2" /> Tanya Kang Clone (AI)
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[420px] sm:w-[420px]">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-yellow-500" /> AI Assistant</SheetTitle>
          </SheetHeader>
          <div className="h-[70vh] flex flex-col gap-3 py-4">
            <div className="flex-1 space-y-2 overflow-y-auto pr-2">
              {items.map((m, i) => (
                <Card key={i} className={m.role === "user" ? "ml-12" : "mr-12 bg-neutral-900"}>
                  <CardContent className="p-3 text-sm">
                    <span className="block text-foreground/90">{m.text}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex gap-2">
              <Input ref={inputRef} placeholder="Tulis pesan..." value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} />
              <Button className="bg-yellow-500 text-black hover:bg-yellow-400" disabled={loading} onClick={send}>Kirim</Button>
            </div>
            <p className="text-xs text-foreground/50">Catatan: Saat ini respons AI masih mock hingga API key dihubungkan.</p>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}