import React from "react";

const UserList = ({ users, onEdit, onDelete }) => {
  if (!users || users.length === 0) {
    return <p className="text-center text-gray-400 py-10">No users yet 👀</p>;
  }

  return (
    <div className="space-y-3">
      {users.map((user,index) => (
        <div
        key={user.id || index}
          className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition"
        >
          <div>
            <p className="font-semibold text-gray-800">{user.name}</p>
            {user.phone && <p className="text-sm text-gray-500">{user.phone}</p>}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onEdit(user)}
              className="text-blue-600 hover:text-blue-800"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
