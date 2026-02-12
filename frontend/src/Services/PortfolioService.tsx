import axios, { AxiosResponse } from "axios";
import { PortfolioGet, PortfolioPost } from "../Models/Portfolio";
import { handleError } from "../Helpers/ErrorHandler";

const api = "http://localhost:5167/api/portfolio";

export const portfolioAddAPI = async (
  symbol: string
): Promise<AxiosResponse<PortfolioPost> | undefined> => {
  try {
    return await axios.post<PortfolioPost>(api, null, {
      params: { symbol },
    });
  } catch (error) {
    handleError(error);
    return undefined;
  }
};

export const portfolioDeleteAPI = async (
  symbol: string
): Promise<AxiosResponse<PortfolioPost> | undefined> => {
  try {
    return await axios.delete<PortfolioPost>(api, {
      params: { symbol },
    });
  } catch (error) {
    handleError(error);
    return undefined;
  }
};

export const portfolioGetAPI = async (): Promise<
  AxiosResponse<PortfolioGet[]> | undefined
> => {
  try {
    return await axios.get<PortfolioGet[]>(api);
  } catch (error) {
    handleError(error);
    return undefined;
  }
};
