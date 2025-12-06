"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { setAuthTokens, setUserEmail } from "@/lib/auth";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiFetch(
        `/auth/${mode === "login" ? "login" : "register"}`,
        {
          method: "POST",
          body: JSON.stringify({ email, password })
        },
        false
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Something went wrong");
        return;
      }

      setAuthTokens(data.accessToken, data.refreshToken);
      setUserEmail(data.user.email);
      toast.success(
        mode === "login" ? "Logged in successfully" : "Account created"
      );
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <label className="form-label">Email</label>
        <input
          className="form-input"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>

      <div>
        <label className="form-label">Password</label>
        <input
          className="form-input"
          type="password"
          minLength={6}
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="At least 6 characters"
          required
        />
      </div>

      <button
        className="btn btn-primary"
        type="submit"
        disabled={loading}
        style={{ marginTop: "0.5rem" }}
      >
        {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Sign up"}
      </button>
    </form>
  );
}
