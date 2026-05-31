
import ThemeCard from "@/app/dashboard/ThemeCard";
import { themes } from "@/app/data/themes";



export default function DashboardPage() {

  return (

    <main className="
      min-h-screen
      bg-[#070B14]
      p-10
      text-white
    ">

      <h1 className="
        mb-10
        text-[72px]
        font-black
      ">
        Dashboard
      </h1>

      <div className="
        grid gap-6
        md:grid-cols-2
        xl:grid-cols-3
      ">

      {themes.map((theme, index) => (
  <ThemeCard
    key={index}
    theme={theme}
  />
))}

      </div>

    </main>
  );
}
      
   