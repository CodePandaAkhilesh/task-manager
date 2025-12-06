import { Router, Request, Response } from "express";
import { prisma } from "../prisma";
import { authMiddleware } from "../middleware/authMiddleware";
import { z } from "zod";

const router = Router();

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(["PENDING", "IN_PROGRESS", "DONE"]).optional()
});

// GET /tasks? page=&limit=&status=&search=
router.get("/", authMiddleware, async (req: Request, res: Response) => {
  const userId = req.userId!;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const status = req.query.status as string | undefined;
  const search = (req.query.search as string | undefined) || "";

  const where: any = {
    userId
  };

  if (status) {
    where.status = status;
  }

  if (search) {
    where.title = { contains: search, mode: "insensitive" };
  }

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" }
    }),
    prisma.task.count({ where })
  ]);

  res.json({
    data: tasks,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit)
  });
});

// POST /tasks
router.post("/", authMiddleware, async (req: Request, res: Response) => {
  const userId = req.userId!;
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }

  const { title, description, status } = parsed.data;

  const task = await prisma.task.create({
    data: { title, description, status: status || "PENDING", userId }
  });

  res.status(201).json(task);
});

// GET /tasks/:id
router.get("/:id", authMiddleware, async (req: Request, res: Response) => {
  const userId = req.userId!;
  const id = Number(req.params.id);

  const task = await prisma.task.findFirst({ where: { id, userId } });
  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json(task);
});

// PATCH /tasks/:id
router.patch("/:id", authMiddleware, async (req: Request, res: Response) => {
  const userId = req.userId!;
  const id = Number(req.params.id);
  const parsed = taskSchema.partial().safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }

  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) return res.status(404).json({ message: "Task not found" });

  const task = await prisma.task.update({
    where: { id },
    data: parsed.data
  });

  res.json(task);
});

// DELETE /tasks/:id
router.delete("/:id", authMiddleware, async (req: Request, res: Response) => {
  const userId = req.userId!;
  const id = Number(req.params.id);

  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) return res.status(404).json({ message: "Task not found" });

  await prisma.task.delete({ where: { id } });

  res.status(204).send();
});

// PATCH /tasks/:id/toggle
router.patch(
  "/:id/toggle",
  authMiddleware,
  async (req: Request, res: Response) => {
    const userId = req.userId!;
    const id = Number(req.params.id);

    const existing = await prisma.task.findFirst({ where: { id, userId } });
    if (!existing) return res.status(404).json({ message: "Task not found" });

    const newStatus = existing.status === "DONE" ? "PENDING" : "DONE";

    const updated = await prisma.task.update({
      where: { id },
      data: { status: newStatus }
    });

    res.json(updated);
  }
);

export default router;
