import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [msg, setMsg] = useState(null);
  const [item, setItem] = useState({
    id: 0,
    name: '',
    quantity: 0,
    price: 0
  });

  const handlePut = async () => {
    try {
      const resp = await axios.put(`https://server-backend-54s4.onrender.com/groceries/${item.id}`, {
        name: item.name,
        quantity: item.quantity,
        price: item.price
      });
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <>
      <h1>Update Grocery Item</h1>
      <input type="text" placeholder="Item ID" value={item.id} onChange={(e) => setItem({ ...item, id: e.target.value })} />
      <input type="text" placeholder="New Name" value={item.name} onChange={(e) => setItem({ ...item, name: e.target.value })} />
      <input type="text" placeholder="New Quantity" value={item.quantity} onChange={(e) => setItem({ ...item, quantity: e.target.value })} />
      <input type="text" placeholder="New Price" value={item.price} onChange={(e) => setItem({ ...item, price: e.target.value })} />
      <button onClick={handlePut}>Update</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Update;