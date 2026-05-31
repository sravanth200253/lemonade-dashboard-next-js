"use client";

type Activity = {
  id: number;
  title: string;
  challenge?: boolean;
};

type ActivityInput = {
  approach: string;
  calculations: string;
  result: string;
};

type Props = {
  activities: Activity[];
  activityInputs: Record<number, ActivityInput>;

  handleTextChange: (
    activityId: number,
    field: keyof ActivityInput,
    value: string
  ) => void;

  goToNextTab: () => void;
};

function InstructionsCard() {
  return (
    <div
      className="
        mb-4
        rounded-xl
        border border-[#FF6B2B]/20
        border-l-[3px] border-l-[#FF6B2B]
        bg-[#FF6B2B]/[0.05]
        px-4 py-3
        text-[13px]
        leading-[1.6]
        text-[#B8C0D4]
      "
    >
      <span className="font-bold text-[#FF6B2B]">
        📝 Instructions:
      </span>{" "}
      Complete all 3 activities below. Write your approach,
      show calculations, and record your key result.
      Be thorough — your parent will review this!
    </div>
  );
}

export default function ActivitiesTab({
  activities,
  activityInputs,
  handleTextChange,
  goToNextTab,
}: Props) {

  const isCompleted = (activityId: number) => {
    const data = activityInputs[activityId];

    return (
      data?.approach?.trim() ||
      data?.calculations?.trim() ||
      data?.result?.trim()
    );
  };

  return (
    <div className="mt-5">

      {/* INSTRUCTIONS */}
      <InstructionsCard />

      {/* ACTIVITY CARDS */}
      <div className="space-y-4">

        {activities.map((activity) => {
          const completed = isCompleted(activity.id);

          return (
            <div
              key={activity.id}
              className="
                overflow-hidden
                rounded-2xl
                border border-white/10
                bg-[#101726]
              "
            >

              {/* HEADER */}
              <div
                className="
                  flex items-center
                  gap-3
                  border-b border-white/10
                  bg-[#141C2E]
                  px-5 py-4
                "
              >

                {/* NUMBER */}
                <div
                  className="
                    flex h-7 w-7
                    items-center justify-center
                    rounded-lg
                    bg-orange-500
                    text-[12px]
                    font-black
                    text-white
                  "
                >
                  {activity.id}
                </div>

                {/* TITLE */}
                <div
                  className="
                    flex-1
                    text-[14px]
                    font-bold
                    leading-[1.45]
                    text-white
                  "
                >
                  {activity.title}
                </div>

                {/* GREEN LIGHT */}
                <div
                  className={`
                    h-2.5 w-2.5 rounded-full
                    transition-all duration-300

                    ${
                      completed
                        ? "bg-green-400 shadow-[0_0_14px_rgba(74,222,128,0.95)]"
                        : "bg-white/15"
                    }
                  `}
                />
              </div>

              {/* BODY */}
              <div className="px-5 py-4">

                {/* APPROACH */}
                <div>
                  <div
                    className="
                      mb-2
                      text-[11px]
                      font-extrabold
                      uppercase
                      tracking-[0.7px]
                      text-[#7F8AA3]
                    "
                  >
                    My Approach & Work Done
                  </div>

                  <textarea
                    placeholder="Describe your approach, what you tried, how you thought through this..."
                    value={activityInputs[activity.id]?.approach || ""}
                    onChange={(e) =>
                      handleTextChange(
                        activity.id,
                        "approach",
                        e.target.value
                      )
                    }
                    className="
                      min-h-[80px]
                      w-full
                      resize-none
                      rounded-xl
                      border border-white/10
                      bg-[#1A2235]
                      px-4 py-3
                      text-[13px]
                      text-white
                      outline-none
                      placeholder:text-white/25
                      transition-all
                      focus:border-orange-500/40
                    "
                  />
                </div>

                {/* TWO GRID */}
                <div className="mt-4 grid gap-3 lg:grid-cols-2">

                  {/* CALCULATIONS */}
                  <div>
                    <div
                      className="
                        mb-2
                        text-[11px]
                        font-extrabold
                        uppercase
                        tracking-[0.7px]
                        text-[#7F8AA3]
                      "
                    >
                      My Calculations
                    </div>

                    <textarea
                      placeholder="Show all your working and maths..."
                      value={activityInputs[activity.id]?.calculations || ""}
                      onChange={(e) =>
                        handleTextChange(
                          activity.id,
                          "calculations",
                          e.target.value
                        )
                      }
                      className="
                        min-h-[84px]
                        w-full
                        resize-none
                        rounded-xl
                        border border-white/10
                        bg-[#1A2235]
                        px-4 py-3
                        text-[13px]
                        text-white
                        outline-none
                        placeholder:text-white/25
                        transition-all
                        focus:border-orange-500/40
                      "
                    />
                  </div>

                  {/* RESULT */}
                  <div>
                    <div
                      className="
                        mb-2
                        text-[11px]
                        font-extrabold
                        uppercase
                        tracking-[0.7px]
                        text-[#7F8AA3]
                      "
                    >
                      Key Result / Answer
                    </div>

                    <textarea
                      placeholder="What was your final answer or key finding?"
                      value={activityInputs[activity.id]?.result || ""}
                      onChange={(e) =>
                        handleTextChange(
                          activity.id,
                          "result",
                          e.target.value
                        )
                      }
                      className="
                        min-h-[84px]
                        w-full
                        resize-none
                        rounded-xl
                        border border-white/10
                        bg-[#1A2235]
                        px-4 py-3
                        text-[13px]
                        text-white
                        outline-none
                        placeholder:text-white/25
                        transition-all
                        focus:border-orange-500/40
                      "
                    />
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* REAL WORLD CHALLENGE */}
      <div
        className="
          mt-5
          overflow-hidden
          rounded-2xl
          border border-yellow-500/20
          bg-gradient-to-r
          from-[#1A1405]
          to-[#130D05]
        "
      >

        {/* HEADER */}
        <div
          className="
            flex items-start justify-between
            border-b border-yellow-500/10
            px-5 py-4
          "
        >

          <div className="flex-1">

            {/* TOP BADGE */}
            <div
              className="
                mb-3
                inline-flex items-center
                gap-2
                rounded-lg
                border border-yellow-500/20
                bg-yellow-500/10
                px-3 py-1
                text-[11px]
                font-black
                uppercase
                tracking-[0.9px]
                text-yellow-300
              "
            >
              ⚡ Real-World Challenge
            </div>

            {/* TITLE */}
            <h2
              className="
                max-w-[650px]
                text-[14px]
                font-bold
                leading-[1.5]
                text-yellow-200
              "
            >
              Script, film, and upload your first YouTube video today!
            </h2>

          </div>

          {/* GREEN LIGHT */}
          <div
            className={`
              h-2.5 w-2.5 rounded-full mt-1
              ${
                activityInputs[3]?.approach?.trim()
                  ? "bg-green-400 shadow-[0_0_14px_rgba(74,222,128,0.95)]"
                  : "bg-white/15"
              }
            `}
          />
        </div>

        {/* BODY */}
        <div className="px-5 py-4">

          <div
            className="
              mb-2
              text-[11px]
              font-extrabold
              uppercase
              tracking-[0.7px]
              text-[#7F8AA3]
            "
          >
            What I Actually Did
          </div>

          <textarea
            placeholder="Describe exactly what you did in the real world. Be specific about results!"
            value={activityInputs[3]?.approach || ""}
            onChange={(e) =>
              handleTextChange(
                3,
                "approach",
                e.target.value
              )
            }
            className="
              min-h-[100px]
              w-full
              resize-none
              rounded-xl
              border border-white/10
              bg-[#1A2235]
              px-4 py-3
              text-[13px]
              text-white
              outline-none
              placeholder:text-white/25
              transition-all
              focus:border-yellow-400/40
            "
          />
        </div>
      </div>

      {/* BUTTON */}
      <button
        onClick={goToNextTab}
        className="
          mt-5
          inline-flex
          items-center
          justify-center
          rounded-xl
          bg-orange-500
          px-6 py-3
          text-[14px]
          font-bold
          text-white
          shadow-[0_6px_24px_rgba(255,107,43,0.35)]
          transition-all
          hover:scale-[1.02]
          hover:bg-orange-400
        "
      >
        Continue to P&L →
      </button>

    </div>
  );
}