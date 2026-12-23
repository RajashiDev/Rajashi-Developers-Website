
// "use client";

// import Image from "next/image";
// import { useState, useEffect } from "react";
// import {
//   ArrowUpRight,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// const services = [
//   {
//     num: "01",
//     title: "Residential development",
//     desc: "Planning and development of premium homes, led by the proposed Kaiserhof Park Street residences in Kolkata.",
//     images: [
//       "/images/galary/residential-1.png",
//       "/images/galary/residential-2.png",
//       "/images/galary/residential-3.png",
//       "/images/galary/residential-4.png",
//       "/images/galary/residential-5.png",
//       "/images/galary/residential-6.png",
//       "/images/galary/residential-7.png",
//       "/images/galary/residential-8.png",
//       "/images/galary/residential-9.png",
//     ],
//   },
//   {
//     num: "02",
//     title: "Industrial parks & infrastructure",
//     desc: "Land evaluation, master planning and proposed industrial sites and shared infrastructure in Uttar Pradesh.",
//     images: [
//       "/images/galary/industrial-1.png",
//       "/images/galary/industrial-2.png",
//       "/images/galary/industrial-3.avif",
//     ],
//   },
//   {
//     num: "03",
//     title: "Construction services",
//     desc: "Site preparation, electrical works, construction supervision, material handling and maintenance support.",
//     images: [
//       "/images/galary/construction-1.png",
//       "/images/galary/construction-2.png",
//       "/images/galary/construction-3.png",
//     ],
//   },
//   {
//     num: "04",
//     title: "Construction materials supply",
//     desc: "Procurement and supply of cement, steel, sand and aggregates for development activities and third-party customers.",
//     images: [
//       "/images/galary/materials-1.png",
//       "/images/galary/materials-2.png",
//       "/images/galary/materials-3.png",
//     ],
//   },
// ];

// type Service = {
//   num: string;
//   title: string;
//   desc: string;
//   images: string[];
// };

// // IMAGE SLIDER
// function ServiceSlider({ service }: { service: Service }) {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const totalImages = service.images.length;

//   const nextSlide = () => {
//     setActiveIndex((prev) => (prev + 1) % totalImages);
//   };

//   const prevSlide = () => {
//     setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
//   };

//   return (
//     <div style={{ width: "100%" }}>

//       {/* IMAGE SLIDER */}
//       <div
//         style={{
//           position: "relative",
//           width: "100%",
//           aspectRatio: "16 / 10",
//           overflow: "hidden",
//           background: "#E9E6DF",
//         }}
//       >
//         {service.images.map((image, index) => (
//           <div
//             key={image}
//             style={{
//               position: "absolute",
//               inset: 0,
//               opacity: activeIndex === index ? 1 : 0,
//               transform:
//                 activeIndex === index ? "scale(1)" : "scale(1.05)",
//               transition: "opacity 700ms ease, transform 700ms ease",
//             }}
//           >
//             <Image
//               src={image}
//               alt={`${service.title} - Image ${index + 1}`}
//               fill
//               priority={service.num === "01" && index === 0}
//               sizes="(max-width: 768px) 100vw, 50vw"
//               style={{ objectFit: "cover" }}
//             />
//           </div>
//         ))}

//         {/* IMAGE GRADIENT */}
//         <div
//           style={{
//             position: "absolute",
//             inset: 0,
//             background:
//               "linear-gradient(to top, rgba(0,0,0,0.4), transparent 45%)",
//             pointerEvents: "none",
//           }}
//         />

//         {/* IMAGE COUNTER */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: "20px",
//             left: "20px",
//             zIndex: 2,
//             padding: "9px 16px",
//             border: "1px solid rgba(255,255,255,0.4)",
//             borderRadius: "30px",
//             background: "rgba(0,0,0,0.3)",
//             color: "#fff",
//             fontSize: "14px",
//             letterSpacing: "2px",
//             backdropFilter: "blur(10px)",
//           }}
//         >
//           {String(activeIndex + 1).padStart(2, "0")}
//           <span style={{ margin: "0 8px", opacity: 0.5 }}>/</span>
//           {String(totalImages).padStart(2, "0")}
//         </div>

//         {/* ARROW BUTTONS */}
//         {totalImages > 1 && (
//           <div
//             style={{
//               position: "absolute",
//               bottom: "15px",
//               right: "15px",
//               zIndex: 3,
//               display: "flex",
//               gap: "10px",
//             }}
//           >
//             <button
//               type="button"
//               onClick={prevSlide}
//               aria-label="Previous image"
//               style={arrowStyle}
//             >
//               <ChevronLeft size={24} />
//             </button>

//             <button
//               type="button"
//               onClick={nextSlide}
//               aria-label="Next image"
//               style={arrowStyle}
//             >
//               <ChevronRight size={24} />
//             </button>
//           </div>
//         )}
//       </div>

//       {/* SLIDER INDICATORS */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "8px",
//           marginTop: "18px",
//         }}
//       >
//         {service.images.map((_, index) => (
//           <button
//             key={index}
//             type="button"
//             onClick={() => setActiveIndex(index)}
//             aria-label={`Show image ${index + 1}`}
//             style={{
//               width: activeIndex === index ? "40px" : "20px",
//               height: "4px",
//               padding: 0,
//               border: "none",
//               borderRadius: "5px",
//               background:
//                 activeIndex === index ? "#B99A63" : "#D8D2C6",
//               cursor: "pointer",
//               transition: "all 300ms ease",
//             }}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// // ARROW STYLE
// const arrowStyle = {
//   width: "46px",
//   height: "46px",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   borderRadius: "50%",
//   border: "1px solid rgba(255,255,255,0.7)",
//   background: "rgba(0,0,0,0.3)",
//   color: "#fff",
//   cursor: "pointer",
//   backdropFilter: "blur(8px)",
//   transition: "all 300ms ease",
// };

// // EXPERTISE SECTION
// export function Expertise() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const updateScreen = () => {
//       setIsMobile(window.innerWidth <= 650);
//     };

//     updateScreen();

//     window.addEventListener("resize", updateScreen);

//     return () => window.removeEventListener("resize", updateScreen);
//   }, []);

//   return (
//     <section
//       className="section expertise"
//       id="expertise"
//       style={{ width: "100%" }}
//     >

//       {/* SECTION HEADING */}
//       <div
//         className="section-heading"
//         style={{ marginBottom: "65px" }}
//       >
//         <div>
//           <span
//             className="eyebrow"
//             style={{
//               fontSize: "15px",
//               letterSpacing: "2px",
//             }}
//           >
//             <i /> WHAT WE DO
//           </span>

//           <h2
//             style={{
//               fontSize: isMobile
//                 ? "34px"
//                 : "clamp(38px, 4vw, 54px)",
//               lineHeight: 1.2,
//               fontWeight: 500,
//             }}
//           >
//             Four capabilities.
//             <br />
//             <em>One considered approach.</em>
//           </h2>
//         </div>

//         {/* SECTION DESCRIPTION */}
//         {/* 
//         <p>
//           Our business verticals bring together development,
//           delivery and the materials that support construction.
//         </p> 
//         */}
//       </div>

//       {/* SERVICE SECTIONS */}
//       <div
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           gap: isMobile ? "55px" : "90px",
//           marginTop: "50px",
//         }}
//       >
//         {services.map((service, index) => {
//           const reverse = index % 2 !== 0 && !isMobile;

//           return (
//             <article
//               key={service.num}
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: isMobile
//                   ? "1fr"
//                   : reverse
//                     ? "0.85fr 1.15fr"
//                     : "1.15fr 0.85fr",
//                 alignItems: "center",
//                 gap: isMobile ? "15px" : "75px",
//                 width: "100%",
//               }}
//             >

//               {/* IMAGE */}
//               <div
//                 style={{
//                   width: "100%",
//                   minWidth: 0,
//                   order: reverse ? 2 : 1,
//                 }}
//               >
//                 <ServiceSlider service={service} />
//               </div>

//               {/* CONTENT */}
//               <div
//                 style={{
//                   position: "relative",
//                   padding: isMobile ? "20px 5px" : "35px 15px",
//                   order: reverse ? 1 : 2,
//                 }}
//               >

//                 {/* SERVICE NUMBER */}
//                 <span
//                   style={{
//                     display: "block",
//                     marginBottom: isMobile ? "18px" : "28px",
//                     fontSize: isMobile ? "50px" : "70px",
//                     lineHeight: 1,
//                     fontWeight: 300,
//                     color: "#C4A46B",
//                   }}
//                 >
//                   {service.num}
//                 </span>

//                 {/* EXPERTISE LABEL */}
//                 <span
//                   className="eyebrow"
//                   style={{
//                     fontSize: "15px",
//                     letterSpacing: "2px",
//                   }}
//                 >
//                   <i /> OUR EXPERTISE
//                 </span>

//                 {/* SERVICE TITLE */}
//                 <h3
//                   style={{
//                     maxWidth: "550px",
//                     margin: "20px 0",
//                     fontSize: isMobile
//                       ? "32px"
//                       : "clamp(34px, 3.5vw, 50px)",
//                     lineHeight: 1.2,
//                     fontWeight: 500,
//                   }}
//                 >
//                   {service.title}
//                 </h3>

//                 {/* SERVICE DESCRIPTION */}
//                 <p
//                   style={{
//                     maxWidth: "480px",
//                     fontSize: isMobile ? "16px" : "18px",
//                     lineHeight: 1.9,
//                     color: "#77736B",
//                   }}
//                 >
//                   {service.desc}
//                 </p>

//                 {/* DIVIDER */}
//                 <div
//                   style={{
//                     width: "100%",
//                     height: "1px",
//                     marginTop: "35px",
//                     background: "#DED9CE",
//                   }}
//                 />

//                 {/* BOTTOM DETAILS */}
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     marginTop: "20px",
//                   }}
//                 >
//                   <span
//                     style={{
//                       fontSize: "14px",
//                       letterSpacing: "3px",
//                       color: "#A18A64",
//                     }}
//                   >
//                     0{index + 1} / 04
//                   </span>

//                   <ArrowUpRight
//                     size={23}
//                     color="#B99A63"
//                   />
//                 </div>

//               </div>
//             </article>
//           );
//         })}
//       </div>
//     </section>
//   );
// }



"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    num: "01",
    title: "Residential development",
    desc: "We explore residential opportunities in Kolkata and beyond, including the proposed Kaiserhof Park Street development and a joint development opportunity in central Siliguri. Our approach considers privacy, daylight, circulation, shared spaces and the relationship between each development and its surroundings.",
    images: [
      "/images/galary/residential-1.png",
      "/images/galary/residential-2.png",
      "/images/galary/residential-3.png",
      "/images/galary/residential-4.png",
      "/images/galary/residential-5.png",
      "/images/galary/residential-6.png",
      "/images/galary/residential-7.png",
      "/images/galary/residential-8.png",
      "/images/galary/residential-9.png",
    ],
  },
  {
    num: "02",
    title: "Commercial & industrial development",
    desc: "We assess commercial and industrial opportunities with attention to site access, practical layouts and infrastructure. This includes a proposed commercial development near Sealdah, industrial opportunities in Uttar Pradesh and an early-stage industrial site assessment in Champa, Chhattisgarh.",
    images: [
      "/images/galary/industrial-1.png",
      "/images/galary/industrial-2.png",
      "/images/galary/industrial-3.avif",
    ],
  },
  {
    num: "03",
    title: "Construction services",
    desc: "Depending on the assignment, our construction support includes site preparation, electrical works, construction supervision, material handling and maintenance. We focus on coordinating practical requirements throughout the work.",
    images: [
      "/images/galary/construction-1.png",
      "/images/galary/construction-2.png",
      "/images/galary/construction-3.png",
    ],
  },
  {
    num: "04",
    title: "Construction materials supply",
    desc: "We procure and supply cement, steel, sand, aggregates and other construction inputs for our own development activities and third-party customers. Our work includes coordinating material specifications, quantities and delivery schedules.",
    images: [
      "/images/galary/materials-1.png",
      "/images/galary/materials-2.png",
      "/images/galary/materials-3.png",
    ],
  },
];

type Service = {
  num: string;
  title: string;
  desc: string;
  images: string[];
};

// IMAGE SLIDER
function ServiceSlider({ service }: { service: Service }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const totalImages = service.images.length;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalImages);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  return (
    <div style={{ width: "100%" }}>
      {/* IMAGE SLIDER */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          background: "#E9E6DF",
        }}
      >
        {service.images.map((image, index) => (
          <div
            key={image}
            style={{
              position: "absolute",
              inset: 0,
              opacity: activeIndex === index ? 1 : 0,
              transform:
                activeIndex === index ? "scale(1)" : "scale(1.05)",
              transition: "opacity 700ms ease, transform 700ms ease",
            }}
          >
            <Image
              src={image}
              alt={`${service.title} - Image ${index + 1}`}
              fill
              priority={service.num === "01" && index === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}

        {/* IMAGE GRADIENT */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.4), transparent 45%)",
            pointerEvents: "none",
          }}
        />

        {/* IMAGE COUNTER */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            zIndex: 2,
            padding: "9px 16px",
            border: "1px solid rgba(255,255,255,0.4)",
            borderRadius: "30px",
            background: "rgba(0,0,0,0.3)",
            color: "#fff",
            fontSize: "14px",
            letterSpacing: "2px",
            backdropFilter: "blur(10px)",
          }}
        >
          {String(activeIndex + 1).padStart(2, "0")}
          <span style={{ margin: "0 8px", opacity: 0.5 }}>/</span>
          {String(totalImages).padStart(2, "0")}
        </div>

        {/* ARROW BUTTONS */}
        {totalImages > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "15px",
              right: "15px",
              zIndex: 3,
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous image"
              style={arrowStyle}
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next image"
              style={arrowStyle}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </div>

      {/* SLIDER INDICATORS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginTop: "18px",
        }}
      >
        {service.images.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show image ${index + 1}`}
            style={{
              width: activeIndex === index ? "40px" : "20px",
              height: "4px",
              padding: 0,
              border: "none",
              borderRadius: "5px",
              background:
                activeIndex === index ? "#B99A63" : "#D8D2C6",
              cursor: "pointer",
              transition: "all 300ms ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ARROW STYLE
const arrowStyle = {
  width: "46px",
  height: "46px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,0.7)",
  background: "rgba(0,0,0,0.3)",
  color: "#fff",
  cursor: "pointer",
  backdropFilter: "blur(8px)",
  transition: "all 300ms ease",
};

// EXPERTISE SECTION
export function Expertise() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateScreen = () => {
      setIsMobile(window.innerWidth <= 650);
    };

    updateScreen();

    window.addEventListener("resize", updateScreen);

    return () => window.removeEventListener("resize", updateScreen);
  }, []);

  return (
    <section
      className="section expertise"
      id="expertise"
      style={{ width: "100%" }}
    >
      {/* SECTION HEADING */}
      <div
        className="section-heading"
        style={{ marginBottom: "65px" }}
      >
        <div>
          <span
            className="eyebrow"
            style={{
              fontSize: "15px",
              letterSpacing: "2px",
            }}
          >
            <i /> WHAT WE DO
          </span>

          <h2
            style={{
              fontSize: isMobile
                ? "34px"
                : "clamp(38px, 4vw, 54px)",
              lineHeight: 1.2,
              fontWeight: 500,
            }}
          >
            Development, construction
            <br />
            <em>and materials supply.</em>
          </h2>
        </div>
      </div>

      {/* SERVICE SECTIONS */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: isMobile ? "55px" : "90px",
          marginTop: "50px",
        }}
      >
        {services.map((service, index) => {
          const reverse = index % 2 !== 0 && !isMobile;

          return (
            <article
              key={service.num}
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : reverse
                    ? "0.85fr 1.15fr"
                    : "1.15fr 0.85fr",
                alignItems: "center",
                gap: isMobile ? "15px" : "75px",
                width: "100%",
              }}
            >
              {/* IMAGE */}
              <div
                style={{
                  width: "100%",
                  minWidth: 0,
                  order: reverse ? 2 : 1,
                }}
              >
                <ServiceSlider service={service} />
              </div>

              {/* CONTENT */}
              <div
                style={{
                  position: "relative",
                  padding: isMobile ? "20px 5px" : "35px 15px",
                  order: reverse ? 1 : 2,
                }}
              >
                {/* SERVICE NUMBER */}
                <span
                  style={{
                    display: "block",
                    marginBottom: isMobile ? "18px" : "28px",
                    fontSize: isMobile ? "50px" : "70px",
                    lineHeight: 1,
                    fontWeight: 300,
                    color: "#C4A46B",
                  }}
                >
                  {service.num}
                </span>

                {/* EXPERTISE LABEL */}
                <span
                  className="eyebrow"
                  style={{
                    fontSize: "15px",
                    letterSpacing: "2px",
                  }}
                >
                  <i /> OUR EXPERTISE
                </span>

                {/* SERVICE TITLE */}
                <h3
                  style={{
                    maxWidth: "550px",
                    margin: "20px 0",
                    fontSize: isMobile
                      ? "32px"
                      : "clamp(34px, 3.5vw, 50px)",
                    lineHeight: 1.2,
                    fontWeight: 500,
                  }}
                >
                  {service.title}
                </h3>

                {/* SERVICE DESCRIPTION */}
                <p
                  style={{
                    maxWidth: "480px",
                    fontSize: isMobile ? "16px" : "18px",
                    lineHeight: 1.9,
                    color: "#77736B",
                  }}
                >
                  {service.desc}
                </p>

                {/* DIVIDER */}
                <div
                  style={{
                    width: "100%",
                    height: "1px",
                    marginTop: "35px",
                    background: "#DED9CE",
                  }}
                />

                {/* BOTTOM DETAILS */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "20px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      letterSpacing: "3px",
                      color: "#A18A64",
                    }}
                  >
                    0{index + 1} / 04
                  </span>

                  <ArrowUpRight size={23} color="#B99A63" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}