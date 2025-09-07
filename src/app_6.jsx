import React, { useState } from "react";



export default function DropdownExample() {
  const [country, setCountry] = useState("");

  function handleChange(e) {
    setCountry(e.target.value);
  }

  function handleClear() {
    setCountry("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Select Country</h2>

      <select
        value={country}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2"
      >
        <option value="">-- Select a country --</option>
        <option value="USA">USA</option>
        <option value="India">India</option>
        <option value="UK">UK</option>
        <option value="Canada">Canada</option>
      </select>

      <div className="flex gap-2 mt-3">
        <button
          type="button"
          onClick={handleClear}
          className="px-3 py-2 border rounded-md text-sm"
        >
          Reset
        </button>
      </div>

      <p className="mt-3 text-sm text-gray-700">
        Selected Country: <strong>{country || "None"}</strong>
      </p>
    </div>
  );
}
