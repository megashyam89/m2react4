import React, { useState } from "react";

export default function DefaultValuesForm() {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john@example.com",
    age: "30"
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}\nAge: ${formData.age}`);
  }

  function handleReset() {
    setFormData({ name: "megashyam", email: "megashyam@.com", age: "20" });
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Form with Default Values</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full border rounded-md px-3 py-2"
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border rounded-md px-3 py-2"
        />

        <input
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          placeholder="Age"
          className="w-full border rounded-md px-3 py-2"
        />

        <div className="flex gap-2">
          <button type="submit" className="px-3 py-2 border rounded-md text-sm bg-blue-500 text-white">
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
