const request = require("supertest");
const app = require("../index");

describe("GET /", () => {
  it("debe responder con estado 200 y el mensaje Hola Mundo", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ mensaje: "Hola Mundo desde DevOps CI/CD" });
  });
});