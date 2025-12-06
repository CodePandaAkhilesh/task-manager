import "./../styles/globals.css";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "FlowTasks",
  description: "Task dashboard with auth (demo assignment)"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          {children}
          <Toaster
            toastOptions={{
              style: {
                background: "#020617",
                color: "#e5e7eb",
                border: "1px solid rgba(148,163,184,0.4)"
              }
            }}
          />
        </div>
      </body>
    </html>
  );
}
