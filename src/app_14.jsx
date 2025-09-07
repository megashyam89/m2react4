import React, { useState } from "react";


export default function NumericAgeForm() {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setAge(value);
      setError("");
    } else {
      setError("Please enter numbers only");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!error && age) {
      alert(`Submitted Age: ${age}`);
    }
  }

  function handleReset() {
    setAge("");
    setError("");
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Numeric Age Form</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          value={age}
          onChange={handleChange}
          placeholder="Enter your age"
          className={`w-full border rounded-md px-3 py-2 ${error ? 'border-red-500' : ''}`}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex gap-2">
          <button type="submit" className="px-3 py-2 border rounded-md text-sm bg-blue-500 text-white" disabled={!!error || !age}>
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
