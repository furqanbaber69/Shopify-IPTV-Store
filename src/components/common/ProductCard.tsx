import React from "react";
import Rating from "../ui/Rating";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product.types";

type ProductCardProps = {
  data: Product;
};

const ProductCard = ({ data }: ProductCardProps) => {
  return (
    <Link
      href={`/shop/product/${data.id}/${data.title.split(" ").join("-")}`}
      className="flex flex-col items-start aspect-auto"
    >
      <div className="bg-[#F0EEED] rounded-[13px] lg:rounded-[20px] w-full lg:max-w-[295px] aspect-square mb-2.5 xl:mb-4 overflow-hidden">
        <Image
          src={data.srcUrl}
          width={295}
          height={298}
          className="rounded-md w-full h-full object-contain hover:scale-110 transition-all duration-500"
          alt={data.title}
          priority
        />
      </div>
      <strong className="text-black xl:text-xl">{data.title}</strong>
      <div className="flex items-end mb-1 xl:mb-2">
        <Rating
          initialValue={data.rating}
          allowFraction
          SVGclassName="inline-block"
          emptyClassName="fill-gray-50"
          size={19}
          readonly
        />
        <span className="text-black text-xs xl:text-sm ml-[11px] xl:ml-[13px] pb-0.5 xl:pb-0">
          {data.rating.toFixed(1)}
          <span className="text-black/60">/5</span>
        </span>
      </div>
      <div className="flex items-center space-x-[5px] xl:space-x-2.5">
        {data.discount.percentage > 0 ? (
          <span className="font-bold text-black text-xl xl:text-2xl">
            {`$${Math.round(
              data.price - (data.price * data.discount.percentage) / 100
            )}`}
          </span>
        ) : data.discount.amount > 0 ? (
          <span className="font-bold text-black text-xl xl:text-2xl">
            {`$${data.price - data.discount.amount}`}
          </span>
        ) : (
          <span className="font-bold text-black text-xl xl:text-2xl">
            ${data.price}
          </span>
        )}
        {data.discount.percentage > 0 && (
          <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
            ${data.price}
          </span>
        )}
        {data.discount.amount > 0 && (
          <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
            ${data.price}
          </span>
        )}
        {data.discount.percentage > 0 ? (
          <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
            {`-${data.discount.percentage}%`}
          </span>
        ) : (
          data.discount.amount > 0 && (
            <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
              {`-$${data.discount.amount}`}
            </span>
          )
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
// 'use client'
// import React from "react";
// import Rating from "../ui/Rating";
// import Image from "next/image";
// import Link from "next/link";
// import { Product } from "@/types/product.types";

// type ProductCardProps = {
//   data: Product;
// };

// const streamingServices = {
//   netflix: {
//     logo: "/images/netflix-logo.png",
//     url: "https://www.netflix.com",
//     color: "#E50914"
//   },
//   hulu: {
//     logo: "/images/hulu-logo.png",
//     url: "https://www.hulu.com",
//     color: "#1CE783"
//   },
//   "amazon-prime": {
//     logo: "/images/amazon-prime-logo.png",
//     url: "https://www.primevideo.com",
//     color: "#00A8E1"
//   },
//   hbo: {
//     logo: "/images/hbo-logo.png",
//     url: "https://www.hbomax.com",
//     color: "#521B74"
//   }
// };

// const ProductCard = ({ data }: ProductCardProps) => {
//   const getStreamingService = () => {
//     const title = data.title.toLowerCase();
    
//     if (title.includes("netflix")) return "netflix";
//     if (title.includes("hulu")) return "hulu";
//     if (title.includes("amazon") || title.includes("prime")) return "amazon-prime";
//     if (title.includes("hbo")) return "hbo";
    
//     return "netflix";
//   };

//   const service = getStreamingService();
//   const serviceConfig = streamingServices[service as keyof typeof streamingServices];

//   return (
//     <div className="flex flex-col items-start aspect-auto">
//       <Link
//         href={`/shop/product/${data.id}/${data.title.split(" ").join("-")}`}
//         className="w-full"
//       >
//         <div className="bg-[#F0EEED] rounded-[13px] lg:rounded-[20px] w-full lg:max-w-[295px] aspect-square mb-2.5 xl:mb-4 overflow-hidden relative">
//           <Image
//             src={data.srcUrl}
//             width={295}
//             height={298}
//             className="rounded-md w-full h-full object-contain hover:scale-110 transition-all duration-500"
//             alt={data.title}
//             priority
//           />
          
//           {/* Streaming Service Logo Badge */}
//           <div 
//             className="absolute top-2 right-2 bg-white/90 rounded-lg p-1.5 shadow-md"
//             style={{ border: `2px solid ${serviceConfig.color}` }}
//           >
//             <Image
//               src={serviceConfig.logo}
//               width={32}
//               height={32}
//               className="w-8 h-8 object-contain"
//               alt={`${service} logo`}
//             />
//           </div>
//         </div>
        
//         <strong className="text-black xl:text-xl">{data.title}</strong>
//         <div className="flex items-end mb-1 xl:mb-2">
//           <Rating
//             initialValue={data.rating}
//             allowFraction
//             SVGclassName="inline-block"
//             emptyClassName="fill-gray-50"
//             size={19}
//             readonly
//           />
//           <span className="text-black text-xs xl:text-sm ml-[11px] xl:ml-[13px] pb-0.5 xl:pb-0">
//             {data.rating.toFixed(1)}
//             <span className="text-black/60">/5</span>
//           </span>
//         </div>
//         <div className="flex items-center space-x-[5px] xl:space-x-2.5">
//           {data.discount.percentage > 0 ? (
//             <span className="font-bold text-black text-xl xl:text-2xl">
//               {`$${Math.round(
//                 data.price - (data.price * data.discount.percentage) / 100
//               )}`}
//             </span>
//           ) : data.discount.amount > 0 ? (
//             <span className="font-bold text-black text-xl xl:text-2xl">
//               {`$${data.price - data.discount.amount}`}
//             </span>
//           ) : (
//             <span className="font-bold text-black text-xl xl:text-2xl">
//               ${data.price}
//             </span>
//           )}
//           {data.discount.percentage > 0 && (
//             <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
//               ${data.price}
//             </span>
//           )}
//           {data.discount.amount > 0 && (
//             <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
//               ${data.price}
//             </span>
//           )}
//           {data.discount.percentage > 0 ? (
//             <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
//               {`-${data.discount.percentage}%`}
//             </span>
//           ) : (
//             data.discount.amount > 0 && (
//               <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
//                 {`-$${data.discount.amount}`}
//               </span>
//             )
//           )}
//         </div>
//       </Link>
      
//       {/* Streaming Service Button */}
//       <a
//         href={serviceConfig.url}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="w-full mt-2 py-2 px-4 rounded-lg text-white font-medium text-center transition-all hover:opacity-90"
//         style={{ backgroundColor: serviceConfig.color }}
//       >
//         Watch on {service.charAt(0).toUpperCase() + service.slice(1)}
//       </a>
//     </div>
//   );
// };

// export default ProductCard;