import { PatientData, PatientName } from "../../domain/types";

export const extractPatientData = (
  segments: Record<string, string[]>
): PatientData => {
  const prs = segments["PRS"];
  const det = segments["DET"];

  if (!prs) throw new Error("PRS segment missing");
  if (!det) throw new Error("DET segment missing");

  const nameField = prs[4];
  const dobField = prs[8];
  const condition = det[4];

  if (!nameField) throw new Error("Missing patient name");
  if (!dobField) throw new Error("Missing DOB");
  const formattedDob = formatDate(dobField);
  if (!condition) throw new Error("Missing condition");

  const [lastName, firstName, middleName] = nameField.split("^");

  const fullName: PatientName = { firstName, lastName };
  if (middleName) fullName.middleName = middleName;

  return {
    fullName,
    dateOfBirth: formattedDob,
    primaryCondition: condition,
  };
};

const formatDate = (dob: string): string => {
  if (!/^\d{8}$/.test(dob)) {
    throw new Error("Invalid DOB format");
  }

  return `${dob.slice(0, 4)}-${dob.slice(4, 6)}-${dob.slice(6, 8)}`;
};