import React from "react";
import Table from "../../Components/Table/Table";
import RatioList from "../../Components/RatioList/RatioList";
import { TestDataCompany } from "../../Components/Table/testData";

type Props = {};

const data = TestDataCompany;

const tableConfig = [
  {
    label: "Symbol",
    render: (company: any) => company.symbol,
    subTitle: "Ticker symbol",
  },
];

const DesignGuide = (_props: Props) => {
  return (
    <>
      <h1 className="m-4 font-bold text-xl">
        Design guide — reusable components for Fin Shark
      </h1>

      {/* RatioList is for a SINGLE object */}
      {data?.[0] ? <RatioList config={tableConfig} data={data[0]} /> : null}

      {/* Table is for an ARRAY */}
      <Table config={tableConfig} data={data} />

      <h3 className="m-4 text-sm text-gray-600">
        Table takes a config array and data array. Use config.render(row) to control
        each cell.
      </h3>
    </>
  );
};

export default DesignGuide;
