import axios from "axios";
import { toast } from "react-toastify";

type ApiErrorShape = {
  errors?: unknown;
};

export const handleError = (error: unknown) => {
  // Non-axios error fallback
  if (!axios.isAxiosError(error)) {
    console.error("Non-Axios error:", error);
    toast.warning("An unexpected error occurred");
    return;
  }

  const status = error.response?.status;
  const data = error.response?.data as ApiErrorShape | string | undefined;

  // Handle unauthorized FIRST
  if (status === 401) {
    toast.warning("Please login");
    // For SPA routing you normally use navigate(), but here is a safe fallback:
    window.location.assign("/login");
    return;
  }

  // ASP.NET Identity style: errors: [{ description: "..." }]
  if (data && typeof data === "object" && "errors" in data) {
    const errors = (data as ApiErrorShape).errors;

    if (Array.isArray(errors)) {
      for (const val of errors) {
        const msg =
          typeof val === "object" && val !== null && "description" in val
            ? String((val as any).description)
            : String(val);

        toast.warning(msg);
      }
      return;
    }

    // ModelState style: errors: { field: ["msg"] }
    if (errors && typeof errors === "object") {
      for (const key of Object.keys(errors as Record<string, unknown>)) {
        const fieldErrors = (errors as Record<string, unknown>)[key];

        if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
          toast.warning(String(fieldErrors[0]));
        } else {
          toast.warning(String(fieldErrors));
        }
      }
      return;
    }
  }

  // Plain string or other shapes
  if (typeof data === "string" && data.trim().length > 0) {
    toast.warning(data);
    return;
  }

  if (error.message) {
    toast.warning(error.message);
    return;
  }

  toast.warning("Request failed");
};
