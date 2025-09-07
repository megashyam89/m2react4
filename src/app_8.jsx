import React, { useState } from "react";

export default function PasswordLengthExample() {
  const [password, setPassword] = useState("");

  function handleChange(e) {
    setPassword(e.target.value);
  }

  function handleClear() {
    setPassword("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Password Input Example</h2>

      <label htmlFor="password" className="block text-sm font-medium mb-2">
        Enter Password
      </label>

      <div className="flex items-center gap-2">
        <input
          id="password"
          type="password"
          value={password}
          onChange={handleChange}
          placeholder="Type password..."
          className="flex-1 border rounded-md px-3 py-2 outline-none focus:ring-2"
        />

        <button
          type="button"
          onClick={handleClear}
          className="px-3 py-2 border rounded-md text-sm"
        >
          Clear
        </button>
      </div>

      <p className="mt-2 text-sm text-gray-700">
        Password Length: <strong>{password.length}</strong>
      </p>
    </div>
  );
}
