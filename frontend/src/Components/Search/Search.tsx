import type { ChangeEvent, FormEvent } from "react";

interface Props {
  search: string;
  handleSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSearchSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const Search = ({ search, handleSearchChange, onSearchSubmit }: Props) => {
  return (
    <section className="relative bg-gray-100">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <form
          className="relative flex flex-col w-full p-10 space-y-4 bg-darkBlue rounded-lg md:flex-row md:space-y-0 md:space-x-3"
          onSubmit={onSearchSubmit}
        >
          <input
            className="flex-1 p-3 border-2 rounded-lg placeholder-black focus:outline-none"
            id="search-input"
            placeholder="Search companies"
            value={search}
            onChange={handleSearchChange}
          />

          <button
            type="submit"
            className="p-3 px-8 font-bold text-white bg-lightGreen rounded-lg hover:opacity-70"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default Search;
