import React, { useState } from "react";



export default function MultipleInputsForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleClear() {
    setFormData({ name: "", email: "" });
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">User Form</h2>

      <form className="flex flex-col gap-3">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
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
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2"
          />
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="px-3 py-2 border rounded-md text-sm mt-2"
        >
          Clear
        </button>
      </form>

      <div className="mt-4 text-sm text-gray-700">
        <p><strong>Entered Name:</strong> {formData.name || <em>empty</em>}</p>
        <p><strong>Entered Email:</strong> {formData.email || <em>empty</em>}</p>
      </div>
    </div>
  );
}
