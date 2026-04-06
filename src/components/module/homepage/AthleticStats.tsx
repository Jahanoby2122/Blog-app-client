"use client";

import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  RiCalendarEventFill,
  RiUserStarFill,
  RiMedalFill,
  RiUserHeartFill,
  RiTeamFill,
} from "react-icons/ri";
import { Fade, Slide } from "react-awesome-reveal";

const StatCounter = ({
  end,
  duration,
}: {
  end: number;
  duration: number;
}) => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.5,
  });

  return (
    <span ref={ref}>
      {inView ? (
        <CountUp
          key={`count-${end}-${String(inView)}`}
          start={0}
          end={end}
          duration={duration}
        />
      ) : (
        0
      )}
    </span>
  );
};

type StatItem = {
  icon: React.ReactElement;
  border: string;
  bg: string;
  text: string;
  count: number;
  label: string;
  duration: number;
};

const statsData: StatItem[] = [
  {
    icon: <RiCalendarEventFill />,
    border: "border-blue-500/30 dark:border-blue-400/30",
    bg: "bg-gradient-to-br from-blue-500/10 to-blue-500/5 dark:from-blue-400/15 dark:to-blue-400/5",
    text: "text-blue-600 dark:text-blue-400",
    count: 1200,
    label: "Active Events",
    duration: 3,
  },
  {
    icon: <RiUserStarFill />,
    border: "border-amber-500/30 dark:border-amber-400/30",
    bg: "bg-gradient-to-br from-amber-500/10 to-amber-500/5 dark:from-amber-400/15 dark:to-amber-400/5",
    text: "text-amber-600 dark:text-amber-400",
    count: 35000,
    label: "Successful Bookings",
    duration: 3,
  },
  {
    icon: <RiMedalFill />,
    border: "border-emerald-500/30 dark:border-emerald-400/30",
    bg: "bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 dark:from-emerald-400/15 dark:to-emerald-400/5",
    text: "text-emerald-600 dark:text-emerald-400",
    count: 500,
    label: "Event Organizers",
    duration: 3,
  },
  {
    icon: <RiUserHeartFill />,
    border: "border-pink-500/30 dark:border-pink-400/30",
    bg: "bg-gradient-to-br from-pink-500/10 to-pink-500/5 dark:from-pink-400/15 dark:to-pink-400/5",
    text: "text-pink-600 dark:text-pink-400",
    count: 15000,
    label: "Happy Athletes & Fans",
    duration: 3,
  },
  {
    icon: <RiTeamFill />,
    border: "border-cyan-500/30 dark:border-cyan-400/30",
    bg: "bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 dark:from-cyan-400/15 dark:to-cyan-400/5",
    text: "text-cyan-600 dark:text-cyan-400",
    count: 7500,
    label: "Community Members",
    duration: 3,
  },
];

const AthleticStats = () => {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <Slide triggerOnce direction="left" delay={300} duration={1000}>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Why{" "}
            <span className="text-pink-600 dark:text-pink-400">Choose</span>{" "}
            Athletic Hub?
          </h2>
        </Slide>

        <Slide triggerOnce direction="right" delay={300} duration={1000}>
          <p className="text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">
            The all-in-one platform for athletic event booking and management.
          </p>
        </Slide>
      </div>

      <Fade triggerOnce delay={500} duration={1500}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center py-6 px-6 rounded-xl space-y-2 border-2 ${stat.border} bg-white dark:bg-slate-900 hover:shadow-lg hover:-translate-y-1 duration-500 transform shadow min-h-[220px] relative overflow-hidden group`}
            >
              <span
                className={`absolute -top-8 -right-8 w-16 h-16 rounded-full opacity-70 ${stat.bg}`}
              />

              <span
                className={`z-10 ${stat.bg} ${stat.text} rounded-full p-3 mb-3 text-3xl flex items-center justify-center shadow group-hover:scale-105 transition-transform duration-300`}
              >
                {stat.icon}
              </span>

              <h3 className={`z-10 text-2xl md:text-3xl font-bold ${stat.text}`}>
                <StatCounter end={stat.count} duration={stat.duration} />+
              </h3>

              <p className="z-10 text-center text-slate-600 dark:text-slate-300">
                {stat.label}
              </p>

              <span
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-1 rounded-full ${stat.bg} opacity-60`}
              />
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
};

export default AthleticStats;