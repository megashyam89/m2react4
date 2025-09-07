import React, { useState } from "react";



export default function RadioButtonsExample() {
  const [gender, setGender] = useState("");

  function handleChange(e) {
    setGender(e.target.value);
  }

  function handleClear() {
    setGender("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Gender Selection</h2>

      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={gender === "Male"}
            onChange={handleChange}
          />
          Male
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={gender === "Female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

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
        Selected Gender: <strong>{gender || "None"}</strong>
      </p>
    </div>
  );
}
