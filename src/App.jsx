import { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {
  const [name, setName] = useState("Chandra Sai Sri");

  return (
    <div className="app">
      <h1>My First React Application</h1>

      <StudentCard name={name} />

      <button onClick={() => setName("React Learner")}>
        Change Name
      </button>
    </div>
  );
}

export default App;