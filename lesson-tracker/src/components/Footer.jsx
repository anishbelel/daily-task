import React from "react";

export default function Footer({ text, setText, onAdd }) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-black shadow-inner p-4">
      <div className="flex items-center gap-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write what you learned today..."
          className="flex-grow border rounded-lg p-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500  bg-green-400"
        />
        <button
          onClick={onAdd}
          className="bg-blue-600 text-white px-4 py-2 h-fit rounded-lg hover:bg-blue-700"
        >
          Add
        </button>
      </div>
    </footer>
  );
}
