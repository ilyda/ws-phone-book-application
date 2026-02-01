import React from "react";

const Navbar = (online) => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className=" mx-auto px-4 py-4 flex items-center justify-between">
        
        <h1 className="text-xl font-semibold tracking-wide text-gray-800 cursor-pointer">
          📱 Phone Book
        </h1>

        <span className="text-sm text-gray-500 hidden sm:block">
          Realtime Contacts
        </span>
<p>
  Status:{" "}
  <span
    className={
      online ? "text-green-600 font-semibold" : "text-red-600 font-semibold"
    }
  >
    {online ? "Online" : "Offline"}
  </span>
</p>

      </div>
    </nav>
  );
};

export default Navbar;
