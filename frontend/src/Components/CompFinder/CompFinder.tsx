import React, { useEffect, useState } from "react";
import CompFinderItem from "./CompFinderItem/CompFinderItem";
import { CompanyCompData } from "../../company";
import { getCompData } from "../../api";
import Spinner from "../Spinners/Spinner";

type Props = {
  ticker: string;
};

const CompFinder = ({ ticker }: Props) => {
  const [companyData, setCompanyData] = useState<CompanyCompData | null>(null);

  useEffect(() => {
    let isMounted = true;

    const getComps = async () => {
      try {
        const value = await getCompData(ticker);
        const first = value?.data?.[0] ?? null;
        if (isMounted) setCompanyData(first);
      } catch {
        if (isMounted) setCompanyData(null);
      }
    };

    if (ticker) getComps();

    return () => {
      isMounted = false;
    };
  }, [ticker]);

  const peers = companyData?.peersList ?? [];

  return (
    <div className="inline-flex rounded-md shadow-sm m-4" role="group">
      {companyData ? (
        peers.length > 0 ? (
          peers.map((peerTicker) => (
            <CompFinderItem key={peerTicker} ticker={peerTicker} />
          ))
        ) : (
          <div className="px-4 py-2 text-sm text-gray-500">No peers found</div>
        )
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default CompFinder;
