import { useState } from "react";
import "./App.css";

export default function App() {
  const [votes, setVotes] = useState({ A: 0, B: 0, C: 0 });
  const [page, setPage] = useState("voting"); // "voting" or "results"

  const totalVotes = votes.A + votes.B + votes.C;
  const leadingCandidate =
    totalVotes === 0
      ? "None"
      : Object.keys(votes).reduce((a, b) =>
          votes[a] > votes[b] ? a : b
        );

  const handleVote = (candidate) => {
    setVotes((prev) => ({ ...prev, [candidate]: prev[candidate] + 1 }));
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <a
          href="#"
          className={page === "voting" ? "active" : ""}
          onClick={() => setPage("voting")}
        >
          Voting
        </a>
        <a
          href="#"
          className={page === "results" ? "active" : ""}
          onClick={() => setPage("results")}
        >
          Results
        </a>
      </nav>

      {page === "voting" && (
        <div>
          <h2 className="page-title">🗳️ Voting Page</h2>
          <div className="candidate-card">
            <h3>Candidate A</h3>
            <p>Votes: {votes.A}</p>
            <button className="vote-btn" onClick={() => handleVote("A")}>
              Vote
            </button>
          </div>
          <div className="candidate-card">
            <h3>Candidate B</h3>
            <p>Votes: {votes.B}</p>
            <button className="vote-btn" onClick={() => handleVote("B")}>
              Vote
            </button>
          </div>
          <div className="candidate-card">
            <h3>Candidate C</h3>
            <p>Votes: {votes.C}</p>
            <button className="vote-btn" onClick={() => handleVote("C")}>
              Vote
            </button>
          </div>
        </div>
      )}

      {page === "results" && (
        <div className="results">
          <h2 className="page-title">📊 Results Page</h2>
          <p>Candidate A: {votes.A} votes</p>
          <p>Candidate B: {votes.B} votes</p>
          <p>Candidate C: {votes.C} votes</p>
          <p>
            <strong>Total Votes: {totalVotes}</strong>
          </p>
          <p className="leading">
            ⭐ Leading Candidate: {leadingCandidate}
          </p>
        </div>
      )}
    </div>
  );
}
