import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LessonBox from "./components/LessonBox";
import { db } from "../firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

export default function App() {
  const [lessons, setLessons] = useState([]);
  const [text, setText] = useState("");

  const lessonsRef = collection(db, "lessons");

  // Fetch lessons
  useEffect(() => {
    const fetchLessons = async () => {
      const q = query(lessonsRef, orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      //console.log("Fetched lessons:", data);
      setLessons(data);
    };
    fetchLessons();
  }, []);

  // Add lesson
  const handleAdd = async () => {
    if (text.trim() === "") return;

    const newLesson = { text, timestamp: serverTimestamp() };
    const docRef = await addDoc(lessonsRef, newLesson);
    setLessons([{ id: docRef.id, text }, ...lessons]);
    setText("");
  };

  // Delete lesson
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "lessons", id));
    setLessons(lessons.filter((lesson) => lesson.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAdd={handleAdd} />

      <main className="flex-1 grid grid-cols-1 sm:grid-cols-2 p-5 pb-30 bg-gradient-to-r from-blue-300 via-green-200 to-yellow-400">
        {lessons.length === 0 ? (
          <p className="text-gray-500 text-center col-span-2 mt-8">
            No lessons yet. Start writing below.
          </p>
        ) : (
          lessons.map((lesson) => (
            <LessonBox
              key={lesson.id}
              text={lesson.text}
              onDelete={() => handleDelete(lesson.id)}
            />
          ))
        )}
      </main>

      <Footer text={text} setText={setText} onAdd={handleAdd} />
    </div>
  );
}
