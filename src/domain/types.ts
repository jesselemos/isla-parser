export interface PatientName {
  firstName: string;
  lastName: string;
  middleName?: string;
}

export interface PatientData {
  fullName: PatientName;
  dateOfBirth: string;
  primaryCondition: string;
}