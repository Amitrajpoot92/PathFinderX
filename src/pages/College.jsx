 import React, { useState } from "react";

const College = () => {
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchColleges = async () => {
    setLoading(true);

    const prompt = `
    Give me a list of top 5 colleges in ${city}, ${state}. 
    Return ONLY in pure JSON array format. 
    Each object should have:
    - name (string)
    - city (string)
    - state (string)
    - courses (array of strings)
    - rating (number)

    Example:
    [
      {
        "name": "ABC College",
        "city": "Patna",
        "state": "Bihar",
        "courses": ["CSE", "AI & ML"],
        "rating": 4.3
      }
    ]

    Do NOT add extra text, explanation, or markdown. Only JSON array.
    `;

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyA7BqIgfQD0ePH3Owy1b04iXNFSTrel18E",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();

      // Gemini response से text निकालना
      const outputText = data.candidates?.[0]?.content?.parts?.[0]?.text || "[]";

      let parsedColleges = [];
      try {
        // सिर्फ JSON array वाला हिस्सा निकालना
        const jsonMatch = outputText.match(/\[.*\]/s);
        if (jsonMatch) {
          parsedColleges = JSON.parse(jsonMatch[0]);
        }
      } catch (err) {
        console.error("Parsing error:", err);
      }

      setColleges(parsedColleges);
    } catch (error) {
      console.error("Error fetching colleges:", error);
    }

    setLoading(false);
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-bold mb-4">Find Colleges</h2>

      {/* Input Section */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={fetchColleges}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      {/* Colleges Output */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {colleges.length > 0 ? (
          colleges.map((college, index) => (
            <div key={index} className="border p-4 rounded shadow">
              <h3 className="font-bold text-lg">{college.name}</h3>
              <p>
                {college.city}, {college.state}
              </p>
              <p>
                Courses:{" "}
                {college.courses && college.courses.length > 0
                  ? college.courses.join(", ")
                  : "N/A"}
              </p>
              <p>Rating: ⭐{college.rating || "N/A"}</p>
            </div>
          ))
        ) : (
          !loading && <p>No colleges found</p>
        )}
      </div>
    </div>
  );
};

export default College;
