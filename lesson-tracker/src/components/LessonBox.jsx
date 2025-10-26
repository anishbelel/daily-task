import React from "react";

export default function LessonBox({ text, onDelete }) {
  return (
    <div className="bg-white p-4 m-4 rounded-xl shadow relative break-words">
      <button
        onClick={onDelete}
        className="absolute top-2 right-2 text-red-600 hover:text-red-800"
      >
        ✕
      </button>
      <p className="font-sans">{text}</p>
    </div>
  );
}
