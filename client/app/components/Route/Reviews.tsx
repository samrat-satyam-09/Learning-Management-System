import { styles } from "@/app/styles/style";
import Image from "next/image";
import React from "react";
import ReviewCard from "../../components/Review/ReviewCard";

type Props = {};

export const reviews = [
  {
    name: "John Doe",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    profession: "Software Engineer",
    comment:
      "Great course! The React concepts were explained very clearly and helped me improve my projects.",
  },
  {
    name: "Sophia Williams",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    profession: "UI/UX Designer",
    comment:
      "Loved the UI design section. The practical examples made it easy to understand modern design patterns.",
  },
  {
    name: "Michael Brown",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    profession: "Frontend Developer",
    comment:
      "The Tailwind CSS lessons were extremely helpful. I can now build responsive layouts much faster.",
  },
  {
    name: "Emma Johnson",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    profession: "Web Developer",
    comment:
      "Amazing explanation of JavaScript fundamentals. Perfect for beginners and intermediate learners.",
  },
  {
    name: "Daniel Martinez",
    avatar: "https://randomuser.me/api/portraits/men/71.jpg",
    profession: "Full Stack Developer",
    comment:
      "The backend API section with Node.js and Express was very practical and easy to follow.",
  },
  {
    name: "Olivia Taylor",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    profession: "Product Manager",
    comment:
      "Great overview of modern development workflows. Helped me understand how engineering teams operate.",
  },
  {
    name: "James Anderson",
    avatar: "https://randomuser.me/api/portraits/men/47.jpg",
    profession: "Mobile App Developer",
    comment:
      "Really liked the project-based approach. Building real apps made the learning experience powerful.",
  },
  {
    name: "Isabella Thomas",
    avatar: "https://randomuser.me/api/portraits/women/33.jpg",
    profession: "Computer Science Student",
    comment:
      "The course structure is well organized and easy to follow even if you are new to programming.",
  },
  {
    name: "William Jackson",
    avatar: "https://randomuser.me/api/portraits/men/55.jpg",
    profession: "Backend Engineer",
    comment:
      "The database and MongoDB lessons were very clear and helped me understand data modeling better.",
  },
  {
    name: "Ava White",
    avatar: "https://randomuser.me/api/portraits/women/18.jpg",
    profession: "Software Developer",
    comment:
      "Excellent course! The instructor explains complex topics in a simple and engaging way.",
  },
];

const Reviews = (props: Props) => {
  return (
    <div className="w-[92%] 400px:w-[90%] 800px:w-[88%] 1100px:w-[85%] 1300px:w-[82%] 1500px:w-[78%] m-auto py-12 900px:py-16">
      {/* Hero Section */}
      <div className="w-full flex flex-col 900px:flex-row items-center gap-10 1100px:gap-14">
        {/* Image Section */}
        <div className="w-full 900px:w-[50%] flex justify-center relative">
          {/* background glow */}
          <div className="absolute w-[70%] h-[70%] max-w-[450px] max-h-[450px] bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-20 blur-3xl rounded-full"></div>

          {/* image card */}
          <div className="relative bg-white/10 dark:bg-white/5 backdrop-blur-lg p-4 600px:p-5 900px:p-6 rounded-3xl shadow-2xl border border-white/20 w-full max-w-[650px]">
            {/* TOP moving rating */}
            <div className="absolute -top-3 left-0 w-full flex justify-center pointer-events-none">
              <div className="animate-move-lr bg-white dark:bg-black px-3 py-1 rounded-full shadow text-xs 600px:text-sm font-semibold">
                ⭐ 4.5 Rating
              </div>
            </div>

            <Image
              src="/assets/LMSbusinessImg.webp"
              alt="students learning"
              width={800}
              height={800}
              className="w-full h-auto object-contain rounded-xl"
              priority
            />

            {/* BOTTOM moving students */}
            <div className="absolute -bottom-3 left-0 w-full flex justify-center pointer-events-none">
              <div className="animate-move-rl bg-white dark:bg-black px-3 py-1 rounded-full shadow text-xs 600px:text-sm font-semibold">
                🎓 5K+ Students
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full 900px:w-[50%] mt-8 900px:mt-0">
          <h3
            className={`${styles.title} text-[26px] 600px:text-[30px] 800px:text-[34px] 1100px:text-[38px] 1300px:text-[42px] leading-[1.3]`}
          >
            Our Students are{" "}
            <span className="dark:text-Pink !Text-shadow font-extrabold">
              Our Strength
            </span>
            <br />
            See What They Say About Their Learning Journey
          </h3>

          <p
            className={`${styles.label} text-[14px] 600px:text-[15px] 900px:text-[16px] leading-[1.8] mt-5 text-gray-600 dark:text-gray-300`}
          >
            Join thousands of learners who have transformed their careers
            through our industry-focused courses. From beginners to
            professionals, our students build real-world projects, gain
            practical skills, and grow confidently in modern technologies.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 700px:grid-cols-3 gap-4 900px:gap-5 mt-7">
            <div className="p-4 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-lg transition text-center">
              <h4 className="text-lg 900px:text-xl font-bold">4.5 ⭐</h4>
              <p className="text-xs 900px:text-sm text-gray-500">
                Average Rating
              </p>
            </div>

            <div className="p-4 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-lg transition text-center">
              <h4 className="text-lg 900px:text-xl font-bold">5K+</h4>
              <p className="text-xs 900px:text-sm text-gray-500">
                Active Students
              </p>
            </div>

            <div className="p-4 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-lg transition text-center col-span-2 700px:col-span-1">
              <h4 className="text-lg 900px:text-xl font-bold">13+</h4>
              <p className="text-xs 900px:text-sm text-gray-500">
                Professional Courses
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* spacing */}
      <div className="h-14 900px:h-20"></div>

      {/* Reviews */}
      <div className="grid grid-cols-1 600px:grid-cols-2 1000px:grid-cols-2 1200px:grid-cols-2 gap-6 1100px:gap-7 mb-14">
        {reviews &&
          reviews.map((item: any, index: number) => (
            <ReviewCard item={item} key={index} />
          ))}
      </div>
    </div>
  );
};

export default Reviews;
