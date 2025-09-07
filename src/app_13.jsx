import React, { useState } from "react";

export default function EmailValidationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    setEmail(value);
    if (value && !value.includes('@')) {
      setError("Email must contain '@'");
    } else {
      setError("");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!error && email) {
      alert(`Submitted Email: ${email}`);
    }
  }

  function handleReset() {
    setEmail("");
    setError("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Email Validation Form</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email"
          className={`w-full border rounded-md px-3 py-2 ${error ? 'border-red-500' : ''}`}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex gap-2">
          <button type="submit" className="px-3 py-2 border rounded-md text-sm bg-blue-500 text-white" disabled={!!error || !email}>
            Submit
          </button>
          <button type="button" onClick={handleReset} className="px-3 py-2 border rounded-md text-sm">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}