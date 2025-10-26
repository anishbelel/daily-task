import React from "react";

export default function Header({ onAdd }) {
  return (
    <header className="flex justify-between items-center bg-gradient-to-r from-red-50 via-red-200 to-red-400 shadow p-4 sticky top-0 z-10">
      <h1 className="text-xl font-bold underline">Lesson Tracker</h1>
      <button
        onClick={onAdd}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Add
      </button>
    </header>
  );
}
