import { useEffect, useRef } from "react";

const data = {
  name: "Vedant Tiwari",
  headerTaglineOne: "Hello 👋",
  headerTaglineTwo: "I'm Vedant - Founder of",
  headerTaglineThree: "CivilSathi & Engineer",
  headerTaglineFour: "based in India.",
  showCursor: true,
  showBlog: true,
  blogUrl: "https://evlhacks.blogspot.com/",
  darkMode: true,
  showResume: false,
  socials: [
    { id: "2", title: "LinkedIn", link: "https://www.linkedin.com/in/vedant-tiwari-3104ba262/" },
    { id: "5", title: "Email", link: "mailto:vannyapeehu@gmail.com" }
  ],
  aboutpara: "I am a Creative Technologist and the Founder of CivilSathi..."
};

export default function Home() {
  const textOne = useRef();
  const textTwo = useRef();
  const textThree = useRef();
  const textFour = useRef();

  return (
    <>
            <h1
              ref={textOne}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl py-1 tablet:py-2 font-bold w-4/5 mob:w-full laptop:w-4/5"
            >
              {data.headerTaglineOne}
            </h1>
            <h1
              ref={textTwo}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl py-1 tablet:py-2 font-semibold w-full laptop:w-4/5 text-gray-300"
            >
              I&apos;m{" "}
              <span className="gradient-text font-bold">{data.name}</span>
            </h1>
            <h1
              ref={textThree}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl py-1 tablet:py-2 font-semibold w-full laptop:w-4/5"
            >
              <span className="gradient-text">
                Founder of CivilSathi
              </span>
            </h1>
            <h1
              ref={textFour}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl py-1 tablet:py-2 font-medium w-full laptop:w-4/5 text-gray-400"
            >
              {data.headerTaglineFour}
            </h1>

        <div className="mt-10 laptop:mt-40">
          <h1 className="text-2xl text-bold">About.</h1>
          <p className="tablet:m-10 mt-2 text-xl laptop:text-3xl w-full laptop:w-3/5">
            {data.aboutpara}
          </p>
        </div>
  </>
  );
}
