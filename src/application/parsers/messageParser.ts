export const parseMessage = (message: string): Record<string, string[]> => {
  const segments = message.split("\n");

  const map: Record<string, string[]> = {};

  for (const segment of segments) {
    if (!segment.trim()) continue;

    const parts = segment.split("|");
    const key = parts[0];

    map[key] = parts;
  }

  return map;
};