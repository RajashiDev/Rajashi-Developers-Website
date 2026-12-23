
// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";
// import { Hero } from "@/components/sections/Hero";
// import { Overview } from "@/components/sections/Overview";
// // import { Projects } from "@/components/sections/Projects";
// import { Expertise } from "@/components/sections/Expertise";
// import { Gallery } from "@/components/sections/Gallery";
// import { Leadership } from "@/components/sections/Leadership";

// export default function HomePage() {
//   return (
//     <>
//       <Header />

//       <main>
//         <Hero />
//         <Overview />
//         {/* <Projects /> */}
//         <Expertise />
//         {/* <Gallery /> */}
//         {/* <Leadership /> */}

//         <section className="contact-cta" id="contact">

//           <span
//             className="eyebrow light"
//             style={{
//               fontSize: "15px",
//               letterSpacing: "2px"
//             }}
//           >
//             <i /> LET'S BUILD WHAT'S NEXT
//           </span>

//           <h2
//             style={{
//               fontSize: "clamp(42px, 5vw, 68px)",
//               lineHeight: "1.15",
//               marginTop: "20px",
//               marginBottom: "24px"
//             }}
//           >
//             Have a project
//             <br />
//             <em>in mind?</em>
//           </h2>

//           <p
//             style={{
//               fontSize: "18px",
//               lineHeight: "1.9",
//               maxWidth: "680px",
//               margin: "0 auto 28px"
//             }}
//           >
//             Connect with Rajashi Developers to discuss residential
//             development, industrial infrastructure, construction
//             services or materials supply.
//           </p>

//           <span
//             className="contact-placeholder"
//             style={{
//               fontSize: "16px",
//               letterSpacing: "0.3px"
//             }}
//           >
//             Contact information available on request
//           </span>

//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// }




import type { Metadata } from "next";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Overview } from "@/components/sections/Overview";
// import { Projects } from "@/components/sections/Projects";
import { Expertise } from "@/components/sections/Expertise";
import { Gallery } from "@/components/sections/Gallery";
import { Leadership } from "@/components/sections/Leadership";

export const metadata: Metadata = {
  title: "Rajashi Developers | Real Estate Developer in Kolkata",
  description:
    "Kolkata-based real estate developer working across residential, commercial and industrial projects, construction services and materials supply.",
  keywords: [
    "real estate company in Kolkata",
    "real estate developers in Kolkata",
    "industrial development in India",
    "construction company in Kolkata",
  ],
};

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Overview />

        {/* <Projects /> */}

        <Expertise />

        {/* <Gallery /> */}
        {/* <Leadership /> */}

        <section className="contact-cta" id="contact">
          <span
            className="eyebrow light"
            style={{
              fontSize: "15px",
              letterSpacing: "2px",
            }}
          >
            <i /> LET'S BUILD WHAT'S NEXT
          </span>

          <h2
            style={{
              fontSize: "clamp(42px, 5vw, 68px)",
              lineHeight: "1.15",
              marginTop: "20px",
              marginBottom: "24px",
            }}
          >
            Have a project
            <br />
            <em>in mind?</em>
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.9",
              maxWidth: "680px",
              margin: "0 auto 28px",
            }}
          >
            Connect with Rajashi Developers to discuss residential
            development, commercial opportunities, industrial infrastructure,
            construction services or building materials supply.
          </p>

          <span
            className="contact-placeholder"
            style={{
              fontSize: "16px",
              letterSpacing: "0.3px",
            }}
          >
            Contact information available on request
          </span>
        </section>
      </main>

      <Footer />
    </>
  );
}
