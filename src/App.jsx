import { useState } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [view, setView] = useState("summary");

  // Mock data (replace later with backend fetch)
  const sampleResult = {
    term: "Aspirin",
    definition:
      "Hypertension, also known as high blood pressure, is a long-term medical condition in which blood pressure in the arteries is persistently elevated. It is a major risk factor for cardiovascular disease, stroke, and kidney disease.",
    synonyms: ["High Blood Pressure", "HTN", "Arterial Hypertension"],
    fhir: {
      resourceType: "Condition",
      code: {
        coding: [
          { system: "http://namaste.codes", code: "AY-001", display: "Aspirin" },
          { system: "http://id.who.int/icd", code: "RA01", display: "Hypertension" },
        ],
      },
    },
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setResult(sampleResult);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex flex-col items-center flex-1 p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 mt-6">
          Medical Term Translation
        </h2>
        <p className="text-gray-600 mb-6 text-center max-w-xl">
          Convert medical terminology into standardized FHIR-compliant JSON
          format for healthcare systems integration
        </p>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="w-full max-w-lg flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Search medical term..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
          >
            Search
          </button>
        </form>

        {/* Result card */}
        {result && (
          <div className="mt-8 w-full max-w-lg bg-white shadow-md rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {result.term}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setView("summary")}
                  className={`px-3 py-1 rounded-md text-sm ${
                    view === "summary"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  Summary
                </button>
                <button
                  onClick={() => setView("json")}
                  className={`px-3 py-1 rounded-md text-sm ${
                    view === "json"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  FHIR JSON
                </button>
              </div>
            </div>

            {view === "summary" ? (
              <>
                <p className="text-gray-700 mb-4">{result.definition}</p>
                <div className="flex flex-wrap gap-2">
                  {result.synonyms.map((s, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm bg-gray-100 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <pre className="bg-gray-900 text-green-400 text-sm p-4 rounded-lg overflow-x-auto">
                {JSON.stringify(result.fhir, null, 2)}
              </pre>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
