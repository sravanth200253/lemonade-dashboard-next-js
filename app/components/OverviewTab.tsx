"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  Pin,
  Zap,
  Clock3,
} from "lucide-react";

type Props = {
  goToNextTab: () => void;
};

export default function OverviewTab({
  goToNextTab,
}: Props) {
  return (
    <div className="mt-5 space-y-5">

      {/* TOP GRID */}
      <div className="grid gap-2.5 md:grid-cols-2">

        {/* CARD 1 */}
        <motion.div
          whileHover={{ y: -2 }}
          className="
            rounded-xl
            border border-white/10
            bg-[#0f1728]
            p-3.5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-10 w-10 items-center justify-center
                rounded-lg
                bg-pink-500/10
                text-pink-400
              "
            >
              <Pin size={18} />
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[1px]
                  text-[#667085]
                "
              >
                Category
              </p>

              <h3 className="text-base font-bold text-white">
                Digital
              </h3>
            </div>

          </div>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          whileHover={{ y: -2 }}
          className="
            rounded-xl
            border border-white/10
            bg-[#0f1728]
            p-3.5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-10 w-10 items-center justify-center
                rounded-lg
                bg-orange-500/10
                text-orange-400
              "
            >
              <Zap size={18} />
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[1px]
                  text-[#667085]
                "
              >
                XP Reward
              </p>

              <h3 className="text-base font-bold text-yellow-400">
                +135 XP
              </h3>
            </div>

          </div>
        </motion.div>

        {/* CARD 3 */}
        <motion.div
          whileHover={{ y: -2 }}
          className="
            rounded-xl
            border border-white/10
            bg-[#0f1728]
            p-3.5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-10 w-10 items-center justify-center
                rounded-lg
                bg-blue-500/10
                text-blue-400
              "
            >
              <Rocket size={18} />
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[1px]
                  text-[#667085]
                "
              >
                Activities
              </p>

              <h3 className="text-base font-bold text-white">
                3 Activities + 1 Challenge
              </h3>
            </div>

          </div>
        </motion.div>

        {/* CARD 4 */}
        <motion.div
          whileHover={{ y: -2 }}
          className="
            rounded-xl
            border border-white/10
            bg-[#0f1728]
            p-3.5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-10 w-10 items-center justify-center
                rounded-lg
                bg-purple-500/10
                text-purple-400
              "
            >
              <Clock3 size={18} />
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[1px]
                  text-[#667085]
                "
              >
                Est. Time
              </p>

              <h3 className="text-base font-bold text-white">
                45–60 mins
              </h3>
            </div>

          </div>
        </motion.div>

      </div>

      {/* SKILLS */}
      <div>

        <h2
          className="
            mb-3
            text-xs
            font-extrabold
            uppercase
            tracking-[1px]
            text-[#667085]
          "
        >
          Skills You'll Develop
        </h2>

        <div className="flex flex-wrap gap-1.5">

          {[
            "Content Creation",
            "Editing",
            "Analytics",
            "Marketing",
            "Branding",
          ].map((skill) => (
            <div
              key={skill}
              className="
                flex items-center gap-2
                rounded-lg
                border border-white/10
                bg-[#111827]
                px-2.5 py-1.5
                text-[12px]
                font-medium
                text-[#D0D5DD]
              "
            >

              {/* ORANGE DOT */}
              <div
                className="
                  h-1.5 w-1.5 rounded-full
                  bg-orange-400
                "
              />

              {skill}

            </div>
          ))}

        </div>
      </div>

      {/* REAL WORLD CHALLENGE */}
      <div
        className="
          rounded-2xl
          border border-orange-500/20
          bg-gradient-to-r
          from-[#120B10]
          to-[#0F1020]
          p-5
        "
      >

        {/* TOP */}
        <div className="flex items-start gap-3">

          {/* ICON */}
          <div
            className="
              flex h-9 w-9 items-center justify-center
              rounded-lg
              bg-orange-500/10
              text-sm
            "
          >
            🚀
          </div>

          {/* TEXT */}
          <div>

            {/* TITLE */}
            <h2
              className="
                text-[1.15rem]
                font-black
                tracking-[-0.3px]
                text-white
                font-[Syne]
              "
            >
              Real-World Challenge
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-1
                text-[13px]
                leading-6
                text-[#98A2B3]
              "
            >
              Script, film, and upload your first
              YouTube video today!
            </p>

          </div>

        </div>

      </div>

      {/* BUTTON */}
      <button
        onClick={goToNextTab}
        className="
          mt-1
          flex items-center justify-center
          rounded-xl
          bg-orange-500
          px-6 py-3
          text-[14px]
          font-bold
          text-white
          shadow-lg shadow-orange-500/20
          transition-all
          hover:bg-orange-400
          hover:scale-[1.01]
        "
      >
        Start Activities →
      </button>

    </div>
  );
}