"use client";

import React from "react";
import Image from "next/image";
import { Fade, Slide } from "react-awesome-reveal";

const HowItWorks = () => {
  return (
    <section className="max-w-7xl mx-auto px-2 sm:px-4 md:px-8">
      <Slide triggerOnce direction="left" delay={300} duration={1000}>
        <h2 className="text-center text-3xl md:text-4xl font-semibold md:font-bold text-slate-900 dark:text-slate-100 mb-2">
          How <span className="text-pink-600 dark:text-pink-400">Athletic Hub</span> Works
        </h2>
      </Slide>

      <Slide triggerOnce direction="right" delay={300} duration={1000}>
        <p className="text-center text-slate-600 dark:text-slate-300 mb-8 sm:mb-12 max-w-xs sm:max-w-xl md:max-w-2xl mx-auto text-sm sm:text-base">
          Discover, book, and join your favorite sports events in just a few
          steps. Athletic Hub makes participation{" "}
          <span className="text-pink-600 dark:text-pink-400 font-semibold">easy</span>,{" "}
          <span className="text-blue-600 dark:text-blue-400 font-semibold">secure</span>, and{" "}
          <span className="text-pink-600 dark:text-pink-400 font-semibold">fun</span> for athletes
          and fans alike.
        </p>
      </Slide>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
        {/* Left */}
        <div className="flex flex-col gap-4 sm:gap-6">
          <Slide triggerOnce direction="left" delay={300} duration={1000}>
            <div className="flex items-start gap-3 sm:gap-4 bg-pink-50 dark:bg-slate-900 rounded-md shadow-md p-4 sm:p-6 border-l-4 border-pink-200 hover:border-pink-500 hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl font-bold text-pink-600 dark:text-pink-400">
                1
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 mb-1">
                  Create Your Account
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                  Sign up quickly and set up your athlete or fan profile to get
                  started.
                </p>
              </div>
            </div>

            <div className="mt-4 sm:mt-6 flex items-start gap-3 sm:gap-4 bg-pink-50 dark:bg-slate-900 rounded-md shadow-md p-4 sm:p-6 border-l-4 border-blue-200 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                2
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 mb-1">
                  Browse Events
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                  Explore a wide range of local and national sports events or
                  search for your favorites.
                </p>
              </div>
            </div>
          </Slide>
        </div>

        {/* Center image */}
        <div className="hidden md:block">
          <Fade triggerOnce duration={3000} delay={300}>
            <div className="hidden md:flex justify-center items-center">
              <Image
                src="/athletic-logo.png"
                alt="How Athletic Hub Works"
                width={256}
                height={256}
                className="w-40 h-40 md:w-64 md:h-64 p-2 object-contain rounded-md shadow-md border-4 border-pink-200 dark:border-pink-400/20 bg-pink-50 dark:bg-slate-900 transition-all duration-300 hover:scale-110"
              />
            </div>
          </Fade>
        </div>

        {/* Right */}
        <Slide triggerOnce direction="right" delay={300} duration={1000}>
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="flex items-start gap-3 sm:gap-4 bg-pink-50 dark:bg-slate-900 rounded-md shadow-md p-4 sm:p-6 border-l-4 border-pink-200 hover:border-pink-500 hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl font-bold text-pink-600 dark:text-pink-400">
                3
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 mb-1">
                  Book Your Spot
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                  Reserve your place instantly and receive confirmation details
                  in your inbox.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 bg-pink-50 dark:bg-slate-900 rounded-md shadow-md p-4 sm:p-6 border-l-4 border-blue-200 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                4
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 mb-1">
                  Join &amp; Compete
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                  Attend the event, connect with fellow athletes, and enjoy
                  competition!
                </p>
              </div>
            </div>
          </div>
        </Slide>
      </div>
    </section>
  );
};

export default HowItWorks;