import React, { useState, useContext } from "react";
import { WSContext } from "../store/wsContext"; // WSProvider context

const Login = () => {
  const { login, wsReady, loginError } = useContext(WSContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!wsReady) return alert("WebSocket bağlanıyor, lütfen bekleyin...");
    login(username, password);
  };

 
  return (
    <div className="max-w-md mx-auto mt-20 p-4 border rounded">
      <h2 className="text-xl mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-lg px-4 py-2 border transition focus:outline-none focus:ring-2"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg px-4 py-2 border transition focus:outline-none focus:ring-2"
          required
        />
        {loginError && (
          <p className="text-red-500 text-sm">{loginError}</p>
        )}
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded disabled:opacity-50"
          disabled={!wsReady}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
