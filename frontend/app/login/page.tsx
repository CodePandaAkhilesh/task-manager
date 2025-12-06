"use client";

import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="main">
      <div className="card">
        <div className="card-header">
          <span className="glow-pill">
            ● Secure · Token-based · SQL-backed
          </span>
          <h1 className="card-title">Welcome back</h1>
          <p className="card-subtitle">
            Sign in to access your personal task dashboard.
          </p>
        </div>

        <div className="auth-grid">
          <div className="auth-hero">
            <p className="auth-hero-title">
              Ship projects without losing your tasks.
            </p>
            <p className="auth-hero-text">
              Filter, search and focus only on today’s work. Your tasks are tied
              to your account, so you can log in from anywhere.
            </p>
          </div>
          <div>
            <AuthForm mode="login" />
            <div style={{ marginTop: "0.75rem" }}>
              <span className="form-footer-text">
                New here?{" "}
                <Link href="/register" style={{ color: "#a5b4fc" }}>
                  Create an account
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
