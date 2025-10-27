import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [msg, setMsg] = useState(null);
  const [id, setId] = useState("");

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`https://server-backend-54s4.onrender.com/groceries/${id}`);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <>
      <h1>Delete Grocery Item</h1>
      <input type="text" placeholder="Item ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={handleDelete}>Delete</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Delete;