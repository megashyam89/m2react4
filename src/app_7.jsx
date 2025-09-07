import React, { useState } from "react";


export default function FormSubmitExample() {
  const [formData, setFormData] = useState({ name: "", age: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Name: ${formData.name}\nAge: ${formData.age}`);
  }

  function handleClear() {
    setFormData({ name: "", age: "" });
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Form Submit Example</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2"
          />
        </div>

        <div>
          <label htmlFor="age" className="block text-sm font-medium mb-1">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2"
          />
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-3 py-2 border rounded-md text-sm">
            Submit
          </button>
          <button type="button" onClick={handleClear} className="px-3 py-2 border rounded-md text-sm">
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}
