import { processMessage } from "../../src/application/services/processMessage";

describe("processMessage", () => {
  it("should parse valid message", () => {
    const message = `
PRS|1|9876543210^^^Location^ID||Smith^John^A|||M|19800101|
DET|1|I|^^MainDepartment^101^Room 1|Common Cold
`;

    const result = processMessage(message);

    expect(result).toEqual({
      fullName: {
        firstName: "John",
        lastName: "Smith",
        middleName: "A",
      },
      dateOfBirth: "1980-01-01",
      primaryCondition: "Common Cold",
    });
  });

  it("should parse valid message without middle name", () => {
    const message = `
PRS|1|9876543210^^^Location^ID||Smith^John|||M|19800101|
DET|1|I|^^MainDepartment^101^Room 1|Common Cold
`;

    const result = processMessage(message);

    expect(result.fullName).toEqual({ firstName: "John", lastName: "Smith" });
    expect(result.fullName.middleName).toBeUndefined();
  });

  it("should throw if missing PRS", () => {
    expect(() => processMessage("")).toThrow("PRS segment missing");
  });

  it("should throw if missing DET", () => {
    const message = `
PRS|1|9876543210^^^Location^ID||Smith^John^A|||M|19800101|
`;
    expect(() => processMessage(message)).toThrow("DET segment missing");
  });

  it("should throw if missing patient name", () => {
    const message = `
PRS|1||||||||19800101|
DET|1|I|||Cold
`;
    expect(() => processMessage(message)).toThrow("Missing patient name");
  });

  it("should throw if missing condition", () => {
    const message = `
PRS|1|9876543210^^^Location^ID||Smith^John|||M|19800101|
DET|1|I|||
`;
    expect(() => processMessage(message)).toThrow("Missing condition");
  });

  it("should validate DOB format", () => {
    const message = `
PRS|1|||Smith^John|||M|invalid|
DET|1|I|||Cold
`;

    expect(() => processMessage(message)).toThrow("Invalid DOB format");
  });

  it("should ignore additional segments and parse correctly", () => {
    const message = `MSG|^~\&|SenderSystem|Location|ReceiverSystem|Location|20230502112233||DATA^TYPE|123456|P|2.5
EVT|TYPE|20230502112233
PRS|1|9876543210^^^Location^ID||Smith^John^A|||M|19800101|
DET|1|I|^^MainDepartment^101^Room 1|Common Cold
`;

    const result = processMessage(message);

    expect(result).toEqual({
      fullName: { firstName: "John", lastName: "Smith", middleName: "A" },
      dateOfBirth: "1980-01-01",
      primaryCondition: "Common Cold",
    });
  });
});