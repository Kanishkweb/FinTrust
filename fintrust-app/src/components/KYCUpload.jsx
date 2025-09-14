import { useState } from "react";

export default function KYCUpload({ onSubmit }) {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(file);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow bg-white rounded">
      <h2 className="text-xl font-bold mb-4">Step 2: Upload KYC Document</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded w-full">
          Submit KYC
        </button>
      </form>
    </div>
  );
}
