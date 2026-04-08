import { parseMessage } from "../parsers/messageParser";
import { extractPatientData } from "./extractPatientData";

export const processMessage = (message: string) => {
  const parsed = parseMessage(message);
  return extractPatientData(parsed);
};