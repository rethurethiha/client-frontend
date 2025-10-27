import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState(null);
  const [item, setItem] = useState({
    id: 0,
    name: '',
    quantity: 0,
    price: 0
  });

  const handlePost = async () => {
    try {
      const resp = await axios.post("https://server-backend-54s4.onrender.com/groceries", item);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <>
      <h1>Add Grocery Item</h1>
      <input type="text" placeholder="Item ID" value={item.id} onChange={(e) => setItem({ ...item, id: e.target.value })} />
      <input type="text" placeholder="Item Name" value={item.name} onChange={(e) => setItem({ ...item, name: e.target.value })} />
      <input type="text" placeholder="Quantity" value={item.quantity} onChange={(e) => setItem({ ...item, quantity: e.target.value })} />
      <input type="text" placeholder="Price" value={item.price} onChange={(e) => setItem({ ...item, price: e.target.value })} />
      <button onClick={handlePost}>Add</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Add;