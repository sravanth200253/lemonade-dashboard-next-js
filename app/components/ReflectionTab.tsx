"use client";

import { motion } from "framer-motion";

const skills = [
  "Content Creation",
  "Editing",
  "Analytics",
  "Marketing",
  "Branding",
  "Money Management",
  "Critical Thinking",
  "Creativity",
  "Communication",
  "Planning & Organisation",
  "Problem Solving",
  "Research Skills",
];

type Props = {
  goToNextTab: () => void;
};

export default function ReflectionTab({ goToNextTab }: Props) {

  return (
    <div className="mt-7 space-y-7">

      {/* REFLECTION CARDS */}
      <div className="grid gap-2 md:grid-cols-2">

        {[
          {
            emoji: "🌟",
            title: "What I'm most proud of",
            placeholder:
              "Describe your biggest win from this theme...",
          },

          {
            emoji: "⛰️",
            title: "What was most challenging",
            placeholder:
              "What was the hardest part? Why?",
          },

          {
            emoji: "🔄",
            title: "What I'd do differently",
            placeholder:
              "If you could start over, what would you change?",
          },

          {
            emoji: "💡",
            title: "Key lesson learned",
            placeholder:
              "What's the most important thing this theme taught you?",
          },
        ].map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ y: -2 }}
            className="
              overflow-hidden
              rounded-2xl
              border border-white/10
              bg-[#0f1728]
            "
          >

            {/* HEADER */}
            <div className="
              flex items-center gap-3
              border-b border-white/10
              bg-[#151B2D]
              px-5 py-4
            ">

              <span className="text-lg">
                {card.emoji}
              </span>

              <h2 className="
                text-sm
                font-bold
                text-white
              ">
                {card.title}
              </h2>
            </div>

            {/* BODY */}
            <div className="p-4">

              <textarea
                placeholder={card.placeholder}
                className="
                  min-h-[120px]
                  w-full
                  resize-none
                  rounded-xl
                  border border-white/10
                  bg-[#111827]
                  p-4
                  text-sm
                  text-white
                  outline-none
                  transition-all
                  placeholder:text-[#667085]
                  focus:border-orange-500/40
                "
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* SKILLS */}
      <div>

        <h2 className="
          mb-4
          text-sm
          font-extrabold
          uppercase
          tracking-[1px]
          text-[#667085]
        ">
          ✅ Skills I Developed
        </h2>

        <div className="grid gap-3 md:grid-cols-3">

          {skills.map((skill) => (
            <label
              key={skill}
              className="
                flex items-center gap-3
                rounded-xl
                border border-white/10
                bg-[#111827]
                px-4 py-3
                text-sm
                font-medium
                text-[#D0D5DD]
                transition-all
                hover:border-orange-500/30
              "
            >

              <input
                type="checkbox"
                className="
                  h-4 w-4
                  rounded
                  border-white/20
                  bg-transparent
                "
              />

              {skill}
            </label>
          ))}
        </div>
      </div>

      {/* BUTTON */}
      <button className="
        rounded-xl
        bg-orange-500
        px-7 py-4
        text-sm
        font-bold
        text-white
        shadow-lg shadow-orange-500/20
        transition-all
        hover:scale-[1.02]
      " onClick={goToNextTab}>
        Continue to Parent Review →
      </button>

    </div>
  );
}