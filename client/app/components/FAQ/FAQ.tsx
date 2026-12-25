"use client";

import { styles } from "@/app/styles/style";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import React, { useState } from "react";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";

const FAQ = () => {
  const { data } = useGetHeroDataQuery("FAQ");

  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const questions = data?.layout?.faq || [];

  const toggleQuestion = (id: string) => {
    setActiveQuestion((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-[92%] 800px:w-[80%] m-auto py-16">
      <h1 className={`${styles.title} text-center 800px:text-[40px]`}>
        Frequently Asked Questions (FAQ)
      </h1>

      <div className="mt-12">

        {questions.map((q: any) => {
          const isOpen = activeQuestion === q._id;

          return (
            <div
              key={q._id}
              className="border-b border-gray-200 dark:border-gray-700 py-6"
            >
              {/* Question */}
              <button
                onClick={() => toggleQuestion(q._id)}
                className="flex justify-between items-center w-full text-left"
              >
                <span className="font-medium text-dark dark:text-light text-[16px] 800px:text-[18px]">
                  {q.question}
                </span>

                {isOpen ? (
                  <RemoveIcon className="text-dark dark:text-light" />
                ) : (
                  <AddIcon className="text-dark dark:text-light" />
                )}
              </button>

              {/* Answer */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100 mt-3"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-[15px] leading-relaxed text-gray-600 dark:text-gray-300 font-Poppins">
                    {q.answer}
                  </p>
                </div>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default FAQ;
