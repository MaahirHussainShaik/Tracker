import React, { useEffect, useState } from "react";
import { CompanyProfile } from "../../company";
import { useParams } from "react-router-dom";
import { getCompanyProfile } from "../../api";
import Sidebar from "../../Components/Sidebar/Sidebar";
import CompanyDashboard from "../../Components/CompanyDashboard/CompanyDashboard";
import Tile from "../../Components/Tile/Tile";
import Spinner from "../../Components/Spinners/Spinner";
import CompFinder from "../../Components/CompFinder/CompFinder";
import TenKFinder from "../../Components/TenKFinder/TenKFinder";

interface Props {}

const CompanyPage = (_props: Props) => {
  const { ticker } = useParams<{ ticker: string }>();
  const [company, setCompany] = useState<CompanyProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const getProfileInit = async () => {
      try {
        setIsLoading(true);
        if (!ticker) {
          if (isMounted) setCompany(null);
          return;
        }
        const result = await getCompanyProfile(ticker);
        if (isMounted) setCompany(result?.data?.[0] ?? null);
      } catch {
        if (isMounted) setCompany(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    getProfileInit();

    return () => {
      isMounted = false;
    };
  }, [ticker]);

  if (isLoading) return <Spinner />;
  if (!company || !ticker) return <div className="m-4">Company not found.</div>;

  return (
    <div className="w-full relative flex ct-docs-disable-sidebar-content overflow-x-hidden">
      <Sidebar />
      <CompanyDashboard ticker={ticker}>
        <Tile title="Company Name" subTitle={company.companyName} />
        <Tile title="Price" subTitle={`$${company.price ?? "N/A"}`} />
        <Tile title="DCF" subTitle={`$${company.dcf ?? "N/A"}`} />
        <Tile title="Sector" subTitle={company.sector ?? "N/A"} />
        <CompFinder ticker={company.symbol} />
        <TenKFinder ticker={company.symbol} />
        <p className="bg-white shadow rounded text-medium font-medium text-gray-900 p-3 mt-1 m-4">
          {company.description}
        </p>
      </CompanyDashboard>
    </div>
  );
};

export default CompanyPage;
