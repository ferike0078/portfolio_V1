import React from "react";

const Home = () => {
  return (
    <section id="home" className="flex">
      <div className="flex flex-col max-w-1/2 p-6 gap-6">
        <p className="text-xl text-[#94a3b8]/80">
          Frontend Developer · React · JavaScript
        </p>
        <h1 className="text-6xl ">Hi, I’m Ferenc Kemény</h1>
        <h4 className="text-2xl">
          I recently completed my programming training, passed the final exam,
          and now continue building modern frontend projects with React and
          JavaScript.
        </h4>
        <h4 className="text-2xl">
          My focus is on creating clean, responsive, and user-friendly web
          interfaces while continuously improving my skills through practical
          development work.
        </h4>
        <div className="flex gap-8">
          <button className="bg-(--color-primary) h-10 w-35 p-3 flex items-center justify-center m-4 rounded-4xl text-lg">
            View Projects
          </button>
          <button className="bg-(--color-primary) h-10 w-35 p-3 flex items-center justify-center m-4 rounded-4xl text-lg">
            Contact Me
          </button>
        </div>
      </div>
      <div>Card</div>
    </section>
  );
};

export default Home;
