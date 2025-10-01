// import AnimatedCounter from "@/components/ui/AnimatedCounter";
// import { Separator } from "@/components/ui/separator";
// import { cn } from "@/lib/utils";
// import { integralCF } from "@/styles/fonts";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import * as motion from "framer-motion/client";

// const Header = () => {
//   return (
//     <header className="bg-[#F2F0F1] pt-10 md:pt-24 overflow-hidden">
//       <div className="md:max-w-frame mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
//         <section className="max-w-frame px-4">
//           <motion.h2
//             initial={{ y: "100px", opacity: 0, rotate: 10 }}
//             whileInView={{ y: "0", opacity: 1, rotate: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className={cn([
//               integralCF.className,
//               "text-4xl lg:text-[64px] lg:leading-[64px] mb-5 lg:mb-8",
//             ])}
//           >
//             FIND CLOTHES THAT MATCHES YOUR STYLE
//           </motion.h2>
//           <motion.p
//             initial={{ y: "100px", opacity: 0 }}
//             whileInView={{ y: "0", opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.5, duration: 0.6 }}
//             className="text-black/60 text-sm lg:text-base mb-6 lg:mb-8 max-w-[545px]"
//           >
//             Browse through our diverse range of meticulously crafted garments,
//             designed to bring out your individuality and cater to your sense of
//             style.
//           </motion.p>
//           <motion.div
//             initial={{ y: "100px", opacity: 0 }}
//             whileInView={{ y: "0", opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 1, duration: 0.6 }}
//           >
//             <Link
//               href="/shop"
//               className="w-full md:w-52 mb-5 md:mb-12 inline-block text-center bg-black hover:bg-black/80 transition-all text-white px-14 py-4 rounded-full hover:animate-pulse"
//             >
//               Shop Now
//             </Link>
//           </motion.div>
//           <motion.div
//             initial={{ y: "100px", opacity: 0 }}
//             whileInView={{ y: "0", opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 1.5, duration: 0.6 }}
//             className="flex md:h-full md:max-h-11 lg:max-h-[52px] xl:max-h-[68px] items-center justify-center md:justify-start flex-wrap sm:flex-nowrap md:space-x-3 lg:space-x-6 xl:space-x-8 md:mb-[116px]"
//           >
//             <div className="flex flex-col">
//               <span className="font-bold text-2xl md:text-xl lg:text-3xl xl:text-[40px] xl:mb-2">
//                 <AnimatedCounter from={0} to={200} />+
//               </span>
//               <span className="text-xs xl:text-base text-black/60 text-nowrap">
//                 International Brands
//               </span>
//             </div>
//             <Separator
//               className="ml-6 md:ml-0 h-12 md:h-full bg-black/10"
//               orientation="vertical"
//             />
//             <div className="flex flex-col ml-6 md:ml-0">
//               <span className="font-bold text-2xl md:text-xl lg:text-3xl xl:text-[40px] xl:mb-2">
//                 <AnimatedCounter from={0} to={2000} />+
//               </span>
//               <span className="text-xs xl:text-base text-black/60 text-nowrap">
//                 High-Quality Products
//               </span>
//             </div>
//             <Separator
//               className="hidden sm:block sm:h-12 md:h-full ml-6 md:ml-0 bg-black/10"
//               orientation="vertical"
//             />
//             <div className="flex flex-col w-full text-center sm:w-auto sm:text-left mt-3 sm:mt-0 sm:ml-6 md:ml-0">
//               <span className="font-bold text-2xl md:text-xl lg:text-3xl xl:text-[40px] xl:mb-2">
//                 <AnimatedCounter from={0} to={3000} />+
//               </span>
//               <span className="text-xs xl:text-base text-black/60 text-nowrap">
//                 Happy Customers
//               </span>
//             </div>
//           </motion.div>
//         </section>
//         <motion.section
//           initial={{ y: "100px", opacity: 0, rotate: 10 }}
//           whileInView={{ y: "0", opacity: 1, rotate: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 2.3, duration: 0.8 }}
//           className="relative md:px-4 min-h-[248px] md:min-h-[228px] bg-cover bg-top xl:bg-[center_top_-1.6rem] bg-no-repeat bg-[url('/images/hero-banner.jpg')] md:bg-[url('/images/hero-banner.jpg')]"
//         >
//           <Image
//             priority
//             src="/icons/big-star.svg"
//             height={104}
//             width={104}
//             alt="big star"
//             className="absolute right-7 xl:right-0 top-12 max-w-[76px] max-h-[76px] lg:max-w-24 lg:max-h-max-w-24 xl:max-w-[104px] xl:max-h-[104px] animate-[spin_4s_infinite]"
//           />
//           <Image
//             priority
//             src="/icons/small-star.svg"
//             height={56}
//             width={56}
//             alt="small star"
//             className="absolute left-7 md:left-0 top-36 sm:top-64 md:top-44 lg:top-56 max-w-11 max-h-11 md:max-w-14 md:max-h-14 animate-[spin_3s_infinite]"
//           />
//         </motion.section>
//       </div>
//     </header>
//   );
// };

// export default Header;
'use client'
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import * as motion from "framer-motion/client";

const Header = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // IPTV banner data with actual image URLs
  const bannerSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=600&fit=crop",
      title: "PREMIUM IPTV CONTENT",
      subtitle: "4000+ Live Channels & 10,000+ Movies",
      buttonText: "Subscribe Now"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&h=600&fit=crop",
      title: "BEST STREAMING EXPERIENCE",
      subtitle: "4K Ultra HD Quality & Multi-Device Support",
      buttonText: "View Plans"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1489599809505-f2d4c65055bc?w=800&h=600&fit=crop",
      title: "WORLDWIDE CHANNELS",
      subtitle: "Sports, News, Entertainment & More",
      buttonText: "Explore Channels"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1586899028174-e7098604235b?w=800&h=600&fit=crop",
      title: "24/7 CUSTOMER SUPPORT",
      subtitle: "Reliable Service with 99.9% Uptime",
      buttonText: "Get Started"
    }
  ];

  // Auto slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [bannerSlides.length]);

  return (
    <header className="bg-[#0A0A0A] pt-10 md:pt-24 overflow-hidden">
      <div className="md:max-w-frame mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        <section className="max-w-frame px-4">
          <motion.h2
            initial={{ y: "100px", opacity: 0, rotate: 10 }}
            whileInView={{ y: "0", opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn([
              integralCF.className,
              "text-4xl lg:text-[64px] lg:leading-[64px] mb-5 lg:mb-8 text-white",
            ])}
          >
            BEST IPTV STREAMING SERVICE
          </motion.h2>
          <motion.p
            initial={{ y: "100px", opacity: 0 }}
            whileInView={{ y: "0", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 text-sm lg:text-base mb-6 lg:mb-8 max-w-[545px]"
          >
            Experience premium IPTV service with thousands of live channels, 
            movies, series, and sports events in crystal-clear HD quality.
          </motion.p>
          <motion.div
            initial={{ y: "100px", opacity: 0 }}
            whileInView={{ y: "0", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <Link
              href="/subscription"
              className="w-full md:w-52 mb-5 md:mb-12 inline-block text-center bg-blue-600 hover:bg-blue-700 transition-all text-white px-14 py-4 rounded-full hover:animate-pulse"
            >
              Start Free Trial
            </Link>
          </motion.div>
          <motion.div
            initial={{ y: "100px", opacity: 0 }}
            whileInView={{ y: "0", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex md:h-full md:max-h-11 lg:max-h-[52px] xl:max-h-[68px] items-center justify-center md:justify-start flex-wrap sm:flex-nowrap md:space-x-3 lg:space-x-6 xl:space-x-8 md:mb-[116px]"
          >
            <div className="flex flex-col">
              <span className="font-bold text-2xl md:text-xl lg:text-3xl xl:text-[40px] xl:mb-2 text-white">
                <AnimatedCounter from={0} to={4000} />+
              </span>
              <span className="text-xs xl:text-base text-gray-400 text-nowrap">
                Live Channels
              </span>
            </div>
            <Separator
              className="ml-6 md:ml-0 h-12 md:h-full bg-gray-600"
              orientation="vertical"
            />
            <div className="flex flex-col ml-6 md:ml-0">
              <span className="font-bold text-2xl md:text-xl lg:text-3xl xl:text-[40px] xl:mb-2 text-white">
                <AnimatedCounter from={0} to={10000} />+
              </span>
              <span className="text-xs xl:text-base text-gray-400 text-nowrap">
                Movies & Series
              </span>
            </div>
            <Separator
              className="hidden sm:block sm:h-12 md:h-full ml-6 md:ml-0 bg-gray-600"
              orientation="vertical"
            />
            <div className="flex flex-col w-full text-center sm:w-auto sm:text-left mt-3 sm:mt-0 sm:ml-6 md:ml-0">
              <span className="font-bold text-2xl md:text-xl lg:text-3xl xl:text-[40px] xl:mb-2 text-white">
                <AnimatedCounter from={0} to={50000} />+
              </span>
              <span className="text-xs xl:text-base text-gray-400 text-nowrap">
                Happy Users
              </span>
            </div>
          </motion.div>
        </section>

        {/* IPTV Banner Slider Section */}
        <motion.section
          initial={{ y: "100px", opacity: 0, rotate: 10 }}
          whileInView={{ y: "0", opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 2.3, duration: 0.8 }}
          className="relative md:px-4 min-h-[400px] md:min-h-[500px] rounded-lg overflow-hidden"
        >
          {/* Banner Slider */}
          <div className="relative w-full h-full">
            {bannerSlides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Background Image with Overlay */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                
                {/* Dark Overlay for better text visibility */}
                <div className="absolute inset-0 bg-black/50" />
                
                {/* Content at Bottom Left */}
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 max-w-[80%] md:max-w-[70%]">
                  <motion.h3
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-2"
                  >
                    {slide.title}
                  </motion.h3>
                  <motion.p
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-gray-200 text-sm md:text-base mb-4"
                  >
                    {slide.subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <Link
                      href="/shop"
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all hover:scale-105"
                    >
                      {slide.buttonText}
                    </Link>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 right-4 flex space-x-2">
            {bannerSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-blue-500' : 'bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.section>
      </div>
    </header>
  );
};

export default Header;