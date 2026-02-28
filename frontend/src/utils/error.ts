import { Alert } from "react-native";
import { AxiosError } from "axios";

interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    // Check for FastAPI Pydantic validation errors
    if (
      error.response?.data &&
      typeof error.response.data === "object" &&
      "detail" in error.response.data
    ) {
      const detail = error.response.data.detail;
      if (
        Array.isArray(detail) &&
        detail.every(
          (item) => typeof item === "object" && "loc" in item && "msg" in item,
        )
      ) {
        const validationErrors = detail as ValidationError[];
        // Combine validation error messages into a single string
        return validationErrors
          .map((err) => {
            const field = err.loc[err.loc.length - 1]; // Get the last part of the location (field name)
            return `${field}: ${err.msg}`;
          })
          .join("; ");
      }
      // If 'detail' is a string or other object, return it directly
      return String(detail);
    }
    // Fallback for other Axios errors
    return error.message || "An unknown network error occurred.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
};

export const showErrorAlert = (error: unknown, title: string = "Error") => {
  const message = getErrorMessage(error);
  Alert.alert(title, message);
};
