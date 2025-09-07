import React, { useState } from "react";


export default function TextareaPreview() {
  const [text, setText] = useState("");

  function handleChange(e) {
    setText(e.target.value);
  }

  function handleClear() {
    setText("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Textarea with Live Preview</h2>

      <label htmlFor="message" className="block text-sm font-medium mb-2">
        Enter your message
      </label>

      <textarea
        id="message"
        value={text}
        onChange={handleChange}
        placeholder="Type your message..."
        rows={5}
        className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2"
      />

      <div className="flex gap-2 mt-2">
        <button
          type="button"
          onClick={handleClear}
          className="px-3 py-2 border rounded-md text-sm"
        >
          Clear
        </button>
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-medium mb-1">Live Preview:</h3>
        <div className="p-2 border rounded-md bg-gray-50 min-h-[60px] whitespace-pre-wrap">
          {text || <em>Nothing to preview</em>}
        </div>
      </div>
    </div>
  );
}
