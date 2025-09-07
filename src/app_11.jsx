import React, { useState } from "react";


export default function BioTextareaCounter() {
  const [bio, setBio] = useState("");

  function handleChange(e) {
    setBio(e.target.value);
  }

  function handleClear() {
    setBio("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Bio Textarea with Character Count</h2>

      <textarea
        value={bio}
        onChange={handleChange}
        placeholder="Write your bio..."
        rows={5}
        className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2"
      />

      <div className="flex items-center justify-between mt-2">
        <p className="text-sm text-gray-700">Characters: <strong>{bio.length}</strong></p>
        <button onClick={handleClear} className="px-3 py-1 border rounded-md text-sm">
          Clear
        </button>
      </div>
    </div>
  );
}
