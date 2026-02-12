import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import Table from "../Table/Table";
import { CompanyIncomeStatement } from "../../company";
import { getIncomeStatement } from "../../api";
import Spinner from "../Spinners/Spinner";
import {
  formatLargeMonetaryNumber,
  formatRatio,
} from "../../Helpers/NumberFormatting";

type Props = {};

const configs = [
  { label: "Date", render: (c: CompanyIncomeStatement) => c.date },
  {
    label: "Revenue",
    render: (c: CompanyIncomeStatement) => formatLargeMonetaryNumber(c.revenue ?? 0),
  },
  {
    label: "Cost Of Revenue",
    render: (c: CompanyIncomeStatement) =>
      formatLargeMonetaryNumber(c.costOfRevenue ?? 0),
  },
  {
    label: "Depreciation",
    render: (c: CompanyIncomeStatement) =>
      formatLargeMonetaryNumber(c.depreciationAndAmortization ?? 0),
  },
  {
    label: "Operating Income",
    render: (c: CompanyIncomeStatement) =>
      formatLargeMonetaryNumber(c.operatingIncome ?? 0),
  },
  {
    label: "Income Before Taxes",
    render: (c: CompanyIncomeStatement) =>
      formatLargeMonetaryNumber(c.incomeBeforeTax ?? 0),
  },
  {
    label: "Net Income",
    render: (c: CompanyIncomeStatement) =>
      formatLargeMonetaryNumber(c.netIncome ?? 0),
  },
  {
    label: "Net Income Ratio",
    render: (c: CompanyIncomeStatement) => formatRatio(c.netIncomeRatio ?? 0),
  },
  {
    label: "Earnings Per Share",
    render: (c: CompanyIncomeStatement) => formatRatio(c.eps ?? 0),
  },
  {
    label: "Earnings Per Diluted Share",
    render: (c: CompanyIncomeStatement) => formatRatio(c.epsdiluted ?? 0),
  },
  {
    label: "Gross Profit Ratio",
    render: (c: CompanyIncomeStatement) => formatRatio(c.grossProfitRatio ?? 0),
  },
  {
    label: "Operating Income Ratio",
    render: (c: CompanyIncomeStatement) =>
      formatRatio(c.operatingIncomeRatio ?? 0),
  },
  {
    label: "Income Before Taxes Ratio",
    render: (c: CompanyIncomeStatement) =>
      formatRatio(c.incomeBeforeTaxRatio ?? 0),
  },
];

const IncomeStatement = (_props: Props) => {
  const ticker = useOutletContext<string>();
  const [incomeStatement, setIncomeStatement] =
    useState<CompanyIncomeStatement[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchIncomeStatement = async () => {
      try {
        setIsLoading(true);
        const result = await getIncomeStatement(ticker);

        const data = result?.data;
        if (!Array.isArray(data)) throw new Error("Invalid income statement data.");

        if (isMounted) setIncomeStatement(data);
      } catch {
        if (isMounted) setIncomeStatement([]);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (ticker) fetchIncomeStatement();

    return () => {
      isMounted = false;
    };
  }, [ticker]);

  if (isLoading) return <Spinner />;

  return incomeStatement && incomeStatement.length > 0 ? (
    <Table config={configs} data={incomeStatement} />
  ) : (
    <div className="ml-3">No income statement data available.</div>
  );
};

export default IncomeStatement;
