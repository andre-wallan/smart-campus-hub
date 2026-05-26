"use client";

import { useState } from "react";

export default function Login() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="p-10">
      {!loggedIn ? (
        <button
          onClick={() => setLoggedIn(true)}
          className="bg-blue-600 text-white p-3"
        >
          Login
        </button>
      ) : (
        <h1>Welcome Student 🎓</h1>
      )}
    </div>
  );
}