import React, { useState } from "react";
import { useRouter } from "next/router";

const LinkAccount = () => {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    // Allow only numbers and max 11 digits
    if (/^\d*$/.test(value) && value.length <= 11) {
      setPhone(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.length !== 11) {
      alert("Phone number must be exactly 11 digits.");
      return;
    }
    alert(`Phone number ${phone} submitted!`);
  };

  return (
    <div className="max-w-2xl mx-auto rounded shadow text-white ">
      <h2 className="text-2xl font-bold mb-4 text-center">Link Account</h2>
      <p className="mb-4 text-center">Paste or enter your user account code:</p>

      <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-4">
        <label
          htmlFor="phone-input"
          className="block mb-1 text-sm font-medium text-white"
        >
          Phone number:
        </label>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z"
              />
            </svg>
          </div>
          <input
            type="text"
            id="phone-input"
            value={phone}
            onChange={handleChange}
            placeholder="0334********"
            required
            className="block w-full pl-10 pr-3 py-2 rounded bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <p className="text-sm text-gray-400">
          Enter a phone number in the format 0334******** (11 digits).
        </p>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default LinkAccount;
