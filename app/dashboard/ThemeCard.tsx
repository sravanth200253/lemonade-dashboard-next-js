"use client";

import Link from "next/link";

type Props = {
  theme: {
    slug: string;
    title: string;
    tagline: string;
    category: string;
    xp: number;
    level: number;
    icon: string;
  };
};

export default function ThemeCard({ theme }: Props) {
  return (
    <Link href={`/themes/${theme.slug}`}>
      <div
        className="
          rounded-3xl
          border border-white/10
          bg-[#111827]
          p-6
          transition-all
          hover:-translate-y-1
          hover:border-orange-500/30
          cursor-pointer
        "
      >
        {/* Icon */}
        <div
          className="
            mb-5
            flex h-14 w-14
            items-center justify-center
            rounded-2xl
            bg-orange-500/10
            text-2xl
          "
        >
          {theme.icon}
        </div>

        {/* Level */}
        <p
          className="
            text-[11px]
            font-bold
            uppercase
            tracking-[2px]
            text-[#667085]
          "
        >
          LEVEL {theme.level}
        </p>

        {/* Title */}
        <h2
          className="
            mt-2
            text-2xl
            font-black
            text-white
          "
        >
          {theme.title}
        </h2>

        {/* Tagline */}
        <p
          className="
            mt-2
            text-sm
            italic
            text-[#98A2B3]
          "
        >
          "{theme.tagline}"
        </p>

        {/* Footer */}
        <div
          className="
            mt-6
            flex items-center justify-between
          "
        >
          <span
            className="
              rounded-xl
              border border-orange-500/20
              bg-orange-500/10
              px-3 py-1
              text-xs
              font-bold
              text-orange-300
            "
          >
            {theme.category}
          </span>

          <span
            className="
              text-lg
              font-black
              text-yellow-400
            "
          >
            +{theme.xp} XP
          </span>
        </div>
      </div>
    </Link>
  );
}