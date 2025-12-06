"use client";

import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="main">
      <div className="card">
        <div className="card-header">
          <span className="glow-pill">● Just email + password</span>
          <h1 className="card-title">Create your workspace</h1>
          <p className="card-subtitle">
            A minimal full-stack task app to showcase authentication,
            pagination, filters and CRUD.
          </p>
        </div>

        <div className="auth-grid">
          <div className="auth-hero">
            <p className="auth-hero-title">
              Designed for your full-stack assignment.
            </p>
            <p className="auth-hero-text">
              The backend is powered by Node + TypeScript + Prisma, while this
              UI runs on Next.js App Router.
            </p>
          </div>
          <div>
            <AuthForm mode="register" />
            <div style={{ marginTop: "0.75rem" }}>
              <span className="form-footer-text">
                Already have an account?{" "}
                <Link href="/login" style={{ color: "#a5b4fc" }}>
                  Sign in
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
