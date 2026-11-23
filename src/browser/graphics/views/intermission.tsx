import { AutoTextSize } from "auto-text-size";
import { useEffect, useMemo, useState } from "react";
import useCurrentRun from "../../hooks/useCurrentRun";
import useUpcomingRuns from "../../hooks/useUpcomingRuns";
import { render } from "../../render";
import { IntermissionInfoContainer } from "../components/OfflineEvent/IntermissionInfoContainer";
import { MusicPlayerContainer } from "../components/OfflineEvent/MusicPlayerContainer";
import { RunContainer } from "../components/OnlineEvent/RetroCurrentRunContainer";
import { UpcomingRunContainer } from "../components/OnlineEvent/RetroUpcomingContainer";
import { ThemeProvider } from "../components/theme-provider";
import Background from "../img/online2026/online-background.png";

const FunFactContainer = ({ text }: { text: string }) => {
  const facts: string[] = useMemo(() => {
    if (!text) return [];
    try {
      const parsed = JSON.parse(text);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [text]);
  const factsLength = useMemo(() => facts.length, [facts]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentIndex(0);
  }, [facts]);

  useEffect(() => {
    if (facts.length <= 1) return;

    const interval = setInterval(() => {
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % factsLength);
      }, 500);
    }, 13000);

    return () => clearInterval(interval);
  }, [facts, factsLength]);

  return (
    <div className="mx-10 my-10 h-73 shadow-2xl inset-shadow-md inset-shadow-black border-7 border-[#375481] rounded-b-sm relative bg-[#141c2f]">
      <span className="pl-5 pr-8 py-2 text-3xl bg-[#5775a4] absolute -top-6.25 -left-7.5 rounded-sm w-140 font-normal italic">
        Did you know...
      </span>
      <div className="absolute text-center flex flex-col items-center justify-center place-content-center h-65 top-6">
        <AutoTextSize
          className="font-light px-1"
          mode="box"
          minFontSizePx={18}
          maxFontSizePx={40}
        >
          {facts[currentIndex]}
        </AutoTextSize>
      </div>
    </div>
  );
};

const Intermission = () => {
  const currentRun = useCurrentRun();

  const upcomingRuns = useUpcomingRuns(2, currentRun?.id ?? "");

  return (
    <ThemeProvider
      theme="offline"
      world="2"
      className=""
      style={{ backgroundImage: `url(${Background})` }}
    >
      <div className="absolute h-[200px] w-330 theme-border-b theme-border-box flex flex-row">
        <IntermissionInfoContainer />
        <MusicPlayerContainer />
      </div>

      {/* Image Animation */}
      <div className="absolute top-[200px] left-0 w-330 h-[820px] theme-border-b theme-border-box " />
      <div className="absolute right-0 w-151.25 h-255 theme-border-l theme-border-box space-y-3">
        {currentRun && <RunContainer index={0} runData={currentRun} />}
        {upcomingRuns && upcomingRuns.length > 0 && (
          <>
            {upcomingRuns.map((run, index) => {
              return (
                <UpcomingRunContainer
                  key={run.id}
                  index={index}
                  runData={run}
                />
              );
            })}
          </>
        )}
      </div>
    </ThemeProvider>
  );
};

render(<Intermission />);
