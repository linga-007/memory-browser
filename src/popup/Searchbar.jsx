import { useState } from "react";
import normalizeMemoryItems from "../utils/normalizeMemoryItems";
import Results from "./Results";

function SearchBar() {

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  async function handleSearch() {

    const response = await fetch(
      "http://localhost:8000/search",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          query
        })
      }
    );

    const data = await response.json();

    setResults(normalizeMemoryItems(data));
  }

  return (
    <div>

      <input
        type="text"
        placeholder="Search memory..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px"
        }}
      />

      <button
        onClick={handleSearch}
        style={{
          marginTop: "10px",
          padding: "10px",
          width: "100%"
        }}
      >
        Search
      </button>

      <Results results={results} />

    </div>
  );
}

export default SearchBar;