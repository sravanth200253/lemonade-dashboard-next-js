
"use client";

import { useState } from "react";
import {
  Save,
  Star,
  Trophy,
  CalendarDays,
  MessageCircle,
  PenLine,
  BarChart3,
} from "lucide-react";

const moneyOptions = [50, 100, 200, 500, 1000];

export default function ParentReviewComponent() {

  const [score, setScore] = useState(75);
  const [rating, setRating] = useState(1);
  const [money, setMoney] = useState<number | string>(200);
  const [date, setDate] = useState("");
  const [signature, setSignature] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleComplete = () => {

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);

      window.location.href = "/dashboard";
    }, 2500);
  };

  return (

    <div className="pb-28 text-white">

      {/* POPUP */}
      {showPopup && (

        <div className="fixed right-5 top-5 z-50 rounded-xl border border-green-500/20 bg-[#101a12] px-4 py-3 shadow-2xl">

          <p className="text-sm font-bold text-green-400">
            ✅ Progress Completed Successfully
          </p>

          <p className="mt-1 text-xs text-white/60">
            Redirecting to dashboard...
          </p>

        </div>
      )}

      <main className="mx-auto w-full max-w-[1100px]">

        {/* INFO CARD */}
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.03] p-5">

          <p className="text-[15px] leading-8 text-white/75">

            <span className="font-bold text-blue-400">
              For Parents:
            </span>

            {" "}
            Review your child's work across all tabs before completing this section.
            Score their effort honestly — the pocket money is entirely your choice!

          </p>

        </div>

        {/* TOP GRID */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">

          {/* SCORE */}
          <div className="rounded-2xl border border-white/10 bg-[#101626] p-5">

            <div className="flex items-center gap-2">

              <BarChart3 size={18} className="text-orange-400" />

              <h2 className="text-[17px] font-bold text-white">
                Completion Score
              </h2>

            </div>

            {/* SCORE VALUE */}
            <div className="mt-5 flex items-end">

              <span className="text-6xl font-black text-orange-500">
                {score}
              </span>

              <span className="mb-1 ml-2 text-xl text-white/35">
                /100
              </span>

            </div>

            {/* RANGE */}
            <input
              type="range"
              min={0}
              max={100}
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="
                mt-5
                w-full
                accent-orange-500
                cursor-pointer
              "
            />

            <div className="mt-2 flex justify-between text-[11px] text-white/35">

              <span>Needs Improvement</span>

              <span>Outstanding!</span>

            </div>

          </div>

          {/* STAR CARD */}
          <div className="rounded-2xl border border-white/10 bg-[#101626] p-5">

            {/* HEADER */}
            <div className="flex items-center gap-2">

              <Star
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />

              <h2 className="text-[16px] font-bold text-white">
                Work Quality
              </h2>

            </div>

            {/* SUBTEXT */}
            <p className="mt-4 text-[13px] text-[#98A2B3]">
              Rate the overall quality of the work
            </p>

            {/* STARS */}
            <div className="mt-5 flex items-center gap-2">

              {[1, 2, 3, 4, 5].map((item) => (

                <button
                  key={item}
                  onClick={() => setRating(item)}
                  className="transition-all hover:scale-110"
                >

                  <Star
                    className={`h-8 w-8 transition-all duration-200 ${
                      item <= rating
                        ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
                        : "fill-[#3A4255] text-[#3A4255]"
                    }`}
                  />

                </button>
              ))}

            </div>

            {/* LABEL */}
            <p className="mt-4 text-sm font-medium text-white/80">

              {rating === 1 && "Needs Work"}
              {rating === 2 && "Average"}
              {rating === 3 && "Good Work"}
              {rating === 4 && "Excellent"}
              {rating === 5 && "Outstanding!"}

            </p>

          </div>

        </div>

        {/* MONEY CARD */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#101626] p-5">

          <div className="flex items-center gap-2">

            <span className="text-lg">
              💰
            </span>

            <h2 className="text-[17px] font-bold">
              Pocket Money Earned
            </h2>

          </div>

          <p className="mt-3 text-sm text-white/60">
            Quick select or enter custom:
          </p>

          {/* BUTTONS */}
          <div className="mt-4 flex flex-wrap gap-3">

            {moneyOptions.map((amount) => {

              const active = money === amount;

              return (

                <button
                  key={amount}
                  onClick={() => setMoney(amount)}
                  className={`
                    rounded-xl
                    border
                    px-4 py-2
                    text-sm
                    font-bold
                    transition-all

                    ${
                      active
                        ? "border-yellow-500 bg-yellow-500/10 text-yellow-300"
                        : "border-white/10 bg-white/[0.02] text-white/60"
                    }
                  `}
                >

                  ₹{amount}

                </button>
              );
            })}

          </div>

          {/* INPUT */}
          <div className="mt-5">

            <label className="mb-2 block text-[11px] font-bold uppercase tracking-[1px] text-white/40">

              Custom Amount (₹)

            </label>

            <input
              type="number"
              placeholder="Enter amount..."
              value={typeof money === "string" ? money : ""}
              onChange={(e) => setMoney(e.target.value)}
              className="
                h-12
                w-full
                rounded-xl
                border border-white/10
                bg-[#131B2E]
                px-4
                text-sm
                text-white
                outline-none
                transition-all duration-200

                placeholder:text-white/25

                focus:border-orange-500/40
                focus:bg-[#182033]
                focus:shadow-[0_0_0_3px_rgba(249,115,22,0.15)]
              "
            />

          </div>

        </div>

        {/* DATE + SIGN */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">

          {/* DATE */}
          <div className="rounded-2xl border border-white/10 bg-[#101626] p-5">

            <div className="flex items-center gap-2">

              <CalendarDays size={18} className="text-blue-400" />

              <h2 className="text-[17px] font-bold">
                Date Reviewed
              </h2>

            </div>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="
                mt-4
                h-12
                w-full
                rounded-xl
                border border-white/10
                bg-[#131B2E]
                px-4
                text-sm
                text-white
                outline-none
                transition-all duration-200

                focus:border-orange-500/40
                focus:bg-[#182033]
                focus:shadow-[0_0_0_3px_rgba(249,115,22,0.15)]
              "
            />

          </div>

          {/* SIGNATURE */}
          <div className="rounded-2xl border border-white/10 bg-[#101626] p-5">

            <div className="flex items-center gap-2">

              <PenLine size={18} className="text-orange-400" />

              <h2 className="text-[17px] font-bold">
                Parent Signature
              </h2>

            </div>

            <input
              placeholder="Type parent's full name"
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              className="
                mt-4
                h-12
                w-full
                rounded-xl
                border border-white/10
                bg-[#131B2E]
                px-4
                text-sm
                text-white
                outline-none
                transition-all duration-200

                placeholder:text-white/25

                focus:border-orange-500/40
                focus:bg-[#182033]
                focus:shadow-[0_0_0_3px_rgba(249,115,22,0.15)]
              "
            />

          </div>

        </div>

        {/* FEEDBACK */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#101626] p-5">

          <div className="flex items-center gap-2">

            <MessageCircle
              size={18}
              className="text-purple-400"
            />

            <h2 className="text-[17px] font-bold">
              Parent's Feedback & Message
            </h2>

          </div>

          <textarea
            rows={7}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your feedback, encouragement, and suggestions for your young entrepreneur..."
            className="
              mt-4
              w-full
              rounded-2xl
              border border-white/10
              bg-[#131B2E]
              p-4
              text-sm
              text-white
              outline-none
              transition-all duration-200

              placeholder:text-white/25

              focus:border-orange-500/40
              focus:bg-[#182033]
              focus:shadow-[0_0_0_3px_rgba(249,115,22,0.15)]
            "
          />

        </div>

        {/* COMPLETE CARD */}
        <div className="
          mt-6
          rounded-3xl
          border border-emerald-500/20
          bg-gradient-to-b
          from-[#051C18]
          to-[#07110F]
          p-8
          text-center
        ">

          <div className="text-4xl">
            🏆
          </div>

          <h2 className="
            mt-4
            text-4xl
            font-black
            tracking-[-0.5px]
            font-[Syne]
          ">
            Ready to Complete?
          </h2>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/60">

            Make sure all activities are filled and the parent section is complete before marking done.

          </p>

          <button
            onClick={handleComplete}
            className="
              mt-6
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-[#12E59B]
              px-7 py-4
              text-sm
              font-black
              text-black
              shadow-[0_0_30px_rgba(18,229,155,0.35)]
              transition-all
              hover:scale-[1.02]
            "
          >

            <Trophy size={18} />

            Mark as Complete & Earn XP

          </button>

        </div>

      </main>

      {/* FOOTER */}
      <div className="
        fixed bottom-0 left-0 right-0
        border-t border-white/5
        bg-[#070B14]/95
        px-4 py-3
        backdrop-blur-xl
      ">

        <div className="mx-auto flex max-w-[1100px] items-center justify-between text-sm text-white/50">

       

        </div>

      </div>

    </div>
  );
}