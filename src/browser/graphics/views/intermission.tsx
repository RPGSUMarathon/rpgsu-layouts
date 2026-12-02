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
    <div className="h-[260px] theme-border-box bg-(--color-world-dark)">
      <div className="h-[35px] text-5xl my-5">Did you know...</div>
      <div className="w-full p-1">
        <div className="flex h-full w-full items-center justify-center">
          <AutoTextSize
            className="text-center font-light"
            mode="box"
            minFontSizePx={22}
            maxFontSizePx={50}
          >
            {facts[currentIndex]}
          </AutoTextSize>
        </div>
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
        <div className="text-center p-1">
          <h2 className="text-5xl p-1 my-2 glow-blue italic text-shadow-md text-shadow-black">
            Setting up for{" "}
          </h2>
          {currentRun && <RunContainer index={0} runData={currentRun} />}
          {currentRun && (
            <FunFactContainer
              key={currentRun.id}
              text={currentRun?.customData.fact ?? ""}
            />
          )}
        </div>
        <div className="ridge-inner text-center p-2 theme-border-box ">
          <h2 className="text-5xl italic my-2">Coming Up</h2>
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
      </div>
    </ThemeProvider>
  );
};

render(<Intermission />);
