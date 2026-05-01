
import { useState } from "react";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const runAnalysis = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ transcript })
      });

      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      alert("Error running analysis");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Trinethra Supervisor Feedback Analyzer</h1>

      <p className="note">
        AI-generated draft. Psychology intern review required before finalizing.
      </p>

      <textarea
        placeholder="Paste supervisor transcript..."
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
      />

      <button onClick={runAnalysis} disabled={loading}>
        {loading ? "Analyzing..." : "Run Analysis"}
      </button>

      {analysis && (
        <div className="results">
          <section className="card">
            <h2>Suggested Score</h2>
            <p><strong>{analysis.score?.value}</strong> — {analysis.score?.label}</p>
            <p>{analysis.score?.justification}</p>
            <p><strong>Confidence:</strong> {analysis.score?.confidence}</p>
          </section>

          <section className="card">
            <h2>Extracted Evidence</h2>
            {analysis.evidence?.map((e, i) => (
              <div key={i} className="evidence">
                <p><strong>Quote:</strong> "{e.quote}"</p>
                <p><strong>Signal:</strong> {e.signal}</p>
                <p><strong>Dimension:</strong> {e.dimension}</p>
                <p>{e.interpretation}</p>
              </div>
            ))}
          </section>

          <section className="card">
            <h2>KPI Mapping</h2>
            {analysis.kpiMapping?.map((k, i) => (
              <div key={i}>
                <p><strong>{k.kpi}</strong></p>
                <p>{k.evidence}</p>
                <p>Type: {k.systemOrPersonal}</p>
              </div>
            ))}
          </section>

          <section className="card">
            <h2>Gap Analysis</h2>
            {analysis.gaps?.map((g, i) => (
              <div key={i}>
                <p><strong>{g.dimension}</strong></p>
                <p>{g.detail}</p>
              </div>
            ))}
          </section>

          <section className="card">
            <h2>Follow-up Questions</h2>
            {analysis.followUpQuestions?.map((q, i) => (
              <div key={i}>
                <p><strong>{q.question}</strong></p>
                <p>Gap: {q.targetGap}</p>
                <p>{q.lookingFor}</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
