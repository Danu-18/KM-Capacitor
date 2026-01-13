import { getApiUrl } from "../src/utils/capacitor";

// Use environment variable with fallback for development
export const SERVER_URL = `${getApiUrl()}/api/v1`;
