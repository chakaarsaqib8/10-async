import React, { useState } from "react";
import TextInput from "./components/TextInput";
import SubmitButton from "./components/SubmitButton";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // Async function (API simulation)
  const handleSubmit = async () => {
    setLoading(true);
    setResult("");

    await new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });

    setResult(text);
    setLoading(false);
  };

  return (
    <div className="app">
      <h2>Event & Async Handling</h2>

      <TextInput text={text} setText={setText} />
      <SubmitButton onClick={handleSubmit} />

      <Result loading={loading} result={result} />
    </div>
  );
}

export default App;
