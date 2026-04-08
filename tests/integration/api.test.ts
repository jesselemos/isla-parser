import request from "supertest";
import app from "../../src/presentation/api/app";

describe("POST /process (integration)", () => {
  it("should return parsed patient data", async () => {
    const message = `
PRS|1|9876543210^^^Location^ID||Smith^John^A|||M|19800101|
DET|1|I|^^MainDepartment^101^Room 1|Common Cold
`;

    const response = await request(app)
      .post("/process")
      .send({ message });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      fullName: {
        firstName: "John",
        lastName: "Smith",
        middleName: "A",
      },
      dateOfBirth: "1980-01-01",
      primaryCondition: "Common Cold",
    });
  });

  it("should return error for invalid input", async () => {
    const response = await request(app)
      .post("/process")
      .send({ message: "" });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("error");
  });

  it("should return error when message key is missing", async () => {
    const response = await request(app)
      .post("/process")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("error");
  });
});