import Fastify, { type FastifyInstance } from "fastify";
import { createTaskStore, type NewTask, type TaskStore } from "./tasks.js";

export interface AppOptions {
  store?: TaskStore;
  logger?: boolean;
}

const taskSchema = {
  type: "object",
  required: ["id", "title", "priority", "done", "createdAt"],
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    priority: { type: "string", enum: ["low", "medium", "high"] },
    done: { type: "boolean" },
    createdAt: { type: "string" },
  },
} as const;

const errorSchema = {
  type: "object",
  required: ["error"],
  properties: { error: { type: "string" } },
} as const;

/** Builds the app without listening, so tests can drive it with app.inject(). */
export function buildApp(options: AppOptions = {}): FastifyInstance {
  const app = Fastify({ logger: options.logger ?? false });
  const store = options.store ?? createTaskStore();

  app.get("/health", async () => ({ status: "ok" }));

  app.get(
    "/tasks",
    { schema: { response: { 200: { type: "array", items: taskSchema } } } },
    async () => await store.list(),
  );

  app.post<{ Body: NewTask }>(
    "/tasks",
    {
      schema: {
        body: {
          type: "object",
          required: ["title"],
          additionalProperties: false,
          properties: {
            title: { type: "string", minLength: 1, maxLength: 120, pattern: "\\S" },
            priority: { type: "string", enum: ["low", "medium", "high"] },
          },
        },
        response: { 201: taskSchema },
      },
    },
    async (request, reply) => reply.code(201).send(await store.add(request.body)),
  );

  app.patch<{ Params: { id: string } }>(
    "/tasks/:id/toggle",
    { schema: { response: { 200: taskSchema, 404: errorSchema } } },
    async (request, reply) => {
      const task = await store.toggle(request.params.id);
      if (!task) return reply.code(404).send({ error: "Task not found" });
      return task;
    },
  );

  return app;
}
