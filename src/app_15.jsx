import React, { useState } from "react";

export default function LivePreviewForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    bio: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleReset() {
    setFormData({ name: "", email: "", age: "", bio: "" });
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-lg font-semibold mb-4">Live Preview Form</h2>

      <form className="flex flex-col gap-3">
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

        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Bio"
          rows={4}
          className="w-full border rounded-md px-3 py-2"
        />

        <button type="button" onClick={handleReset} className="px-3 py-2 border rounded-md text-sm">
          Reset
        </button>
      </form>

      <div className="mt-4 p-3 border rounded-md bg-gray-50">
        <h3 className="text-sm font-medium mb-2">Live Preview:</h3>
        <p><strong>Name:</strong> {formData.name || <em>empty</em>}</p>
        <p><strong>Email:</strong> {formData.email || <em>empty</em>}</p>
        <p><strong>Age:</strong> {formData.age || <em>empty</em>}</p>
        <p><strong>Bio:</strong> {formData.bio || <em>empty</em>}</p>
      </div>
    </div>
  );
}
