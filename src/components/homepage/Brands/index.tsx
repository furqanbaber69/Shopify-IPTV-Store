// import Image from "next/image";
// import React from "react";

// const brandsData: { id: string; srcUrl: string }[] = [
//   {
//     id: "nextflix",
//     srcUrl: "/icons/netflix-logo.png",
//   },
//   {
//     id: "prime",
//     srcUrl: "/icons/prime.png",
//   },
//   {
//     id: "hbo",
//     srcUrl: "/icons/hbo.png",
//   },
//   {
//     id: "hulu",
//     srcUrl: "/icons/hulu.png",
//   },
//   {
//     id: "calvin-klein",
//     srcUrl: "/icons/calvin-klein-logo.svg",
//   },
// ];

// const Brands = () => {
//   return (
//     <div className="bg-black">
//       <div className="max-w-frame mx-auto flex flex-wrap items-center justify-center md:justify-between py-5 md:py-0 sm:px-4 xl:px-0 space-x-7">
//         {brandsData.map((brand) => (
//           <Image
//             key={brand.id}
//             priority
//             src={brand.srcUrl}
//             height={100}
//             width={100}
//             alt={brand.id}
//             className="h-auto w-auto max-w-[116px] lg:max-w-48 max-h-[40px] lg:max-h-9 my-5 md:my-11"
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Brands;
'use client'
import React from "react";

const brandsData: { id: string; text: string; customClass?: string }[] = [
  {
    id: "netflix",
    text: "NETFLIX",
    customClass: "netflix-font"
  },
  {
    id: "prime",
    text: "prime video",
    customClass: "amazon-font"
  },
  {
    id: "hbo",
    text: "hbo",
    customClass: "hbo-font"
  },
  {
    id: "hulu",
    text: "hulu",
    customClass: "hulu-font"
  },
  {
    id: "vox",
    text: "vox",
    customClass: "ck-font"
  },
];

const Brands = () => {
  return (
    <div className="bg-black lg:my-6">
      <style jsx global>{`
        @import url('https://fonts.cdnfonts.com/css/netflix-font');
        
        .netflix-font {
          font-family: 'Netflix Font', sans-serif;
          font-weight: 900;
          color: #e50914;
          font-size: 28px;
        }
        
        .amazon-font {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 600;
          color: #00A8E1;
          font-size: 20px;
          text-transform: lowercase;
        }
        
        .hbo-font {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 700;
          color: #ffffff;
          font-size: 24px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .hulu-font {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 600;
          color: #1CE783;
          font-size: 26px;
        }
        
        .ck-font {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 300;
          color: #ffffff;
          font-size: 18px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
      `}</style>
      
      <div className="max-w-frame mx-auto flex flex-wrap items-center justify-center md:justify-between py-5 md:py-0 sm:px-4 xl:px-0 space-x-7">
        {brandsData.map((brand) => (
          <div key={brand.id} className="my-5 md:my-11 flex items-center justify-center">
            <h3 className={brand.customClass}>
              {brand.text}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;