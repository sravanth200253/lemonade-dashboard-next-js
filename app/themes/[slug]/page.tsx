
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Save,
  CheckCircle2,
  Check,
} from "lucide-react";

import { themes } from "@/app/data/themes";

import ParentReviewComponent from "@/app/components/ParentReviewComponent";
import OverviewTab from "@/app/components/OverviewTab";
import ActivitiesTab from "@/app/components/ActivitiesTab";
import PnLTab from "@/app/components/PnLTab";
import ReflectionTab from "@/app/components/ReflectionTab";

type Activity = {
  id: number;
  title: string;
  challenge?: boolean;
};

const tabs = [
  {
    id: 1,
    emoji: "📋",
    name: "Overview",
  },
  {
    id: 2,
    emoji: "✍️",
    name: "Activities",
  },
  {
    id: 3,
    emoji: "📊",
    name: "P&L Statement",
  },
  {
    id: 4,
    emoji: "🪞",
    name: "Reflection",
  },
  {
    id: 5,
    emoji: "👨‍👩‍👦",
    name: "Parent Review",
  },
];

const activityMap: Record<string, Activity[]> = {
  "youtube-content-creator": [
    {
      id: 1,
      title:
        "Plan your channel theme. Research your top 5 competitor channels",
    },
    {
      id: 2,
      title:
        "Create a 3-month content calendar with 12 video ideas",
    },
    {
      id: 3,
      title:
        "Calculate ad revenue potential at 10K, 100K, 1M views",
      challenge: true,
    },
  ],

  "podcast-storytelling": [
    {
      id: 1,
      title:
        "Choose your podcast niche and analyze 5 successful podcasts",
    },
    {
      id: 2,
      title:
        "Plan 12 podcast episodes for the next 3 months",
    },
    {
      id: 3,
      title:
        "Calculate sponsorship revenue for 1K, 10K, and 50K listeners",
      challenge: true,
    },
  ],

  "community-newspaper-blog": [
    {
      id: 1,
      title:
        "Research local news topics and identify your audience",
    },
    {
      id: 2,
      title:
        "Create a monthly publishing calendar",
    },
    {
      id: 3,
      title:
        "Estimate advertising revenue from local businesses",
      challenge: true,
    },
  ],

  "social-media-management": [
    {
      id: 1,
      title:
        "Identify a target business and analyze competitors",
    },
    {
      id: 2,
      title:
        "Create a 30-day social media content plan",
    },
    {
      id: 3,
      title:
        "Calculate monthly client pricing and profit",
      challenge: true,
    },
  ],
};

type ActivityInput = {
  approach: string;
  calculations: string;
  result: string;
};





function Navbar({
  onSave,
  title,
}: {
  onSave: () => void;
  title: string;
}) {
  return (
  <header className="
  sticky top-0 z-50
  flex items-center gap-2.75
  h-13.75
  px-5.5
  shrink-0
  border-b border-white/10
  bg-[#081120]
">
      <div className="flex h-full w-full items-center justify-between">

        <div className="flex items-center gap-5">

          <Link href="/dashboard">
            <button className="text-white font-semibold">
              ← Dashboard
            </button>
          </Link>

          <div className="hidden md:flex items-center gap-2 text-sm">

            <span className="text-gray-500">
              Themes
            </span>

            <span className="text-gray-700">
              /
            </span>

            <span className="font-medium text-white">
              {title}
            </span>

          </div>
        </div>

        <motion.button
          onClick={onSave}
          whileTap={{ scale: 0.97 }}
          className="
            px-4 py-2
            text-sm
            font-semibold
            text-[#A0AABF]
            border border-white/10
            rounded-xl
            hover:border-orange-500
            hover:text-orange-400
          "
        >
          💾 Save
        </motion.button>

      </div>
    </header>
  );
}

function HeroSection({
  completion,
  theme,
}: {
  completion: number;
  theme: any;
}) {
  return (

        <section className="border-b border-white/10 flex-shrink-0 bg-gradient-to-b from-[#0a0f1f] to-[#05070f] px-1 py-0">

    <div className="max-w-[900px]">

        {/* HERO */}
        <div className="flex items-start gap-[15px]">

          {/* ICON */}
             <div className=" mt-4
        flex h-[65px] w-[65px]
        items-center justify-center
        rounded-[20px]
        bg-[#1a1310]
        border border-orange-500/10
        text-[42px]
        shadow-inner
      ">
            {theme.slug === "youtube-content-creator"
              ? "▶️"
              : "🎙️"}
          </div>

          {/* CONTENT */}
          <div>

            {/* LEVEL */}
            <div
              className="
                mt-2
                text-[12px]
                uppercase
                tracking-[3px]
                text-[#667085]
                font-bold
              "
            >
              LEVEL {theme.level} · {theme.category}
            </div>

            {/* TITLE */}
           
              
                         <div className="text-[1.58rem] font-extrabold leading-[1.15] tracking-[-0.4px] text-white mb-[5px] font-[Syne]">


              
            
              {theme.title}
              </div>

            {/* TAGLINE */}
            <p
              className="
                mt-1
                text-[20px]
                italic
                text-[#98A2B3]
              "
            >
              "{theme.tagline}"
            </p>

            {/* BADGES */}
 <div className="flex flex-wrap items-center gap-3 mb-4">
              <div
                className="
                  rounded-full
                  border border-orange-500/20
                  bg-orange-500/10
                  px-4 py-1.5
                  text-sm
                  font-bold
                  text-orange-300
                "
              >
                {theme.category}
              </div>

              <div
                className="
                  rounded-full
                  border border-orange-500/20
                  bg-orange-500/10
                  px-4 py-1.5
                  text-sm
                  font-bold
                  text-orange-300
                
              
                  text-[15px]
                  font-black
                  text-yellow-400
                "
              >
                +{theme.xp} XP
              </div>

            </div>

          </div>
        </div>

        {/* PROGRESS */}
        <div className="mt-[1sed0w2q] flex items-center gap-4">

          <span className="text-sm text-[#98A2B3]">
            Completion
          </span>

          <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-white/10">

            <div
              className="
                h-full
                bg-gradient-to-r
                from-orange-500
                to-yellow-400
              "
              style={{
                width: `${completion}%`,
              }}
            />

          </div>

          <span className="text-sm font-bold text-orange-400">
            {completion}%
          </span>

        </div>

      </div>
    </section>
  );
}

function TabsSection({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: React.Dispatch<
    React.SetStateAction<string>
  >;
}) {
  return (
    <section className="
      flex items-center gap-8
      px-8
      border-b border-white/10
      bg-[#0a0f1f]
    ">

      {tabs.map((tab) => {

        const isActive =
          activeTab === tab.name;

        return (
          <button
            key={tab.id}
            onClick={() =>
              setActiveTab(tab.name)
            }
            className={`
              py-4
              text-sm
              font-semibold
              border-b-2
              transition-all

              ${
                isActive
                  ? "border-orange-400 text-orange-300"
                  : "border-transparent text-[#98A2B3]"
              }
            `}
          >
            {tab.emoji} {tab.name}
          </button>
        );
      })}
    </section>
  );
}

export default function Page() {

  const params = useParams();

  const slug = params.slug;

  const theme = themes.find(
    (item) => item.slug === slug
  );
const activities =
  activityMap[String(slug)] || [];

 

const defaultActivityInputs = activities.reduce(
  (acc, activity) => ({
    ...acc,
    [activity.id]: {
      approach: "",
      calculations: "",
      result: "",
    },
  }),
  {} as Record<number, ActivityInput>
);

  if (!theme) {
    return (
      <div className="text-white p-10">
        Theme not found
      </div>
    );
  }

  const [activeTab, setActiveTab] =
    useState("Overview");

  const [showSaved, setShowSaved] =
    useState(false);

  const [activityInputs, setActivityInputs] =
    useState<Record<number, ActivityInput>>(
      defaultActivityInputs
    );

  const completion = useMemo(() => {

    const totalChars =
      Object.values(activityInputs).reduce(
        (sum, activity) =>
          sum +
          activity.approach.length +
          activity.calculations.length +
          activity.result.length,
        0
      );

    return Math.min(
      100,
      Math.round((totalChars / 3000) * 100)
    );

  }, [activityInputs]);

  const handleTextChange = (
    activityId: number,
    field: keyof ActivityInput,
    value: string
  ) => {

    setActivityInputs((current) => ({
      ...current,

      [activityId]: {
        ...current[activityId],
        [field]: value,
      },
    }));
  };

  const handleSave = () => {

    setShowSaved(true);

    setTimeout(() => {
      setShowSaved(false);
    }, 2500);
  };

  const goToNextTab = () => {

    const currentIndex =
      tabs.findIndex(
        (tab) => tab.name === activeTab
      );

    if (currentIndex < tabs.length - 1) {
      setActiveTab(
        tabs[currentIndex + 1].name
      );
    }
  };

  return (
    
   <main className="min-h-screen overflow-x-hidden bg-[#060b16] text-white">

    <Navbar
      onSave={handleSave}
      title={theme.title}
    />

    {/* SAVE TOAST */}
    {showSaved && (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-24 right-5 z-50 flex items-center gap-3 rounded-xl border border-green-500/20 bg-[#101a12] px-4 py-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500">
          <Check className="h-4 w-4 text-white" />
        </div>

        <div>
          <p className="text-sm font-semibold">
            Progress Saved
          </p>
          <p className="text-xs text-gray-400">
            All changes saved
          </p>
        </div>
      </motion.div>
    )}

    <section className="min-h-screen pb-15">

      {/* HERO */}
      <HeroSection
        completion={completion}
        theme={theme}
      />

      {/* TABS */}
      <TabsSection
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex justify-center">
        <div className="w-full lg:w-1/2 px-8 py-8">

          {activeTab === "Overview" && (
            <OverviewTab goToNextTab={goToNextTab} />
          )}

          {activeTab === "Activities" && (
            <ActivitiesTab
              activities={activities}
              activityInputs={activityInputs}
              handleTextChange={handleTextChange}
              goToNextTab={goToNextTab}
            />
          )}

          {activeTab === "P&L Statement" && (
            <PnLTab goToNextTab={goToNextTab} />
          )}

          {activeTab === "Reflection" && (
            <ReflectionTab goToNextTab={goToNextTab} />
          )}

          {activeTab === "Parent Review" && (
            <ParentReviewComponent />
          )}

   <div className="fixed bottom-0 left-0 right-0 w-full border-t border-white/10 bg-[#081120] z-50">
  
  <div className="mx-auto flex max-w-[1400px] items-center justify-end gap-3 px-3 py-2">

    <button className="rounded-xl border border-white/10 px-4 py-2 text-sm">
      Back
    </button>

    <button className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold text-black">
      <Save className="h-4 w-4" />
      Save
    </button>

    <button className="flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2 text-sm font-bold">
      <CheckCircle2 className="h-4 w-4" />
      Complete
    </button>

  </div>

</div>
</div>

            

        <div className="hidden lg:block lg:w-1/2" />
      </div>
    </section>

  </main>
);
}
 
