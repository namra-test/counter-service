const request = require("supertest");
const app = require("../src/app");

describe("Counter Service", () => {

  test("GET /", async () => {

    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);

    expect(response.body.message)
      .toBe("Hello Counter Service");
  });

  test("GET /health", async () => {

    const response =
      await request(app).get("/health");

    expect(response.statusCode).toBe(200);

    expect(response.body.status)
      .toBe("UP");
  });

});