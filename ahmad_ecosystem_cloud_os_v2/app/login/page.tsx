"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login"|"signup">("login");
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Memproses...");
    const supabase = createClient();
    const res = mode === "login"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    if (res.error) setMessage(res.error.message);
    else window.location.href = "/admin";
  }
  return (
    <main className="hero">
      <div className="card" style={{ maxWidth: 460 }}>
        <h1 style={{ fontSize: 38 }}>{mode === "login" ? "Masuk Admin" : "Daftar Admin"}</h1>
        <form className="form" onSubmit={submit}>
          <input className="input" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button className="btn primary" type="submit">{mode === "login" ? "Login" : "Daftar"}</button>
        </form>
        <p className="muted">{message}</p>
        <button className="btn ghost" onClick={() => setMode(mode === "login" ? "signup" : "login")}>Ganti ke {mode === "login" ? "daftar" : "login"}</button>
      </div>
    </main>
  );
}
