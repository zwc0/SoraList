
export const clone: <T>(json: T) => T = (json) => JSON.parse(JSON.stringify(json));
