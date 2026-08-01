export const MFE_SHELL_URL = process.env.NEXT_PUBLIC_MFE_SHELL_URL ?? "http://localhost:3001";
export const MFE_STATE_URL = process.env.NEXT_PUBLIC_MFE_STATE_URL ?? "http://localhost:3002";

export const MFE_SHELL_ENTRY = `${MFE_SHELL_URL}/assets/remoteEntry.js`;
export const MFE_STATE_ENTRY = `${MFE_STATE_URL}/assets/remoteEntry.js`;
