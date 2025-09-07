import React, { useState } from "react";


export default function ControlledInput() {
  const [text, setText] = useState("");

  function handleChange(e) {
    setText(e.target.value);
  }

  function handleClear() {
    setText("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <label htmlFor="controlled-input" className="block text-sm font-medium mb-2">
        Enter text
      </label>

      <div className="flex items-center gap-2">
        <input
          id="controlled-input"
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Type something..."
          className="flex-1 border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-offset-1"
          aria-label="Controlled text input"
        />

        <button
          type="button"
          onClick={handleClear}
          className="px-3 py-2 border rounded-md text-sm"
          aria-label="Clear text"
        >
          Clear
        </button>
      </div>

      <p className="mt-2 text-xs text-gray-600">Current value: <strong>{text || <em>empty</em>}</strong></p>
    </div>
  );
}
