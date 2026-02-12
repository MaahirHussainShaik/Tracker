import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import type { CompanyBalanceSheet } from "../../company";
import RatioList from "../RatioList/RatioList";
import Spinner from "../Spinners/Spinner";
import { formatLargeMonetaryNumber } from "../../Helpers/NumberFormatting";
import { getBalanceSheet } from "../../api"; // make sure this exists

const config = [
  {
    label: <div className="font-bold">Total Assets</div>,
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.totalAssets),
  },
  {
    label: "Current Assets",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.totalCurrentAssets),
  },
  {
    label: "Cash & Cash Equivalents",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.cashAndCashEquivalents),
  },
  {
    label: "Property, Plant & Equipment",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.propertyPlantEquipmentNet),
  },
  {
    label: "Intangible Assets",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.intangibleAssets),
  },

  {
    label: <div className="font-bold">Total Liabilities</div>,
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.totalLiabilities),
  },
  {
    label: "Current Liabilities",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.totalCurrentLiabilities),
  },
  {
    label: "Long-Term Debt",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.longTermDebt),
  },
  {
    label: "Other Liabilities",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.otherLiabilities),
  },

  {
    label: <div className="font-bold">Stockholders' Equity</div>,
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.totalStockholdersEquity),
  },
  {
    label: "Retained Earnings",
    render: (company: CompanyBalanceSheet) =>
      formatLargeMonetaryNumber(company.retainedEarnings),
  },
];

const BalanceSheet = () => {
  const ticker = useOutletContext<string>();
  const [companyData, setCompanyData] = useState<CompanyBalanceSheet | null>(null);

  useEffect(() => {
    let isMounted = true;

    const getCompanyData = async () => {
      try {
        const res = await getBalanceSheet(ticker);
        const first = res?.data?.[0] ?? null;
        if (isMounted) setCompanyData(first);
      } catch (err) {
        console.log("Balance sheet fetch error:", err);
        if (isMounted) setCompanyData(null);
      }
    };

    if (ticker) getCompanyData();

    return () => {
      isMounted = false;
    };
  }, [ticker]);

  return <>{companyData ? <RatioList config={config} data={companyData} /> : <Spinner />}</>;
};

export default BalanceSheet;
