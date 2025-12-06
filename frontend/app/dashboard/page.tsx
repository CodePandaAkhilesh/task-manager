"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import TaskFilters from "@/components/TaskFilters";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { PaginatedTasks, Task, TaskStatus } from "@/lib/types";
import { apiFetch } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TaskStatus | "ALL">("ALL");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Task | null>(null);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, status]);

  async function fetchTasks() {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.set("page", String(page));
      params.set("limit", "6");
      if (search.trim()) params.set("search", search.trim());
      if (status !== "ALL") params.set("status", status);

      const res = await apiFetch(`/tasks?${params.toString()}`, {}, true);

      if (!res.ok) {
        if (res.status === 401) router.replace("/login");
        const data = await res.json().catch(() => ({}));
        toast.error(data.message || "Failed to load tasks");
        return;
      }

      const data: PaginatedTasks = await res.json();
      setTasks(data.data);
      setTotalPages(data.totalPages);
    } catch (err: any) {
      toast.error(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateOrUpdate(payload: {
    title: string;
    description?: string;
    status: TaskStatus;
  }) {
    try {
      const path = editing ? `/tasks/${editing.id}` : "/tasks";
      const method = editing ? "PATCH" : "POST";

      const res = await apiFetch(
        path,
        {
          method,
          body: JSON.stringify(payload)
        },
        true
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.message || "Operation failed");
        return;
      }
      toast.success(editing ? "Task updated" : "Task created");
      setEditing(null);
      setPage(1);
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || "Network error");
    }
  }

  async function handleToggle(task: Task) {
    try {
      const res = await apiFetch(
        `/tasks/${task.id}/toggle`,
        { method: "PATCH" },
        true
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.message || "Could not toggle");
        return;
      }
      toast.success("Status updated");
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || "Network error");
    }
  }

  async function handleDelete(task: Task) {
    if (!confirm("Delete this task?")) return;

    try {
      const res = await apiFetch(
        `/tasks/${task.id}`,
        { method: "DELETE" },
        true
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.message || "Delete failed");
        return;
      }
      toast.success("Task deleted");
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || "Network error");
    }
  }

  const isMobile =
    typeof window !== "undefined" && window.innerWidth < 900;

  return (
    <>
      <Navbar />
      <main className="main">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Task dashboard</h2>
            <p className="card-subtitle">
              Filter, search and manage your tasks. Pagination is enabled with{" "}
              <code>page</code> and <code>limit</code>.
            </p>
          </div>

          <div className="dashboard-grid">
            <section className="dashboard-section">
              <div className="dashboard-section-header">
                <p className="dashboard-section-title">
                  Your tasks
                </p>
                <span style={{ fontSize: ".75rem", color: "var(--muted)" }}>
                  {loading ? "Loading..." : `${tasks.length} shown`}
                </span>
              </div>

              <TaskFilters
                search={search}
                setSearch={v => {
                  setPage(1);
                  setSearch(v);
                }}
                status={status}
                setStatus={s => {
                  setPage(1);
                  setStatus(s);
                }}
              />
              <div style={{ marginTop: "0.75rem" }}>
                <TaskList
                  tasks={tasks}
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  onToggle={handleToggle}
                  onEdit={t => setEditing(t)}
                  onDelete={handleDelete}
                />
              </div>
            </section>

            <section className="dashboard-section">
              <div className="dashboard-section-header">
                <p className="dashboard-section-title">
                  {editing ? "Edit task" : "New task"}
                </p>
                {editing && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setEditing(null)}
                  >
                    Clear
                  </button>
                )}
              </div>
              <TaskForm initial={editing} onSubmit={handleCreateOrUpdate} />
              {isMobile && (
                <p
                  style={{
                    marginTop: ".7rem",
                    fontSize: ".8rem",
                    color: "var(--muted)"
                  }}
                >
                  Tip: On small screens the layout stacks vertically for better
                  reachability.
                </p>
              )}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
