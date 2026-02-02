import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask,
  getTaskStats
} from "../controllers/tasks.controllers.js";

import { auth } from "../middlewares/auth.middleware.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import { createTaskSchema } from "../schemas/task.schema.js";

const router = Router();

/**
 * TASKS CRUD
 */
router.get("/tasks", auth, getTasks);

router.post(
  "/tasks",
  auth,
  validateSchema(createTaskSchema),
  createTask
);

router.get("/tasks/:id", auth, getTask);

router.put("/tasks/:id", auth, updateTask);

router.delete("/tasks/:id", auth, deleteTask);

/**
 *  MONGODB AGGREGATION 
 */
router.get("/tasks-stats", auth, getTaskStats);

export default router;
