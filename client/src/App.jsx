import "./index.css";
import WeatherModule from "./WeatherModule";
import CurrencyConverter from "./CurrencyConverter";
import QuoteGenerator from "./QuoteGenerator";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-linear-to-br from-indigo-100 via-blue-50 to-white text-gray-800 p-6">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-blue-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent drop-shadow-sm">
          🌍 InfoHub Dashboard
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          One-stop hub for <span className="font-semibold text-blue-700">Weather</span> •{" "}
          <span className="font-semibold text-green-600">Currency</span> •{" "}
          <span className="font-semibold text-purple-600">Inspiration</span>
        </p>
      </header>

      {/* Main Dashboard */}
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        <WeatherModule />
        <CurrencyConverter />
        <QuoteGenerator />
      </main>

      {/* Smart Summary Section */}
      <section className="mt-8 bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-inner text-center text-gray-700 text-sm w-full max-w-3xl animate-fadeIn">
        <p>
          💡 <span className="font-medium text-blue-700">Tip:</span> Stay curious, explore data, and keep iterating — every click reveals new insights.
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-10 text-gray-500 text-sm text-center">
        © 2025 <span className="font-semibold text-blue-700">InfoHub</span> | Built by{" "}
        <span className="text-purple-700 font-semibold">Nikitha Gundala</span> with 💙{" "}
        <span className="font-medium">React + TailwindCSS</span>
      </footer>
    </div>
  );
}

export default App;
