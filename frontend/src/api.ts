import axios from "axios";
import type { CompanySearch } from "./company"; // adjust path: "./Models/company" etc.

export const searchCompanies = async (
  query: string
): Promise<CompanySearch[] | string> => {
  try {
    const response = await axios.get<CompanySearch[]>(
      "https://financialmodelingprep.com/stable/search-name",
      {
        params: {
          query,
          apikey: import.meta.env.VITE_API_KEY,
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log("Axios error:", error.message);
      return error.message;
    }

    console.log("Unexpected error:", error);
    return "Error";
  }
};
