import React, { useState } from "react";
import { createLead } from "../services/api";

const Form = ({ onLeadAdded }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [error, setError] = useState("");

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and Email are required.");
      return;
    }

    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) {
      setError("Phone number must be 10 digits.");
      return;
    }

    try {
      const { data } = await createLead(form);
      if (onLeadAdded) {
        onLeadAdded(data.data);
      }
      setForm({ name: "", email: "", phone: "", message: "" });
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong while saving lead.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 bg-white rounded-lg shadow-md space-y-4 max-w-md mx-auto"
    >
      {error && <p className="text-red-600 text-sm">{error}</p>}

      <input
        className="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        className="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
        name="email"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
      />

      <input
        className="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
        name="phone"
        placeholder="Phone (optional)"
        value={form.phone}
        onChange={handleChange}
      />

      <textarea
        className="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
        name="message"
        rows="3"
        placeholder="Message (optional)"
        value={form.message}
        onChange={handleChange}
      />

      <button
        type="submit"
        className="w-full bg-gray-600 text-white p-2 rounded hover:bg-blue-700 transition"
      >
        Save Lead
      </button>
    </form>
  );
};

export default Form;
