import { PatientData } from "../domain/types";

const store: PatientData[] = [];

export const save = (data: PatientData): void => {
  store.push(data);
};
