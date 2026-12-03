import React, { useState, useEffect } from "react";
import axios from "axios";
import Menu from "./Menu";

const TopBar = () => {
  const [indices, setIndices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIndices = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/live-indices");
        if (data.success) {
          setIndices(data.indices);
        }
      } catch (err) {
        console.error("Error fetching indices:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchIndices();

    // Auto refresh every 30 seconds
    const interval = setInterval(fetchIndices, 30000);
    return () => clearInterval(interval);
  }, []);

  const getColor = (change) => {
    if (!change) return "#666";
    return parseFloat(change) >= 0 ? "#137333" : "#c5221f";
  };

  return (
    <div className="topbar-container">
      <div className="indices-container" style={{ display: "flex", gap: "28px", alignItems: "center" }}>
        {loading ? (
          <span style={{ fontSize: "0.9rem", color: "#777" }}>Loading indices...</span>
        ) : (
          indices.map((item) => (
            <div key={item.name} style={{ display: "flex", flexDirection: "column", minWidth: "110px" }}>
              <span style={{ fontSize: "0.75rem", color: "#666", fontWeight: 500 }}>
                {item.name}
              </span>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                <span style={{ fontSize: "1.05rem", fontWeight: 600, color: "#222" }}>
                  {item.price}
                </span>
                <span style={{ fontSize: "0.8rem", fontWeight: 500, color: getColor(item.change) }}>
                  {parseFloat(item.change) >= 0 ? "+" : ""}
                  {item.change} ({item.changePercent}%)
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;