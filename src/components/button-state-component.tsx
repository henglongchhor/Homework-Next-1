"use client";

import { useState } from "react";

// Normal variable outside component - this won't trigger re-renders
// and is shared across all instances. Used here for demonstration.
let count = 0;

export default function ButtonStateComponent() {
  function handleClick() {
    count = count + 1;
    console.log("count with normal variable : ", count);
  }
  
  // state
  const [stateCount, setStateCount] = useState<number>(0);
  function stateHandleClick() {
    setStateCount((prev) => prev + 1);
  }

  return (
    <>
      {/* with normal variable */}
      <button 
        className="bg-purple-400 px-8 py-5 m-5" 
        onClick={handleClick}
        type="button"
      >
        Count (Normal): {count}
      </button>

      {/* with state */}
      <button 
        className="bg-amber-400 px-8 py-5 m-5" 
        onClick={stateHandleClick}
        type="button"
      >
        Count (State): {stateCount}
      </button>
    </>
  );
}
