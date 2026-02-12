import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { CompanyKeyMetrics } from "../../company";
import { getKeyMetrics } from "../../api";
import RatioList from "../RatioList/RatioList";
import Spinner from "../Spinners/Spinner";
import {
  formatLargeNonMonetaryNumber,
  formatRatio,
} from "../../Helpers/NumberFormatting";
import StockComment from "../StockComment/StockComment";

type Props = {};

const tableConfig = [
  {
    label: "Market Cap",
    render: (company: CompanyKeyMetrics) =>
      formatLargeNonMonetaryNumber(company.marketCapTTM ?? 0),
    subTitle: "Total value of all a company's shares of stock",
  },
  {
    label: "Current Ratio",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.currentRatioTTM ?? 0),
    subTitle: "Measures the company's ability to pay short-term obligations",
  },
  {
    label: "Return On Equity",
    render: (company: CompanyKeyMetrics) => formatRatio(company.roeTTM ?? 0),
    subTitle:
      "Net income divided by shareholders' equity (a profitability measure)",
  },
  {
    label: "Return On Assets",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.returnOnTangibleAssetsTTM ?? 0),
    subTitle: "Measures how effectively a company uses its assets",
  },
  {
    label: "Free Cashflow Per Share",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.freeCashFlowPerShareTTM ?? 0),
    subTitle: "Free cash flow generated per share",
  },
  {
    label: "Book Value Per Share (TTM)",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.bookValuePerShareTTM ?? 0),
    subTitle:
      "Net asset value (assets − liabilities) on a per-share basis",
  },
  {
    label: "Dividend Yield (TTM)",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.dividendYieldTTM ?? 0),
    subTitle: "Annual dividends relative to the stock price",
  },
  {
    label: "Capex Per Share (TTM)",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.capexPerShareTTM ?? 0),
    subTitle:
      "Capital expenditure per share (investment in physical assets)",
  },
  {
    label: "Graham Number",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.grahamNumberTTM ?? 0),
    subTitle:
      "A value-investing estimate of a defensively priced stock",
  },
  {
    label: "PE Ratio",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.peRatioTTM ?? 0),
    subTitle: "Price-to-earnings ratio",
  },
];

const CompanyProfile = (_props: Props) => {
  const ticker = useOutletContext<string>();
  const [companyData, setCompanyData] = useState<CompanyKeyMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const getCompanyKeyMetrics = async () => {
      try {
        setIsLoading(true);
        const value = await getKeyMetrics(ticker);
        const first = value?.data?.[0] ?? null;
        if (isMounted) setCompanyData(first);
      } catch {
        if (isMounted) setCompanyData(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (ticker) getCompanyKeyMetrics();

    return () => {
      isMounted = false;
    };
  }, [ticker]);

  if (isLoading) return <Spinner />;

  return companyData ? (
    <>
      <RatioList config={tableConfig} data={companyData} />
      <StockComment stockSymbol={ticker} />
    </>
  ) : (
    <div className="ml-3">No key metrics found for this company.</div>
  );
};

export default CompanyProfile;
