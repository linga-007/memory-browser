import PropTypes from "prop-types";

function Results({ results = [] }) {
  const safeResults = Array.isArray(results) ? results : [];

  if (!safeResults.length) {
    return <p>No results found</p>;
  }

  return (
    <div>

      {safeResults.map((item) => (

        <div
          key={item?.id || item?.url || item?.title || item?.summary}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "8px"
          }}
        >


        Results.propTypes = {
          results: PropTypes.array,
        };
          <h3
            style={{
              fontSize: "16px",
              marginBottom: "5px"
            }}
          >
            {item.title || item.summary || "Untitled result"}
          </h3>

          {item.summary ? (
            <p
              style={{
                marginTop: "0",
                marginBottom: "8px",
                color: "#555",
                lineHeight: "1.4"
              }}
            >
              {item.summary}
            </p>
          ) : null}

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