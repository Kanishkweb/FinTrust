import { useState } from "react";

export default function OnboardingForm({ onVerify }) {
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onVerify(phone); // Pass number to parent
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow bg-white rounded">
      <h2 className="text-xl font-bold mb-4">Step 1: Verify Mobile Number</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Enter mobile number" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <button
          type="submit"
          className="bg-blue-500  px-4 py-2 rounded w-full"
        >
          Verify
        </button>
      </form>
    </div>
  );
}
