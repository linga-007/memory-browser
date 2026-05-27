import { useState } from "react";
import Results from "./Results";

function normalizeMemoryItems(payload) {
  const metadataRows = Array.isArray(payload?.metadatas) ? payload.metadatas : [];
  const documentRows = Array.isArray(payload?.documents) ? payload.documents : [];
  const idRows = Array.isArray(payload?.ids) ? payload.ids : [];

  const rowCount = Math.max(metadataRows.length, documentRows.length, idRows.length);
  const items = [];

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const metadataRow = Array.isArray(metadataRows[rowIndex]) ? metadataRows[rowIndex] : metadataRows[rowIndex] ? [metadataRows[rowIndex]] : [];
    const documentRow = Array.isArray(documentRows[rowIndex]) ? documentRows[rowIndex] : documentRows[rowIndex] ? [documentRows[rowIndex]] : [];
    const idRow = Array.isArray(idRows[rowIndex]) ? idRows[rowIndex] : idRows[rowIndex] ? [idRows[rowIndex]] : [];
    const itemCount = Math.max(metadataRow.length, documentRow.length, idRow.length);

    for (let itemIndex = 0; itemIndex < itemCount; itemIndex += 1) {
      const metadata = metadataRow[itemIndex] || metadataRow[0] || {};
      const document = documentRow[itemIndex] || documentRow[0] || "";
      const id = idRow[itemIndex] || idRow[0] || metadata?.url || metadata?.title || `${rowIndex}-${itemIndex}`;

      items.push({
        id,
        title: metadata?.title || metadata?.name || id,
        url: metadata?.url || id,
        summary: metadata?.summary || metadata?.snippet || document,
        snippet: metadata?.snippet || document,
      });
    }
  }

  if (!items.length && Array.isArray(payload?.metadatas)) {
    return payload.metadatas.flat().filter(Boolean).map((metadata, index) => ({
      id: metadata?.url || metadata?.title || index,
      title: metadata?.title || metadata?.name || `Memory ${index + 1}`,
      url: metadata?.url || "",
      summary: metadata?.summary || metadata?.snippet || "",
      snippet: metadata?.snippet || metadata?.summary || "",
    }));
  }

  return items;
}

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