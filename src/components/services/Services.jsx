import React from "react";
import assets from "../../assets/assets";
import Title from "../titlecomp/Title";
import ServicesCard from "../servicesCard/ServicesCard";
import { motion } from "motion/react";
const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.ads_icon,
    },
    {
      title: "Branding",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.marketing_icon,
    },
    {
      title: "Design",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.content_icon,
    },
    {
      title: "Development",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.social_icon,
    },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="services"
      className="relative flex flex-col items-center gray gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-80 -left-50 -z-1 dark:hidden"
      />

      <Title
        className=""
        title="How can we help?"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />

      <div className="flex flex-col md:grid grid-cols-2">
        {servicesData.map((service, index) => (
          <ServicesCard key={index} service={service} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
