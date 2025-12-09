// src/pages/VideoCourse.jsx yoki src/components/VideoCourse.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiPlayCircle } from "react-icons/fi";

// Kurslar
const courses = [
  { id: 1, title: "Nuxt 3 + TypeScript – Jira Clone", isFree: false },
  { id: 2, title: "React 18 + Firebase – E-commerce", isFree: false },
  { id: 3, title: "HTML + CSS – Noldan Professionalgacha", isFree: true },
];

// Video darslar
const videoLessons = {
  1: [
    { id: 1, title: "1-dars: Kirish va loyiha setup", url: "https://www.youtube.com/embed/6d2ead0_IiM", duration: "15:20" },
    { id: 2, title: "2-dars: Nuxt 3 + TypeScript", url: "https://www.youtube.com/embed/3kV7v_7f8k0", duration: "22:10" },
    { id: 3, title: "3-dars: Pinia store yaratish", url: "https://www.youtube.com/embed/9rL9Z8Z9Z8Y", duration: "28:45" },
    { id: 4, title: "4-dars: Prisma va PostgreSQL", url: "https://www.youtube.com/embed/X5V1O1m2n3P", duration: "32:15" },
    { id: 5, title: "5-dars: Login/Register (JWT)", url: "https://www.youtube.com/embed/Z1a2b3c4d5E", duration: "38:50" },
  ],
  2: [
    { id: 1, title: "1-dars: Vite + React loyiha", url: "https://www.youtube.com/embed/5Xb4e8L9m0N", duration: "18:30" },
    { id: 2, title: "2-dars: Firebase ulash", url: "https://www.youtube.com/embed/7k9L2m3n4oP", duration: "21:15" },
    { id: 3, title: "3-dars: Auth tizimi", url: "https://www.youtube.com/embed/8j1k2l3m4n5O", duration: "35:40" },
  ],
  3: [
    { id: 1, title: "1-dars: HTML nima?", url: "https://www.youtube.com/embed/jfKfPfyJRdk", duration: "14:20" },
    { id: 2, title: "2-dars: CSS ga kirish", url: "https://www.youtube.com/embed/lI1oQv2x2xU", duration: "19:40" },
    { id: 3, title: "3-dars: Box Model", url: "https://www.youtube.com/embed/5R2v8e9r3vT", duration: "23:15" },
    { id: 4, title: "4-dars: Flexbox", url: "https://www.youtube.com/embed/fYq5PXgSsbY", duration: "31:45" },
    { id: 5, title: "5-dars: Grid", url: "https://www.youtube.com/embed/7kVeCqQCxlk", duration: "29:50" },
  ],
};

export default function VideoCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === Number(id));
  const lessons = videoLessons[id] || [];

  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    if (!course) return;

    const myCourses = JSON.parse(localStorage.getItem("myCourses") || "[]");
    const allowed = myCourses.includes(Number(id)) || course.isFree;

    setIsAllowed(allowed);

    if (allowed && lessons.length > 0) {
      setSelectedVideo(lessons[0]);
    }
  }, [id, course]);

  // Ruxsat yo‘q bo‘lsa
  if (!course || !isAllowed) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center flex-col gap-6 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-red-500">
          {course ? "Kurs hali sotib olinmagan!" : "Kurs topilmadi"}
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition text-base sm:text-lg"
        >
          Orqaga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-3 py-4 sm:px-4 sm:py-6 max-w-6xl">

        {/* Orqaga */}

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 sm:mb-8 text-sm sm:text-base"
        >
          <FiArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          Orqaga
        </button>

        {/* Title */}

        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6 sm:mb-10 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent leading-tight">
          {course.title}
        </h1>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">

          {/* VIDEO PLAYER */}
          <div className="lg:col-span-2">
            {selectedVideo ? (
              <div className="bg-black rounded-xl sm:rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src={selectedVideo.url}
                  title={selectedVideo.title}
                  className="w-full aspect-video"
                  allowFullScreen
                ></iframe>

                <div className="p-4 sm:p-6 bg-gray-800">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                    {selectedVideo.title}
                  </h2>
                  <p className="text-gray-400 mt-1 text-sm sm:text-base">
                    {selectedVideo.duration}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800 rounded-xl aspect-video flex items-center justify-center text-lg sm:text-2xl">
                Video tanlang
              </div>
            )}
          </div>

          {/* LESSONS */}

          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4">
              Darslar ro'yxati
            </h2>

            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => setSelectedVideo(lesson)}
                className={`p-3 sm:p-4 md:p-5 rounded-xl cursor-pointer transition-all transform hover:scale-[1.02] shadow-lg ${selectedVideo?.id === lesson.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                    : "bg-gray-800 hover:bg-gray-700"
                  }`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <FiPlayCircle className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-green-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base md:text-lg">
                      {lesson.title}
                    </h3>
                    <p className="text-xs sm:text-sm opacity-80">
                      {lesson.duration}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
