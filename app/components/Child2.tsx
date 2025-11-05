"use client";

import { useState } from "react";
import { updateFlag } from "../actions/updateFlag";

export default function Child2() {
  const [flag, setFlag] = useState("disabled");

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setFlag(value);
    await updateFlag(value);
  };

  return (
    <section style={{ padding: 32, color: 'green' , border: '2px solid green' }}>
        <h2>Child 2 - client component update feature flag value based on user interaction</h2>
      <label>
        Set Feature Flag child 2 - client component:
        <select name="flagValue" value={flag} onChange={handleChange}>
          <option value="enabled">Enabled</option>
          <option value="disabled">Disabled</option>
        </select>
      </label>
    </section>
  );
}