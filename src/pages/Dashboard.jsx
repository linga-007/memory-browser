import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Searchbar from "../components/Searchbar";
import Sidebar from "../components/Sidebar";
import Timeline from "../components/Timeline";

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
        category: metadata?.category || metadata?.tag || "memory",
        timestamp: metadata?.timestamp || metadata?.date || metadata?.created_at || metadata?.time,
        raw: { metadata, document, id },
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
      category: metadata?.category || metadata?.tag || "memory",
      timestamp: metadata?.timestamp || metadata?.date || metadata?.created_at || metadata?.time,
      raw: metadata,
    }));
  }

  return items;
}

function Dashboard() {

  const [history, setHistory] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Ready");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchHistory = () => {
    setStatus("Syncing history...");
    setIsSearching(false);
    setHasSearched(false);

    fetch("http://127.0.0.1:8000/history")
      .then((res) => res.json())
      .then((data) => {

        const items = normalizeMemoryItems(data);

        setHistory(items);
        setSearchResults([]);
        setQuery("");
        setStatus(`Loaded ${items.length} memories`);
      })
      .catch(() => {
        setStatus("Unable to load history");
      });
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const visibleItems = useMemo(() => {
    if (searchResults.length) {
      return searchResults;
    }

    const term = query.trim().toLowerCase();

    if (!term) {
      return history;
    }

    return history.filter((item) => {
      const haystack = [item?.title, item?.url, item?.summary, item?.snippet]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [history, query, searchResults]);

  const recentTimeline = useMemo(() => {
    const items = [...history];

    if (items.some((item) => item?.timestamp || item?.date)) {
      return items.sort((left, right) => {
        const leftTime = new Date(left?.timestamp || left?.date || 0).getTime();
        const rightTime = new Date(right?.timestamp || right?.date || 0).getTime();

        if (Number.isNaN(leftTime) || Number.isNaN(rightTime)) {
          return 0;
        }

        return rightTime - leftTime;
      }).slice(0, 5);
    }

    return items.reverse().slice(0, 5);
  }, [history]);

  async function handleSearch() {
    const term = query.trim();
    setHasSearched(true);

    if (!term) {
      setSearchResults([]);
      setStatus(`Loaded ${history.length} memories`);
      return;
    }

    setIsSearching(true);
    setStatus(`Searching for “${term}”...`);

    try {
      const response = await fetch("http://127.0.0.1:8000/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: term }),
      });

      const data = await response.json();
      const items = normalizeMemoryItems(data);

      setSearchResults(items);
      setStatus(items.length ? `Found ${items.length} matches` : "No matches found");
    } catch {
      setStatus("Search failed");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar />

        <section className="space-y-6">
          <Navbar totalItems={history.length} lastUpdated={status} onRefresh={fetchHistory} />

          <Searchbar
            value={query}
            onChange={setQuery}
            onSearch={handleSearch}
            isLoading={isSearching}
          />

          {hasSearched ? (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Matching URLs
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-white">
                    {visibleItems.length} matches
                  </h2>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
                  {query ? `for “${query}”` : "search results"}
                </span>
              </div>

              {visibleItems.length ? (
                <div className="space-y-3">
                  {visibleItems.map((item, index) => (
                    <div
                      key={item?.id || item?.url || index}
                      className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl"
                    >
                      <a
                        href={item?.url || item?.source || item?.id}
                        target="_blank"
                        rel="noreferrer"
                        className="block break-all text-sm font-medium text-cyan-100 transition hover:text-cyan-50"
                      >
                        {item?.url || item?.source || item?.id}
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[28px] border border-dashed border-white/10 bg-white/5 p-8 text-sm text-slate-300 backdrop-blur-xl">
                  No matching URLs were found.
                </div>
              )}
            </section>
          ) : null}

          <div className="space-y-6">
            <Timeline items={recentTimeline} />
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm leading-6 text-slate-300 backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Session notes
              </p>
              <p className="mt-3">
                This layout is designed for browsing captured memory entries, checking recent activity, and quickly narrowing the feed with search.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;