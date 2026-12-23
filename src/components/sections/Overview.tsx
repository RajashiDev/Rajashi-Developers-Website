
// import { ArrowUpRight } from "lucide-react";

// export function Overview() {
//   return (
//     <section className="overview section" id="overview">

//       {/* OVERVIEW TOP */}
//       <div
//         className="overview-top"
//         style={{
//           marginBottom: "35px",
//         }}
//       >
//         <span
//           className="eyebrow"
//           style={{
//             fontSize: "15px",
//             letterSpacing: "2px",
//           }}
//         >
//           <i /> AT A GLANCE
//         </span>

//         <span
//           className="overview-index"
//           style={{
//             fontSize: "14px",
//             letterSpacing: "2px",
//           }}
//         >
//           01 / RAJASHI DEVELOPERS
//         </span>
//       </div>

//       {/* OVERVIEW CONTENT */}
//       <div className="overview-grid">

//         <h2
//           style={{
//             fontSize: "clamp(36px, 4.5vw, 58px)",
//             lineHeight: 1.2,
//             fontWeight: 500,
//           }}
//         >
//           Development
//           <br />
//           that begins with <em>understanding.</em>
//         </h2>

//         <div>

//           {/* LEAD PARAGRAPH */}
//           <p
//             className="lead"
//             style={{
//               fontSize: "22px",
//               lineHeight: 1.8,
//               fontWeight: 500,
//               marginBottom: "20px",
//             }}
//           >
//             Rajashi Developers Private Limited is a Kolkata-based real estate
//             development company established in 2012.
//           </p>

//           {/* DESCRIPTION */}
//           <p
//             style={{
//               fontSize: "20px",
//               lineHeight: 1.9,
//               fontWeight: 400,
//               marginBottom: "25px",
//             }}
//           >
//             Our work spans residential development, industrial parks and
//             infrastructure, construction services, and the procurement and
//             supply of construction materials. Each opportunity begins with
//             the location, the potential of the land and the people who will
//             use the finished place.
//           </p>

//           {/* KNOW RAJASHI LINK */}
//           <a
//             className="text-link"
//             href="/about"
//             style={{
//               fontSize: "20px",
//               lineHeight: 1.8,
//               fontWeight: 500,
//               display: "inline-flex",
//               alignItems: "center",
//               gap: "10px",
//             }}
//           >
//             Know Rajashi
//             <ArrowUpRight size={25} />
//           </a>

//         </div>
//       </div>

//       {/* OVERVIEW STATS */}
//       {/*
//       <div className="overview-stats">
//         <div>
//           <strong>2012</strong>
//           <span>YEAR ESTABLISHED</span>
//         </div>
//         <div>
//           <strong>04</strong>
//           <span>BUSINESS VERTICALS</span>
//         </div>
//         <div>
//           <strong>02</strong>
//           <span>KEY DEVELOPMENT REGIONS</span>
//         </div>
//       </div>
//       */}

//     </section>
//   );
// }



import { ArrowUpRight } from "lucide-react";

export function Overview() {
  return (
    <section className="overview section" id="overview">
      {/* OVERVIEW TOP */}
      <div
        className="overview-top"
        style={{
          marginBottom: "35px",
        }}
      >
        <span
          className="eyebrow"
          style={{
            fontSize: "15px",
            letterSpacing: "2px",
          }}
        >
          <i /> AT A GLANCE
        </span>

        <span
          className="overview-index"
          style={{
            fontSize: "14px",
            letterSpacing: "2px",
          }}
        >
          01 / RAJASHI DEVELOPERS
        </span>
      </div>

      {/* OVERVIEW CONTENT */}
      <div className="overview-grid">
        <h2
          style={{
            fontSize: "clamp(36px, 4.5vw, 58px)",
            lineHeight: 1.2,
            fontWeight: 500,
          }}
        >
          Real estate
          <br />
          development <em>rooted in place.</em>
        </h2>

        <div>
          {/* LEAD PARAGRAPH */}
          <p
            className="lead"
            style={{
              fontSize: "22px",
              lineHeight: 1.8,
              fontWeight: 500,
              marginBottom: "20px",
            }}
          >
            Rajashi Developers Private Limited is a Kolkata-based real estate
            development company established in 2012.
          </p>

          {/* DESCRIPTION */}
          <p
            style={{
              fontSize: "20px",
              lineHeight: 1.9,
              fontWeight: 400,
              marginBottom: "20px",
            }}
          >
            Our work spans residential development, industrial parks and
            infrastructure, construction services, and the procurement and
            supply of building materials.
          </p>

          <p
            style={{
              fontSize: "20px",
              lineHeight: 1.9,
              fontWeight: 400,
              marginBottom: "25px",
            }}
          >
            We believe a development is shaped by more than the land itself.
            Its location, access, layout and relationship with the surrounding
            neighbourhood all matter. Each opportunity begins with an
            assessment of the site's character, its potential and the
            practical needs of the residents, occupiers and visitors who will
            use the finished place.
          </p>

          {/* KNOW RAJASHI LINK */}
          <a
            className="text-link"
            href="/about"
            style={{
              fontSize: "20px",
              lineHeight: 1.8,
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            Know Rajashi
            <ArrowUpRight size={25} />
          </a>
        </div>
      </div>

      {/* OVERVIEW STATS */}
      {/*
      <div className="overview-stats">
        <div>
          <strong>2012</strong>
          <span>YEAR ESTABLISHED</span>
        </div>
        <div>
          <strong>04</strong>
          <span>BUSINESS VERTICALS</span>
        </div>
        <div>
          <strong>02</strong>
          <span>KEY DEVELOPMENT REGIONS</span>
        </div>
      </div>
      */}
    </section>
  );
}