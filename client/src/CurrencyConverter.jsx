import { useState } from "react";
import axios from "axios";

function CurrencyConverter() {
  const [usd, setUsd] = useState("");
  const [inr, setInr] = useState(null);
  const [loading, setLoading] = useState(false);

  const convertCurrency = async () => {
    if (!usd) return;
    setLoading(true);
    try {
      const res = await axios.get("https://open.er-api.com/v6/latest/USD");
      const rate = res.data.rates.INR;
      setInr((usd * rate).toFixed(2));
    } catch {
      alert("Error fetching live conversion rates");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
      <h2 className="text-2xl font-semibold text-green-600 mb-4 text-center">💱 USD → INR</h2>
      <input
        type="number"
        className="border rounded-lg px-3 py-2 w-full mb-3 focus:ring-2 focus:ring-green-400"
        placeholder="Enter USD amount"
        value={usd}
        onChange={(e) => setUsd(e.target.value)}
      />
      <button
        onClick={convertCurrency}
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition w-full"
      >
        {loading ? "Converting..." : "Convert"}
      </button>

      {inr && (
        <p className="mt-4 text-xl font-semibold text-gray-700 animate-fadeIn">
          ₹ {inr} INR
        </p>
      )}
    </div>
  );
}

export default CurrencyConverter;
