import { useState } from "react";

export default function Main() {
  // Counter
  const [count, setCount] = useState(7);

  // Hidden / Show
  const [show, setShow] = useState(true);

  // Input Change
  const [text, setText] = useState("Cristiano Rona");

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      {/* Counter */}
      <div style={{ marginBottom: "40px" }}>
        <h2>Counter</h2>
        <button
          style={{
            padding: "8px 16px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#e5e5e5",
          }}
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
        <span style={{ fontSize: "20px", margin: "0 20px" }}>{count}</span>
        <button
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            background: "#e5e5e5",
          }}
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
      </div>

      <hr />

      {/* Hidden Component */}
      <div style={{ margin: "30px 0" }}>
        <h2>Hidden Component</h2>
        <button
          style={{
            padding: "8px 16px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "none",
            background: "black",
            color: "white",
          }}
          onClick={() => setShow(false)}
        >
          Hidden
        </button>
        <button
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            background: "#4f7cff",
            color: "white",
          }}
          onClick={() => setShow(true)}
        >
          Show
        </button>

        {show && (
          <div style={{ marginTop: "20px" }}>
            <p>Hello my name is marslikbola</p>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNkchLSUjjrimWGmCtcYx13pZaH40I4bfteQ&s"
              alt="marslikbola"
              style={{ width: "250px", borderRadius: "10px" }}
            />
          </div>
        )}
      </div>

      <hr />

      {/* Input Change */}
      <div style={{ marginTop: "30px" }}>
        <h2>Input Change</h2>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: "1px solid gray",
          }}
        />
        <p style={{ marginTop: "10px" }}>
          <strong>Your Text:</strong> {text}
        </p>
      </div>
    </div>
  );
}
