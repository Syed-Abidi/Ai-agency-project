import React from "react";
import Title from "../titlecomp/Title";
import assets from "../../assets/assets";
import { motion } from "motion/react";
const OurWorks = () => {
  const workdata = [
    {
      title: "Mobile app marketing",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      image: assets.work_mobile_app,
    },
    {
      title: "Dashboard management",
      desc: "We help you execute your plans and deeliver results.",
      image: assets.work_dashboard_management,
    },
    {
      title: "Fitness app promotion",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      image: assets.work_fitness_app,
    },
  ];

  return (
    <div
      id="our-work"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Our latest works"
        desc="From strategy to execution, we craft digital solutions that move your business forward"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl"
      >
        {workdata.map((work, index) => {
          return (
            <div
              className="hover:scale-102 duration-500 transition-all cursor-pointer"
              key={index}
            >
              <img
                src={work.image}
                alt={work.title}
                className="w-full rounded-xl"
              />
              <h3 className="text-lg mb-2 font-semibold mt-3">{work.title}</h3>
              <p className="text-sm opacity-60 w-5/6">{work.desc}</p>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default OurWorks;
