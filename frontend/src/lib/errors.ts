import axios from "axios";

export function errorMessage(error: unknown) {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error && error.message
      ? error.message
      : "The request could not be completed. Please try again.";
  }

  const response = error.response;
  const data = response?.data as
    | { message?: unknown; error?: { description?: unknown; message?: unknown } }
    | string
    | undefined;
  const serverMessage =
    typeof data === "string"
      ? data.length < 300 && !data.trimStart().startsWith("<")
        ? data
        : undefined
      : typeof data?.message === "string"
        ? data.message
        : typeof data?.error?.description === "string"
          ? data.error.description
          : typeof data?.error?.message === "string"
            ? data.error.message
            : undefined;

  if (serverMessage) return serverMessage;
  if (error.code === "ERR_NETWORK")
    return "Could not reach the service. Check your connection and try again.";
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT")
    return "The service took too long to respond. Please try again.";
  if (response?.status === 429)
    return "Too many requests. Wait a moment, then try again.";
  if (response && response.status >= 500)
    return "The service is temporarily unavailable. Please try again shortly.";
  if (response)
    return "The request could not be completed (HTTP " + response.status + ").";
  return "Could not reach the service. Check your connection and try again.";
}
