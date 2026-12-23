
// import Image from "next/image";
// import { ArrowUpRight } from "lucide-react";
// import { imageUrl } from "@/lib/site";

// export function Hero() {
//   return (
//     <section
//       className="hero"
//       id="top"
//       style={{
//         position: "relative",
//       }}
//     >
//       {/* HERO IMAGE */}
//       <div className="hero-image">
//         <Image
//           src={imageUrl("photo-1600607687939-ce8a6c25118c", 2200)}
//           alt="Contemporary residential architecture"
//           fill
//           priority
//           sizes="100vw"
//         />
//       </div>

//       {/* HERO OVERLAY */}
//       <div className="hero-overlay" />

//       {/* HERO META */}
//       <div
//         className="hero-meta"
//         style={{
//           fontSize: "14px",
//           letterSpacing: "2px",
//         }}
//       >
//         <span>KOLKATA · INDIA</span>
//         <span>REAL ESTATE · INFRASTRUCTURE · CONSTRUCTION</span>
//       </div>

//       {/* HERO CONTENT */}
//       <div className="hero-copy">

//         <span
//           className="eyebrow light"
//           style={{
//             fontSize: "15px",
//             letterSpacing: "2px",
//           }}
//         >
//           <i /> DEVELOPMENT WITH A SENSE OF PLACE
//         </span>

//         <h1
//           style={{
//             fontSize: "clamp(58px, 7vw, 100px)",
//             lineHeight: 1.05,
//             fontWeight: 500,
//             marginTop: "25px",
//             marginBottom: "25px",
//           }}
//         >
//           Building with
//           <br />
//           <em>purpose.</em>
//         </h1>

//         <p
//           style={{
//             fontSize: "clamp(17px, 1.5vw, 21px)",
//             lineHeight: 1.9,
//             maxWidth: "650px",
//             marginBottom: "30px",
//           }}
//         >
//           Residential places, industrial infrastructure and construction
//           expertise — shaped around the needs of each location.
//         </p>

//       </div>

//       {/* DISCOVER RAJASHI BUTTON */}
//       <a
//         href="/about"
//         className="hero-discover-btn"
//         style={{
//           position: "absolute",
//           right: "6%",
//           top: "50%",
//           transform: "translateY(-50%)",
//           zIndex: 5,

//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           gap: "18px",

//           padding: "10px 10px 10px 25px",

//           border: "1px solid rgba(201,169,110,0.85)",
//           borderRadius: "60px",

//           background: "rgba(20,20,18,0.35)",
//           backdropFilter: "blur(12px)",
//           WebkitBackdropFilter: "blur(12px)",

//           color: "#ffffff",
//           textDecoration: "none",
//           fontSize: "16px",
//           fontWeight: 500,
//           letterSpacing: "0.5px",

//           boxShadow: "0 8px 30px rgba(0,0,0,0.12)",

//           transition: "all 350ms ease",
//         }}
//       >
//         <span>Discover Rajashi</span>

//         {/* CIRCULAR ARROW */}
//         <span
//           className="hero-discover-icon"
//           style={{
//             width: "46px",
//             height: "46px",
//             minWidth: "46px",

//             borderRadius: "50%",
//             background: "#B99A63",
//             color: "#ffffff",

//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",

//             transition: "all 350ms ease",
//           }}
//         >
//           <ArrowUpRight size={22} />
//         </span>
//       </a>

//       {/* HERO FOOTER */}
//       <div
//         className="hero-foot"
//         style={{
//           fontSize: "14px",
//           letterSpacing: "2px",
//         }}
//       >
//         <span>ESTABLISHED 2012</span>
//         <span>SCROLL TO EXPLORE ↓</span>
//       </div>

//       {/* BUTTON HOVER + RESPONSIVE STYLING */}
//       <style>{`
//         .hero-discover-btn:hover {
//           background: #B99A63 !important;
//           border-color: #B99A63 !important;
//           padding-left: 30px !important;
//           box-shadow: 0 10px 35px rgba(185,154,99,0.3) !important;
//         }

//         .hero-discover-btn:hover .hero-discover-icon {
//           background: #ffffff !important;
//           color: #B99A63 !important;
//           transform: rotate(45deg);
//         }

//         @media (max-width: 768px) {
//           .hero-discover-btn {
//             right: 20px !important;
//             top: auto !important;
//             bottom: 100px !important;
//             transform: none !important;
//             font-size: 14px !important;
//             padding: 7px 7px 7px 18px !important;
//             gap: 12px !important;
//           }

//           .hero-discover-icon {
//             width: 38px !important;
//             height: 38px !important;
//             min-width: 38px !important;
//           }
//         }

//         @media (max-width: 480px) {
//           .hero-discover-btn {
//             right: 16px !important;
//             bottom: 85px !important;
//           }
//         }
//       `}</style>

//     </section>
//   );
// }



import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { imageUrl } from "@/lib/site";

export function Hero() {
  return (
    <section
      className="hero"
      id="top"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "760px",
        height: "min(900px, 100svh)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      {/* HERO IMAGE */}
      <div
        className="hero-image"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -2,
        }}
      >
        <Image
          src={imageUrl("photo-1600607687939-ce8a6c25118c", 2200)}
          alt="Contemporary residential architecture"
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </div>

      {/* HERO OVERLAY */}
      <div
        className="hero-overlay"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background:
            "linear-gradient(90deg, rgba(12,15,12,0.82) 0%, rgba(12,15,12,0.62) 48%, rgba(12,15,12,0.25) 100%)",
        }}
      />

      {/* HERO META */}
      <div
        className="hero-meta"
        style={{
          position: "absolute",
          top: "35px",
          left: "6%",
          right: "6%",
          zIndex: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          fontSize: "13px",
          letterSpacing: "2px",
          color: "#ffffff",
        }}
      >
        <span>KOLKATA · INDIA</span>
        <span>REAL ESTATE · INFRASTRUCTURE · CONSTRUCTION</span>
      </div>

      {/* HERO CONTENT */}
      <div
        className="hero-copy"
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1200px",
          padding: "150px 6% 150px",
          boxSizing: "border-box",
          margin: "0 auto",
        }}
      >
        <span
          className="eyebrow light"
          style={{
            display: "inline-flex",
            alignItems: "center",
            fontSize: "14px",
            letterSpacing: "2px",
            marginBottom: "0",
          }}
        >
          <i /> REAL ESTATE DEVELOPMENT SINCE 2012
        </span>

        <h1
          style={{
            fontSize: "clamp(40px, 5.5vw, 76px)",
            lineHeight: 1.12,
            fontWeight: 500,
            marginTop: "22px",
            marginBottom: "24px",
            maxWidth: "950px",
            color: "#ffffff",
            overflowWrap: "break-word",
          }}
        >
          Thoughtfully Planned
          <br />
          Real Estate and
          <br />
          <em>Infrastructure Developments</em>
        </h1>

        <p
          style={{
            fontSize: "clamp(16px, 1.35vw, 20px)",
            lineHeight: 1.8,
            maxWidth: "650px",
            width: "100%",
            margin: "0",
            color: "rgba(255,255,255,0.88)",
          }}
        >
          Rajashi Developers is a Kolkata-based real estate development
          company working across residential development, industrial parks
          and infrastructure, construction services, and building materials
          supply.
        </p>
      </div>

      {/* DISCOVER RAJASHI BUTTON */}
      <a
        href="/about"
        className="hero-discover-btn"
        style={{
          position: "absolute",
          right: "6%",
          bottom: "125px",
          zIndex: 5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "15px",
          padding: "9px 9px 9px 22px",
          border: "1px solid rgba(201,169,110,0.85)",
          borderRadius: "60px",
          background: "rgba(20,20,18,0.4)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          color: "#ffffff",
          textDecoration: "none",
          fontSize: "15px",
          fontWeight: 500,
          letterSpacing: "0.5px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          transition: "all 350ms ease",
        }}
      >
        <span>Discover Rajashi</span>

        <span
          className="hero-discover-icon"
          style={{
            width: "44px",
            height: "44px",
            minWidth: "44px",
            borderRadius: "50%",
            background: "#B99A63",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 350ms ease",
          }}
        >
          <ArrowUpRight size={22} />
        </span>
      </a>

      {/* HERO FOOTER */}
      <div
        className="hero-foot"
        style={{
          position: "absolute",
          bottom: "30px",
          left: "6%",
          right: "6%",
          zIndex: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "15px",
          color: "#ffffff",
          fontSize: "12px",
          letterSpacing: "2px",
        }}
      >
        <span>ESTABLISHED 2012</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

      {/* RESPONSIVE CSS */}
      <style>{`
        .hero-discover-btn:hover {
          background: #B99A63 !important;
          border-color: #B99A63 !important;
          box-shadow: 0 10px 35px rgba(185,154,99,0.3) !important;
        }

        .hero-discover-btn:hover .hero-discover-icon {
          background: #ffffff !important;
          color: #B99A63 !important;
          transform: rotate(45deg);
        }

        @media (max-width: 900px) {
          .hero {
            min-height: 720px !important;
            height: auto !important;
          }

          .hero-copy {
            padding: 145px 5% 190px !important;
          }

          .hero-discover-btn {
            right: 5% !important;
            bottom: 105px !important;
          }

          .hero-meta {
            left: 5% !important;
            right: 5% !important;
          }
        }

        @media (max-width: 650px) {
          .hero {
            min-height: 760px !important;
            height: auto !important;
          }

          .hero-meta {
            top: 24px !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 8px !important;
            font-size: 10px !important;
            letter-spacing: 1.3px !important;
          }

          .hero-copy {
            padding: 125px 22px 210px !important;
          }

          .hero-copy h1 {
            font-size: clamp(36px, 9vw, 52px) !important;
            line-height: 1.15 !important;
            margin-top: 20px !important;
            margin-bottom: 20px !important;
          }

          .hero-copy p {
            font-size: 16px !important;
            line-height: 1.75 !important;
            max-width: 100% !important;
          }

          .hero-discover-btn {
            right: 22px !important;
            left: 22px !important;
            bottom: 85px !important;
            width: fit-content !important;
            font-size: 14px !important;
            padding: 7px 7px 7px 18px !important;
            gap: 12px !important;
          }

          .hero-discover-icon {
            width: 38px !important;
            height: 38px !important;
            min-width: 38px !important;
          }

          .hero-foot {
            left: 22px !important;
            right: 22px !important;
            bottom: 20px !important;
            font-size: 9px !important;
            letter-spacing: 1px !important;
          }
        }

        @media (max-width: 380px) {
          .hero-copy h1 {
            font-size: 34px !important;
          }

          .hero-copy {
            padding-left: 18px !important;
            padding-right: 18px !important;
          }

          .hero-foot {
            left: 18px !important;
            right: 18px !important;
            font-size: 8px !important;
          }
        }
      `}</style>
    </section>
  );
}
