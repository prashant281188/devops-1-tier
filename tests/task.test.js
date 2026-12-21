
const request = require("supertest");
const app = require("../src/app");
const store = require("../src/data/tasks");

describe("Task API", () => {
  beforeEach(() => {
    store.setTasks([
      {
        id: 1,
        title: "Learn Docker",
        description: "Docker basics",
        completed: false,
        createdAt: new Date().toISOString()
      }
    ]);
  });

  test("GET /health returns healthy", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("healthy");
  });

  test("GET /api/tasks returns all tasks", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.statusCode).toBe(200);
    expect(response.body.data).toHaveLength(1);
  });

  test("POST /api/tasks creates a task", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "Learn Kubernetes" });

    expect(response.statusCode).toBe(201);
    expect(response.body.data.title).toBe("Learn Kubernetes");
  });

  test("POST rejects an empty title", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: " " });

    expect(response.statusCode).toBe(400);
  });

  test("GET returns 404 for missing task", async () => {
    const response = await request(app).get("/api/tasks/999");

    expect(response.statusCode).toBe(404);
  });

  test("DELETE removes a task", async () => {
    const response = await request(app).delete("/api/tasks/1");

    expect(response.statusCode).toBe(200);
  });
});

