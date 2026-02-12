import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import "./App.css";
import CardList from "./Components/CardList/CardList";
import Search from "./Components/Search/Search";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import { Outlet } from "react-router-dom";

import { searchCompanies } from "./api";
import type { CompanySearch } from "./api";
import ListPortfolio from "./Components/Portfolio/ListPortfolio/ListPortfolio";

function App() {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState<CompanySearch[]>([]);
  const [serverError, setServerError] = useState("");
  const [portfolioValues, setPortfolioValues] = useState<string[]>([]);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const onSearchSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    const q = search.trim();
    if (!q) {
      setSearchResult([]);
      return;
    }

    let result: CompanySearch[] | string;

    try {
      result = await searchCompanies(q);
      console.log("RAW result:", result);
    } catch (err) {
      console.log("thrown error:", err);
      setServerError("Unexpected error");
      return;
    }

    if (typeof result === "string") {
      setServerError(result);
      return;
    }

    setSearchResult(result);
  };

  const onPortfolioCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const symbol = String(formData.get("symbol") ?? "").trim().toUpperCase();

    if (!symbol) return;

    setPortfolioValues((prev) => (prev.includes(symbol) ? prev : [...prev, symbol]));
  };

  const onPortfolioDelete = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const symbol = String(formData.get("symbol") ?? "").trim().toUpperCase();

    if (!symbol) return;

    setPortfolioValues((prev) => prev.filter((v) => v !== symbol));
  };

  useEffect(() => {
    console.log("searchResult updated:", searchResult);
  }, [searchResult]);

  useEffect(() => {
    console.log("portfolioValues updated:", portfolioValues);
  }, [portfolioValues]);

  return (
    <div className="App">
      <Navbar />
      {/* <Hero /> */}
      <Outlet />

      <Search onSearchSubmit={onSearchSubmit} search={search} handleSearchChange={handleSearchChange} />

      <ListPortfolio portfolioValues={portfolioValues} onPortfolioDelete={onPortfolioDelete} />

      {serverError && <p style={{ marginTop: 8 }}>{serverError}</p>}

      <CardList searchResults={searchResult} onPortfolioCreate={onPortfolioCreate} />
    </div>
  );
}

export default App;
