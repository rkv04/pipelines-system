
export const parseKeyValue = (str: string) => {
  if (str.length > 0) {
    return Object.fromEntries(
      str.split('\n')
        .map(line => line.split(':').map(s => s.trim()))
        .filter(([k]) => k)
    );
  }
  return undefined;
};

export const stringifyKeyValue = (record?: Record<string, string>) =>
  Object.entries(record ?? {}).map(([k, v]) => `${k}: ${v}`).join('\n');

export const keyValueToArray = (record?: Record<string, string>) =>
  Object.entries(record ?? {}).map(([key, value]) => ({ key, value }));

export const arrayToKeyValue = (pairs: { key: string; value: string }[]) =>
  Object.fromEntries(pairs.map(({ key, value }) => [key, value]));