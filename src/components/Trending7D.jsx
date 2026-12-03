import React, { useState, useEffect } from "react";
import axios from "axios";

const Trending7D = () => {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("http://localhost:5000/api/trending-7d", {
          withCredentials: true,
        });

        if (data.success && Array.isArray(data.trends)) {
          setTrends(data.trends);
        }
      } catch (err) {
        console.error("Error fetching 7-day trends:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrends();
  }, []);

  const badgeStyle = (direction) => {
    switch (direction?.toLowerCase()) {
      case "bullish":
        return { backgroundColor: "#e6f4ea", color: "#137333", border: "1px solid #ceead6" };
      case "bearish":
        return { backgroundColor: "#fce8e6", color: "#c5221f", border: "1px solid #fad2cf" };
      default:
        return { backgroundColor: "#f1f3f4", color: "#5f6368", border: "1px solid #dadce0" };
    }
  };

  return (
    <div style={{ marginTop: "20px", marginBottom: "28px" }}>
      <h3
        style={{
          fontSize: "1.35rem",
          color: "#222",
          marginBottom: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontWeight: "600",
        }}
      >
        🔥 7-Day Market Trends
      </h3>

      {loading ? (
        <div style={{ padding: "16px 0", color: "#666" }}>
          <p>Scanning live market data from the past 7 days...</p>
          <p style={{ fontSize: "0.85rem", marginTop: "4px" }}>
            This may take 8–15 seconds
          </p>
        </div>
      ) : trends.length === 0 ? (
        <p style={{ color: "#888", fontSize: "1rem" }}>No recent market trends found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
          }}
        >
          {trends.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                padding: "18px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontWeight: "700",
                    fontSize: "1.05rem",
                    color: "#1a1a1a",
                  }}
                >
                  {item.symbol}
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "0.8rem",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    ...badgeStyle(item.changeDirection),
                  }}
                >
                  {item.changeDirection}
                </span>
              </div>

              <h4
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "1rem",
                  color: "#333",
                  fontWeight: "600",
                  lineHeight: "1.3",
                }}
              >
                {item.headline}
              </h4>

              <p
                style={{
                  margin: 0,
                  fontSize: "0.9rem",
                  color: "#555",
                  lineHeight: "1.5",
                }}
              >
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trending7D;