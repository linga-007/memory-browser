function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeResultItem(item, index) {
  return {
    id: item?.id || item?.url || index,
    title: item?.title || item?.name || item?.url || `Memory ${index + 1}`,
    url: item?.url || item?.id || "",
    summary: item?.summary || item?.snippet || "",
    snippet: item?.snippet || item?.summary || "",
    category: item?.category || item?.tag || "memory",
    timestamp: item?.timestamp || item?.date || item?.created_at || item?.time,
    raw: item,
  };
}

function normalizeLegacyRows(payload) {
  const metadataRows = asArray(payload?.metadatas);
  const documentRows = asArray(payload?.documents);
  const idRows = asArray(payload?.ids);

  const rowCount = Math.max(metadataRows.length, documentRows.length, idRows.length);
  const items = [];

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const metadataRow = asArray(metadataRows[rowIndex]);
    const documentRow = asArray(documentRows[rowIndex]);
    const idRow = asArray(idRows[rowIndex]);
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

  if (!items.length && asArray(payload?.metadatas).length) {
    return asArray(payload.metadatas).flat().filter(Boolean).map((metadata, index) => ({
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

export default function normalizeMemoryItems(payload) {
  if (Array.isArray(payload?.results)) {
    return payload.results.filter(Boolean).map(normalizeResultItem);
  }

  return normalizeLegacyRows(payload);
}