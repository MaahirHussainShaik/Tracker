import type { FormEvent } from "react";
import Card from "../Card/Card";
import type { CompanySearch } from "../../Models/company"; // adjust path

interface Props {
  searchResults: CompanySearch[];
  onPortfolioCreate: (e: FormEvent<HTMLFormElement>) => void;
}

const CardList = ({ searchResults, onPortfolioCreate }: Props) => {
  return (
    <>
      {searchResults.length > 0 ? (
        searchResults.map((result) => (
          <Card
            key={result.symbol}
            id={result.symbol}
            searchResult={result}
            onPortfolioCreate={onPortfolioCreate}
          />
        ))
      ) : (
        <p className="mb-3 mt-3 text-xl font-semibold text-center md:text-xl">
          No results!
        </p>
      )}
    </>
  );
};

export default CardList;
