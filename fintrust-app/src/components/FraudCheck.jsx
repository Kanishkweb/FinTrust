export default function FraudCheck({ fraudResult }) {
  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow bg-white rounded">
      <h2 className="text-xl font-bold mb-4">Step 3: Fraud Check</h2>
      {fraudResult ? (
        <div>
          <p>SIM Swap: {fraudResult.simSwap ? "⚠️ Recent Swap" : "✅ Safe"}</p>
          <p>Location: {fraudResult.locationMatch ? "✅ Verified" : "⚠️ Mismatch"}</p>
          <p>KYC: {fraudResult.kycValid ? "✅ Valid" : "❌ Invalid"}</p>
        </div>
      ) : (
        <p>No fraud check done yet.</p>
      )}
    </div>
  );
}
