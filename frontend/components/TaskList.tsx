"use client";

import { Task } from "@/lib/types";

interface TaskListProps {
  tasks: Task[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({
  tasks,
  page,
  totalPages,
  onPageChange,
  onToggle,
  onEdit,
  onDelete
}: TaskListProps) {
  return (
    <div>
      <div className="task-list">
        {tasks.length === 0 && (
          <div style={{ fontSize: ".85rem", color: "var(--muted)" }}>
            No tasks found. Try creating one or change filters.
          </div>
        )}
        {tasks.map(task => (
          <article key={task.id} className="task-card">
            <div className="task-header">
              <div>
                <h3 className="task-title">{task.title}</h3>
                {task.description && (
                  <p
                    style={{
                      fontSize: ".8rem",
                      color: "var(--muted)",
                      marginTop: ".2rem"
                    }}
                  >
                    {task.description}
                  </p>
                )}
              </div>
              <button
                className="btn btn-sm btn-outline"
                onClick={() => onToggle(task)}
              >
                {task.status === "DONE" ? "Mark pending" : "Mark done"}
              </button>
            </div>

            <div className="task-meta">
              <span
                className={`badge-status ${
                  task.status === "DONE"
                    ? "badge-done"
                    : task.status === "PENDING"
                    ? "badge-pending"
                    : ""
                }`}
              >
                {task.status.replace("_", " ")}
              </span>
              <span>
                Created:{" "}
                {new Date(task.createdAt).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric"
                })}
              </span>
            </div>

            <div className="task-actions">
              <button
                className="btn btn-sm btn-ghost"
                type="button"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                type="button"
                onClick={() => onDelete(task)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-outline btn-sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            className="btn btn-outline btn-sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
