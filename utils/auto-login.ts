import {
  DEFAULT_ACCESS_TOKEN,
  DEFAULT_REFRESH_TOKEN,
} from "@/constants/constants";
import { getAccessToken, saveTokens } from "./tokens-async-storage";

export const initLoginIfNeeded = async () => {
  const access = await getAccessToken();
  if (!access) {
    console.log("No token found, using default Swagger token...");
    await saveTokens(DEFAULT_ACCESS_TOKEN, DEFAULT_REFRESH_TOKEN);
    return true;
  }
  return false;
};
