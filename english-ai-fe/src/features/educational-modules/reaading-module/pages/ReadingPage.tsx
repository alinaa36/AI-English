import React, { useState } from "react";
import ReadingCard from "../components/ReadingCard";
import ReadingFilters from "../components/ReadingFilters";
import { Pagination } from "../../../common/components/Pagination";
import { ENGLISH_LEVELS } from "../../../onboarding/constants/level";

const MOCK_DATA = [
  {
    id: 1,
    title: "The Magic of London",
    level: "Elementary",
    category: "Travel",
    snippet:
      "London is the capital city of England. It is a very old city with a rich history",
  },
  {
    id: 2,
    title: "Future of AI",
    level: "Intermediate",
    category: "Technology",
    snippet:
      "Artificial intelligence is changing the way we work and live every single day",
  },
  {
    id: 3,
    title: "Healthy Habits",
    level: "Elementary",
    category: "Lifestyle",
    snippet:
      "Drinking water and sleeping 8 hours a day are the basics of a healthy lifestyle",
  },
  {
    id: 4,
    title: "Space Exploration",
    level: "Advanced",
    category: "Science",
    snippet:
      "The mission to Mars is one of the most ambitious projects in human history",
  },
  {
    id: 5,
    title: "The Mystery of Stonehenge",
    level: "Intermediate",
    category: "History",
    snippet:
      "Stonehenge is a prehistoric monument in England. It consists of a ring of standing stones",
  },
  {
    id: 6,
    title: "Benefits of Meditation",
    level: "Elementary",
    category: "Lifestyle",
    snippet:
      "Meditation can help you reduce stress and improve your concentration during the day",
  },
];

const ReadingPage = () => {
  const levels = ENGLISH_LEVELS.map((level) => level.value);
  const categories = ["Travel", "Technology", "Lifestyle", "Science"];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = MOCK_DATA.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(MOCK_DATA.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#1a0b3b] p-8 text-white font-sans selection:bg-purple-500/30">
      <div className="max-w-6xl mx-auto">
        {/* --- СТИЛІЗОВАНИЙ ЗАГОЛОВОК --- */}
        <header className="mb-14 pt-4">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4 bg-gradient-to-b from-white via-white to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
            Reading Practice
          </h1>
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed tracking-wide max-w-2xl">
            Вдосконалюйте свою англійську через цікаві тексти.
            <span className="text-purple-400/80 font-normal italic block md:inline md:ml-2 text-base md:text-lg">
              Оберіть свій рівень та почніть практику.
            </span>
          </p>
        </header>

        <ReadingFilters
          levels={levels}
          categories={categories}
          onFilterChange={(type, val) => {
            console.log(type, val);
            setCurrentPage(1);
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {currentItems.map((text) => (
            <ReadingCard key={text.id} {...text} />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default ReadingPage;
