import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState([]);

  const handleGet = async () => {
    try {
      const resp = await axios.get("https://server-backend-54s4.onrender.com/groceries");
      setData(resp.data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    handleGet();
  }, []);

  return (
    <>
      <h1>Grocery Items</h1>
      {Array.isArray(data) && data.length > 0 ? (
        data.map((d) => (
          <h3 key={d.id}>
            ID: {d.id} — {d.name} | Qty: {d.quantity} | Price: ₹{d.price}
          </h3>
        ))
      ) : (
        <h3>No grocery items found</h3>
      )}
    </>
  );
}

export default Home;