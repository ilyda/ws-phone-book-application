import React, { useContext, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import { PhoneBook } from "./pages/PhoneBook";
import Login from "./components/Login";
import { WSContext } from "./store/wsContext";

const App = () => {
  const { wsReady, isOnline, username, onlineUsers, login, ws } = useContext(WSContext);
useEffect(() => {
  const savedUser = localStorage.getItem("username");

  if (savedUser && wsReady) {
    ws.send(JSON.stringify({
      type: "LOGIN_RESTORE",
      username: savedUser
    }));
  }

}, [wsReady]);

  if (!wsReady) return <div>Connecting...</div>;
  return (
    <div>
      <Navbar online={isOnline} />
      <Routes>
        <Route
          path="/"
          element={
             localStorage.getItem("username") ? (
              <PhoneBook
                username={username}
                ws={ws}
                onlineUsers={onlineUsers}
                isOnline={isOnline}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/login" element={<Login onLogin={login} wsReady={wsReady} />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
