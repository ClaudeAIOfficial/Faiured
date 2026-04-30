import React, { useState } from "react";

function checkSuspiciousInput(value) {
  const input = value.trim();
  const lower = input.toLowerCase();
  const warnings = [];

  if (!input) return { level: "EMPTY", warnings: ["Nothing entered"] };

  if (input.includes("http://")) warnings.push("Unsafe link");
  if (lower.includes("free") || lower.includes("profit")) warnings.push("Scam wording");
  if (lower.includes("wallet") || lower.includes("seed")) warnings.push("Sensitive request");

  if (warnings.length >= 2) return { level: "HIGH RISK", warnings };
  if (warnings.length === 1) return { level: "SUSPICIOUS", warnings };
  return { level: "CLEAR", warnings: ["No obvious issues"] };
}

export default function App() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);

  return (
    <div style={{color:"white",padding:"40px",fontFamily:"Arial",background:"black",minHeight:"100vh"}}>
      <h1 style={{fontSize:"48px",marginBottom:"20px"}}>
        THE WORLD<br/>IS LYING<br/>TO YOU
      </h1>

      <input
        value={value}
        onChange={(e)=>setValue(e.target.value)}
        placeholder="Paste link or message"
        style={{width:"100%",padding:"12px",marginTop:"20px"}}
      />

      <button onClick={()=>setResult(checkSuspiciousInput(value))} style={{marginTop:"10px",padding:"10px",width:"100%"}}>
        Check
      </button>

      {result && (
        <div style={{marginTop:"20px",border:"1px solid gray",padding:"15px"}}>
          <h3>{result.level}</h3>
          {result.warnings.map(w => <p key={w}>- {w}</p>)}
        </div>
      )}
    </div>
  );
}