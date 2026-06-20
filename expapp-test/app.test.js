const request = require("supertest");
const app = require("./index");

describe("GET /", () => {
  it("should return Hello World", async () => {
    const res = await request(app).get("/");
    expect(res.text).toBe("Hello World");
  });
});

describe("GET /todo", () => {
  it("should return all todos", async () => {
    const res = await request(app).get("/todo");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
  });
});

describe("GET /todo/:id", () => {
  it("should return a single todo", async () => {
    const res = await request(app).get("/todo/1");
    expect(res.body.id).toBe(1);
  });
  it("should return 404 for invalid id", async () => {
    const res = await request(app).get("/todo/999");
    expect(res.statusCode).toBe(404);
  });
});