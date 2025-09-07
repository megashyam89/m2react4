import React, { useState } from "react";



export default function FullResetForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    password: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}\nAge: ${formData.age}\nPassword Length: ${formData.password.length}`);
  }

  function handleReset() {
    setFormData({ name: "", email: "", age: "", password: "" });
  }

  const isSubmitDisabled = !formData.name || !formData.email || !formData.age || !formData.password;

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Full Reset Form Example</h2>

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

        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full border rounded-md px-3 py-2"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSubmitDisabled}
            className={`px-3 py-2 border rounded-md text-sm ${isSubmitDisabled ? 'bg-gray-200 cursor-not-allowed' : 'bg-blue-500 text-white'}`}
          >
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
