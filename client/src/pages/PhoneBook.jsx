import React, { useState, useContext } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import { WSContext } from "../store/WSContext";

export function PhoneBook() {
  const { username, ws, list ,submitHandler} = useContext(WSContext);
  const [editingUser, setEditingUser] = useState(null);

console.log(username)

  const handleFormSubmit = (data) => {
    if (!ws) return alert("WebSocket bağlanıyor, lütfen bekleyin...");
    
       submitHandler(data, editingUser);
       setEditingUser(null);
  };
  const handleEdit = (user) => setEditingUser(user);

  const handleDelete = (id) => {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;

    ws.send(
      JSON.stringify({
        type: "DELETE_USER",
        username,
        payload: [{ id }],
      })
    );
  };

  return (
    <div className="min-h-[70vh] py-10 px-4 max-w-2xl mx-auto">
      <h1 className="text-3xl font-semibold mb-6 text-center">
        Welcome
      </h1>

      <UserForm editingUser={editingUser} onSubmit={handleFormSubmit} />
      <UserList users={list} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
