"use client";

import { FormEvent, useEffect, useState } from "react";
import { Task, TaskStatus } from "@/lib/types";

interface TaskFormProps {
  initial?: Task | null;
  onSubmit: (payload: {
    title: string;
    description?: string;
    status: TaskStatus;
  }) => Promise<void>;
}

export default function TaskForm({ initial, onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("PENDING");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description || "");
      setStatus(initial.status);
    } else {
      setTitle("");
      setDescription("");
      setStatus("PENDING");
    }
  }, [initial]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ title, description, status });
    setLoading(false);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Finish the assignment UI..."
          required
        />
      </div>
      <div>
        <label className="form-label">Description</label>
        <textarea
          className="form-input"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Optional notes, links, etc."
          rows={3}
        />
      </div>
      <div>
        <label className="form-label">Status</label>
        <select
          className="form-input"
          value={status}
          onChange={e => setStatus(e.target.value as TaskStatus)}
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>
      <button
        className="btn btn-primary"
        type="submit"
        style={{ marginTop: "0.5rem" }}
        disabled={loading}
      >
        {loading
          ? "Saving..."
          : initial
          ? "Update task"
          : "Add task"}
      </button>
    </form>
  );
}
