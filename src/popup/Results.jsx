function Results({ results }) {

  if (!results.length) {
    return <p>No results found</p>;
  }

  return (
    <div>

      {results.map((item, index) => (

        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "8px"
          }}
        >

          <h3
            style={{
              fontSize: "16px",
              marginBottom: "5px"
            }}
          >
            {item.title || item.summary || "Untitled result"}
          </h3>

          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "blue",
              wordBreak: "break-word"
            }}
          >
            {item.url || item.id || "No source available"}
          </a>

        </div>

      ))}

    </div>
  );
}

export default Results;