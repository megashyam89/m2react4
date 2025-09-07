import React, { useState } from "react";



export default function CheckboxExample() {
  const [isChecked, setIsChecked] = useState(false);

  function handleChange(e) {
    setIsChecked(e.target.checked);
  }

  function handleClear() {
    setIsChecked(false);
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Checkbox Example</h2>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleChange}
          className="h-4 w-4"
        />
        I agree
      </label>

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
        Status: <strong>{isChecked ? "Checked" : "Not Checked"}</strong>
      </p>
    </div>
  );
}
