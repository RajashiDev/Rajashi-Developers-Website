
// import type { Metadata } from "next";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowUpRight } from "lucide-react";

// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";

// export const metadata: Metadata = {
//   title: "Leadership | Rajashi Developers Private Limited",
//   description:
//     "Meet the leadership team of Rajashi Developers Private Limited — Alok Kumar Jain and Vikas Singh.",
// };

// const styles: Record<string, React.CSSProperties> = {
//   page: {
//     background: "#ffffff",
//     color: "#26301f",
//     overflow: "hidden",
//     width: "100%",
//   },

//   hero: {
//     minHeight: "480px",
//     padding: "110px 8%",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     position: "relative",
//     color: "#ffffff",
//     backgroundImage:
//       "linear-gradient(90deg, rgba(38,53,25,0.95) 0%, rgba(55,75,35,0.82) 48%, rgba(38,53,25,0.12) 100%), url('/images/leadership-hero.jpg')",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//   },

//   eyebrow: {
//     fontSize: "12px",
//     letterSpacing: "3px",
//     textTransform: "uppercase",
//     fontWeight: 700,
//     marginBottom: "22px",
//     color: "#e4ebd9",
//   },

//   heroTitle: {
//     fontSize: "clamp(42px, 6vw, 76px)",
//     lineHeight: 1.08,
//     fontWeight: 500,
//     maxWidth: "850px",
//     margin: "0 0 25px",
//     fontFamily: "Georgia, serif",
//   },

//   heroText: {
//     fontSize: "16px",
//     lineHeight: 1.9,
//     maxWidth: "650px",
//     color: "#edf1e8",
//     margin: 0,
//   },

//   breadcrumb: {
//     padding: "20px 8%",
//     fontSize: "13px",
//     color: "#69745e",
//     borderBottom: "1px solid #e8ebe4",
//   },

//   section: {
//     padding: "85px 8%",
//   },

//   sectionLabel: {
//     color: "#71834e",
//     textTransform: "uppercase",
//     letterSpacing: "3px",
//     fontSize: "11px",
//     fontWeight: 700,
//     marginBottom: "16px",
//   },

//   heading: {
//     fontSize: "clamp(30px, 4vw, 46px)",
//     lineHeight: 1.2,
//     fontWeight: 500,
//     color: "#26301f",
//     margin: "0 0 18px",
//     fontFamily: "Georgia, serif",
//   },

//   description: {
//     fontSize: "16px",
//     lineHeight: 1.9,
//     color: "#697064",
//     maxWidth: "760px",
//     margin: "0 0 45px",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns:
//       "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
//     gap: "28px",
//     alignItems: "stretch",
//   },

//   card: {
//     background: "#f7f8f4",
//     border: "1px solid #e7eadf",
//     padding: "25px",
//     display: "flex",
//     flexDirection: "column",
//     minWidth: 0,
//     overflow: "hidden",
//   },

//   portrait: {
//     width: "100%",
//     height: "auto",
//     aspectRatio: "1 / 1",
//     objectFit: "contain",
//     objectPosition: "center",
//     display: "block",
//     marginBottom: "25px",
//     background: "#eef0e8",
//     border: "1px solid #e7eadf",
//   },

//   name: {
//     fontSize: "29px",
//     lineHeight: 1.25,
//     fontWeight: 500,
//     color: "#303b27",
//     margin: "0 0 9px",
//     fontFamily: "Georgia, serif",
//   },

//   designation: {
//     color: "#71834e",
//     fontSize: "12px",
//     letterSpacing: "1.5px",
//     textTransform: "uppercase",
//     fontWeight: 700,
//     marginBottom: "25px",
//   },

//   bio: {
//     color: "#626b5c",
//     fontSize: "14px",
//     lineHeight: 1.95,
//     margin: "0 0 18px",
//   },

//   highlight: {
//     background: "#556B2F",
//     color: "#ffffff",
//     padding: "80px 8%",
//   },

//   highlightHeading: {
//     color: "#ffffff",
//     fontSize: "clamp(29px, 4vw, 44px)",
//     lineHeight: 1.2,
//     fontWeight: 500,
//     maxWidth: "750px",
//     margin: "0 0 20px",
//     fontFamily: "Georgia, serif",
//   },

//   highlightIntro: {
//     color: "#e5ebdc",
//     fontSize: "15px",
//     lineHeight: 1.9,
//     maxWidth: "850px",
//     margin: 0,
//   },

//   highlightGrid: {
//     display: "grid",
//     gridTemplateColumns:
//       "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
//     gap: "25px",
//     marginTop: "45px",
//   },

//   highlightItem: {
//     border: "1px solid rgba(255,255,255,0.3)",
//     padding: "15px",
//     background: "rgba(255,255,255,0.06)",
//     minWidth: 0,
//   },

//   highlightImage: {
//     width: "100%",
//     height: "165px",
//     objectFit: "cover",
//     display: "block",
//     marginBottom: "22px",
//   },

//   highlightTitle: {
//     fontSize: "19px",
//     fontWeight: 500,
//     margin: "0 0 12px",
//     fontFamily: "Georgia, serif",
//   },

//   highlightText: {
//     fontSize: "14px",
//     lineHeight: 1.8,
//     color: "#e5ebdc",
//     margin: 0,
//   },

//   cta: {
//     padding: "75px 8%",
//     background: "#f7f8f4",
//   },

//   ctaGrid: {
//     display: "grid",
//     gridTemplateColumns:
//       "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
//     alignItems: "center",
//     gap: "45px",
//   },

//   ctaImage: {
//     width: "100%",
//     height: "340px",
//     objectFit: "cover",
//     display: "block",
//   },

//   button: {
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "12px",
//     background: "#556B2F",
//     color: "#ffffff",
//     textDecoration: "none",
//     padding: "16px 25px",
//     fontSize: "13px",
//     fontWeight: 600,
//     marginTop: "20px",
//   },
// };

// export default function LeadershipPage() {
//   return (
//     <>
//       {/* WEBSITE HEADER */}

//       <Header />

//       <main style={styles.page}>

//         {/* HERO SECTION */}

//         <section style={styles.hero}>
//           <span style={styles.eyebrow}>
//             RAJASHI DEVELOPERS PRIVATE LIMITED
//           </span>

//           <h1 style={styles.heroTitle}>
//             Leadership at Rajashi Developers
//           </h1>

//           <p style={styles.heroText}>
//             Our leadership combines experience in income-generating
//             real estate, land assessment, industrial development and
//             construction materials distribution. Together, these
//             perspectives help us evaluate opportunities and consider
//             the practical requirements of long-term development.
//           </p>
//         </section>

//         {/* BREADCRUMB */}

//         <div style={styles.breadcrumb}>
//           <Link
//             href="/"
//             style={{
//               color: "#556B2F",
//               textDecoration: "none",
//             }}
//           >
//             Home
//           </Link>

//           {" / "}

//           <span>Leadership</span>
//         </div>

//         {/* LEADERSHIP PROFILES */}

//         <section style={styles.section}>
//           <div style={styles.sectionLabel}>
//             The People Behind Our Vision
//           </div>

//           <h2 style={styles.heading}>
//             Our Leadership
//           </h2>

//           <p style={styles.description}>
//             Rajashi’s leadership brings together complementary
//             experience across property, construction materials,
//             land transactions and industrial park development.
//           </p>

//           <div style={styles.grid}>

//             {/* ALOK KUMAR JAIN */}

//             <article style={styles.card}>
//               <Image
//                 src="/images/alok-kumar-jain.jpeg"
//                 alt="AI-generated illustrative portrait for Alok Kumar Jain"
//                 width={577}
//                 height={579}
//                 priority
//                 sizes="(max-width: 700px) 100vw, 50vw"
//                 style={styles.portrait}
//               />

//               <h3 style={styles.name}>
//                 Alok Kumar Jain
//               </h3>

//               <div style={styles.designation}>
//                 Promoter and Director
//               </div>

//               {/* <p style={styles.bio}>
//                 Alok Kumar Jain is an Uttar Pradesh-based entrepreneur
//                 with experience in income-generating real estate, land
//                 development opportunities and construction materials
//                 distribution. His property background includes an
//                 established family portfolio of rental assets and
//                 exposure, through associated concerns, to land
//                 opportunities in Uttar Pradesh.
//               </p> */}

//               {/* <p style={styles.bio}>
//                 Mr. Jain is the proprietor of M/s Arti Traders. His work
//                 in cement distribution brings direct insight into
//                 sourcing, supplier relationships and how construction
//                 demand changes as projects move from planning into
//                 execution.
//               </p> */}

//               {/* <p style={styles.bio}>
//                 As Promoter and Director, Mr. Jain supports Rajashi’s
//                 expansion across residential development,
//                 income-generating assets and industrial infrastructure.
//                 His regional relationships contribute to the
//                 identification of land opportunities and the evaluation
//                 of phased industrial development in Kanpur.
//               </p> */}
//             </article>

//             {/* VIKAS SINGH */}

//             <article style={styles.card}>
//               <Image
//                 src="/images/vikas-singh.jpeg"
//                 alt="AI-generated illustrative portrait for Vikas Singh"
//                 width={574}
//                 height={579}
//                 priority
//                 sizes="(max-width: 700px) 100vw, 50vw"
//                 style={styles.portrait}
//               />

//               <h3 style={styles.name}>
//                 Vikas Singh
//               </h3>

//               <div style={styles.designation}>
//                 Director
//               </div>

//               {/* <p style={styles.bio}>
//                 Vikas Singh brings practical experience in land
//                 transactions and industrial park development to
//                 Rajashi. He helps the team consider how the location,
//                 points of access and physical characteristics of land
//                 can affect its development potential.
//               </p>

//               <p style={styles.bio}>
//                 Mr. Singh’s focus brings land evaluation and industrial
//                 planning together. An industrial plot’s usefulness
//                 depends on factors beyond its boundaries, including
//                 how trucks reach it, how utilities can connect and
//                 how the site relates to common roads and shared
//                 facilities.
//               </p>

//               <p style={styles.bio}>
//                 His approach considers how industrial occupiers work
//                 day to day and what they may need as their operations
//                 grow. He applies this perspective to the site-specific
//                 decisions facing Rajashi’s domestic industrial
//                 initiatives.
//               </p> */}
//             </article>

//           </div>
//         </section>

//         {/* OUR APPROACH */}

//         <section style={styles.highlight}>
//           <div style={styles.sectionLabel}>
//             Our Approach
//           </div>

//           <h2 style={styles.highlightHeading}>
//             Bringing land, delivery and long-term use into the same discussion
//           </h2>

//           <p style={styles.highlightIntro}>
//             Land assessment, construction inputs and the long-term
//             operation of a property influence one another. Our
//             leadership brings these perspectives together when
//             reviewing an opportunity.
//           </p>

//           <div style={styles.highlightGrid}>

//             {/* PROPERTY EXPERIENCE */}

//             <article style={styles.highlightItem}>
//               <Image
//                 src="/images/property-experience.jpg"
//                 alt="Modern residential property and landscaped development"
//                 width={600}
//                 height={400}
//                 style={styles.highlightImage}
//               />

//               <h3 style={styles.highlightTitle}>
//                 Property Experience
//               </h3>

//               <p style={styles.highlightText}>
//                 Understanding income-generating real estate,
//                 property opportunities and long-term asset stewardship.
//               </p>
//             </article>

//             {/* LAND EVALUATION */}

//             <article style={styles.highlightItem}>
//               <Image
//                 src="/images/land-evaluation.jpg"
//                 alt="Open green land for property development assessment"
//                 width={600}
//                 height={400}
//                 style={styles.highlightImage}
//               />

//               <h3 style={styles.highlightTitle}>
//                 Land Evaluation
//               </h3>

//               <p style={styles.highlightText}>
//                 Considering location, accessibility, utilities and
//                 practical site requirements.
//               </p>
//             </article>

//             {/* DEVELOPMENT PERSPECTIVE */}

//             <article style={styles.highlightItem}>
//               <Image
//                 src="/images/development-perspective.jpg"
//                 alt="Modern industrial warehouse and logistics development"
//                 width={600}
//                 height={400}
//                 style={styles.highlightImage}
//               />

//               <h3 style={styles.highlightTitle}>
//                 Development Perspective
//               </h3>

//               <p style={styles.highlightText}>
//                 Connecting planning, construction inputs and
//                 the practical needs of future occupiers.
//               </p>
//             </article>

//           </div>
//         </section>

//         {/* CONTACT CTA */}

//         <section style={styles.cta}>
//           <div style={styles.ctaGrid}>

//             <div>
//               <div style={styles.sectionLabel}>
//                 Connect With Rajashi
//               </div>

//               <h2 style={styles.heading}>
//                 Let’s Discuss Your Next Opportunity
//               </h2>

//               <p style={styles.description}>
//                 For business collaborations, development opportunities
//                 or general enquiries, connect with the Rajashi team.
//               </p>

//               <Link
//                 href="/contact"
//                 style={styles.button}
//               >
//                 Contact Rajashi
//                 <ArrowUpRight size={17} />
//               </Link>
//             </div>

//             <div>
//               <Image
//                 src="/images/leadership-cta.jpg"
//                 alt="Aerial view of green land and planned property development"
//                 width={900}
//                 height={550}
//                 style={styles.ctaImage}
//               />
//             </div>

//           </div>
//         </section>

//       </main>

//       {/* WEBSITE FOOTER */}

//       <Footer />
//     </>
//   );
// }




import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Meet the Leadership Team | Rajashi Developers",
  description:
    "Meet the leadership team behind Rajashi Developers and learn about its experience in real estate, land development and construction materials.",
  keywords: [
    "Rajashi Developers",
    "real estate company in Kolkata",
    "real estate development company",
  ],
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "#ffffff",
    color: "#26301f",
    overflow: "hidden",
    width: "100%",
  },

  hero: {
    minHeight: "480px",
    padding: "110px 8%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    color: "#ffffff",
    backgroundImage:
      "linear-gradient(90deg, rgba(38,53,25,0.95) 0%, rgba(55,75,35,0.82) 48%, rgba(38,53,25,0.12) 100%), url('/images/leadership-hero.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },

  eyebrow: {
    fontSize: "12px",
    letterSpacing: "3px",
    textTransform: "uppercase",
    fontWeight: 700,
    marginBottom: "22px",
    color: "#e4ebd9",
  },

  heroTitle: {
    fontSize: "clamp(42px, 6vw, 76px)",
    lineHeight: 1.08,
    fontWeight: 500,
    maxWidth: "950px",
    margin: "0 0 25px",
    fontFamily: "Georgia, serif",
  },

  heroText: {
    fontSize: "16px",
    lineHeight: 1.9,
    maxWidth: "750px",
    color: "#edf1e8",
    margin: 0,
  },

  breadcrumb: {
    padding: "20px 8%",
    fontSize: "13px",
    color: "#69745e",
    borderBottom: "1px solid #e8ebe4",
  },

  section: {
    padding: "85px 8%",
  },

  sectionLabel: {
    color: "#71834e",
    textTransform: "uppercase",
    letterSpacing: "3px",
    fontSize: "11px",
    fontWeight: 700,
    marginBottom: "16px",
  },

  heading: {
    fontSize: "clamp(30px, 4vw, 46px)",
    lineHeight: 1.2,
    fontWeight: 500,
    color: "#26301f",
    margin: "0 0 18px",
    fontFamily: "Georgia, serif",
  },

  description: {
    fontSize: "16px",
    lineHeight: 1.9,
    color: "#697064",
    maxWidth: "850px",
    margin: "0 0 35px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
    gap: "28px",
    alignItems: "stretch",
  },

  card: {
    background: "#f7f8f4",
    border: "1px solid #e7eadf",
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    overflow: "hidden",
  },

  portrait: {
    width: "100%",
    height: "auto",
    aspectRatio: "1 / 1",
    objectFit: "contain",
    objectPosition: "center",
    display: "block",
    marginBottom: "25px",
    background: "#eef0e8",
    border: "1px solid #e7eadf",
  },

  name: {
    fontSize: "29px",
    lineHeight: 1.25,
    fontWeight: 500,
    color: "#303b27",
    margin: "0 0 9px",
    fontFamily: "Georgia, serif",
  },

  designation: {
    color: "#71834e",
    fontSize: "12px",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    fontWeight: 700,
    marginBottom: "20px",
  },

  bio: {
    color: "#626b5c",
    fontSize: "14px",
    lineHeight: 1.95,
    margin: "0 0 18px",
  },

  highlight: {
    background: "#556B2F",
    color: "#ffffff",
    padding: "85px 8%",
  },

  highlightHeading: {
    color: "#ffffff",
    fontSize: "clamp(29px, 4vw, 44px)",
    lineHeight: 1.2,
    fontWeight: 500,
    maxWidth: "850px",
    margin: "0 0 25px",
    fontFamily: "Georgia, serif",
  },

  highlightIntro: {
    color: "#e5ebdc",
    fontSize: "16px",
    lineHeight: 1.95,
    maxWidth: "950px",
    margin: 0,
  },

  contentSection: {
    padding: "90px 8%",
    background: "#f7f8f4",
  },

  contentGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
    gap: "30px",
    marginTop: "40px",
  },

  contentCard: {
    padding: "35px",
    background: "#ffffff",
    border: "1px solid #e7eadf",
  },

  contentNumber: {
    color: "#8b9b65",
    fontSize: "30px",
    fontWeight: 700,
    marginBottom: "20px",
  },

  contentTitle: {
    fontSize: "24px",
    fontWeight: 500,
    color: "#303b27",
    margin: "0 0 17px",
    fontFamily: "Georgia, serif",
  },

  contentText: {
    color: "#626b5c",
    fontSize: "15px",
    lineHeight: 1.95,
    margin: 0,
  },

  cta: {
    padding: "75px 8%",
    background: "#f7f8f4",
  },

  ctaGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
    alignItems: "center",
    gap: "45px",
  },

  ctaImage: {
    width: "100%",
    height: "340px",
    objectFit: "cover",
    display: "block",
  },

  button: {
    display: "inline-flex",
    alignItems: "center",
    gap: "12px",
    background: "#556B2F",
    color: "#ffffff",
    textDecoration: "none",
    padding: "16px 25px",
    fontSize: "13px",
    fontWeight: 600,
    marginTop: "20px",
  },
};

export default function LeadershipPage() {
  return (
    <>
      <Header />

      <main style={styles.page}>

        {/* HERO SECTION */}

        <section style={styles.hero}>
          <span style={styles.eyebrow}>
            RAJASHI DEVELOPERS PRIVATE LIMITED
          </span>

          <h1 style={styles.heroTitle}>
            The People Behind Rajashi Developers
          </h1>

          <p style={styles.heroText}>
            Rajashi Developers brings together experience in real
            estate, land development and construction materials
            distribution. The leadership team contributes practical
            perspectives to the company's residential and industrial
            initiatives, particularly when land is being assessed
            and development opportunities are taking shape.
          </p>
        </section>

        {/* BREADCRUMB */}

        <div style={styles.breadcrumb}>
          <Link
            href="/"
            style={{
              color: "#556B2F",
              textDecoration: "none",
            }}
          >
            Home
          </Link>

          {" / "}

          <span>Leadership</span>
        </div>

        {/* LEADERSHIP PROFILES */}

        <section style={styles.section}>

          <div style={styles.sectionLabel}>
            The People Behind Our Vision
          </div>

          <h2 style={styles.heading}>
            Our Leadership Team
          </h2>

          <p style={styles.description}>
            The leadership team contributes practical perspectives
            to real estate, land development, construction materials
            distribution and industrial infrastructure. The focus is
            on understanding how a site can be used, what
            infrastructure it may require and how a proposal can
            be considered over time.
          </p>

          <div style={styles.grid}>

            {/* ALOK KUMAR JAIN */}

            <article style={styles.card}>

              <Image
                src="/images/alok-kumar-jain.jpeg"
                alt="Alok Kumar Jain, Promoter and Director of Rajashi Developers"
                width={577}
                height={579}
                priority
                sizes="(max-width: 700px) 100vw, 50vw"
                style={styles.portrait}
              />

              <h3 style={styles.name}>
                Alok Kumar Jain
              </h3>

              <div style={styles.designation}>
                Promoter and Director
              </div>

              <p style={styles.bio}>
                Mr. Alok Kumar Jain is an Uttar Pradesh-based
                entrepreneur with experience in income-generating
                real estate, land development interests and
                construction materials distribution.
              </p>

              <p style={styles.bio}>
                His property background includes an established
                family portfolio of rental assets and interests,
                through associated concerns, in land opportunities
                in Uttar Pradesh. This experience informs his
                approach to assessing development sites and
                considering how property assets can be held and
                managed over time.
              </p>

              <p style={styles.bio}>
                As Promoter and Director of Rajashi Developers,
                he supports the company's expansion across
                residential development, income-generating assets
                and industrial infrastructure. His regional
                relationships also contribute to identifying land
                opportunities and evaluating the phased industrial
                park proposal in Kanpur.
              </p>

            </article>

            {/* VIKAS SINGH */}

            <article style={styles.card}>

              <Image
                src="/images/vikas-singh.jpeg"
                alt="Vikas Singh, Rajashi Developers leadership team"
                width={574}
                height={579}
                priority
                sizes="(max-width: 700px) 100vw, 50vw"
                style={styles.portrait}
              />

              <h3 style={styles.name}>
                Vikas Singh
              </h3>

              <div style={styles.designation}>
                Leadership Team
              </div>

              <p style={styles.bio}>
                Mr. Vikas Singh brings practical knowledge of land
                dealings and industrial park development to the
                team.
              </p>

              <p style={styles.bio}>
                His understanding of land transactions helps
                Rajashi assess how a site's location, access and
                physical characteristics may affect its development
                potential.
              </p>

              <p style={styles.bio}>
                This is especially relevant to industrial parks,
                where land selection must be considered alongside
                road access, utility connections, plot planning
                and intended use. He brings this perspective to
                the early evaluation of opportunities and
                coordination of land and development work as
                proposals move forward.
              </p>

            </article>

          </div>
        </section>

        {/* CONSTRUCTION MATERIALS EXPERIENCE */}

        <section style={styles.highlight}>

          <div style={styles.sectionLabel}>
            CONSTRUCTION MATERIALS
          </div>

          <h2 style={styles.highlightHeading}>
            Experience in Construction Materials
          </h2>

          <p style={styles.highlightIntro}>
            Mr. Jain is also the proprietor of M/s Arti Traders,
            an authorised distributor of Wonder Cement. His work
            in cement distribution brings practical knowledge of
            procurement, supplier relationships, distribution and
            construction demand.
          </p>

          <p
            style={{
              ...styles.highlightIntro,
              marginTop: "22px",
            }}
          >
            This perspective is relevant to Rajashi's materials
            business, which covers cement, steel, sand, aggregates
            and other inputs. It connects sourcing and delivery
            with the requirements of development and construction
            activity, where quantities, specifications and
            schedules need to be considered as work progresses.
          </p>

        </section>

        {/* SHARED FOCUS */}

        <section style={styles.contentSection}>

          <div style={styles.sectionLabel}>
            OUR SHARED APPROACH
          </div>

          <h2 style={styles.heading}>
            A Shared Focus on Practical Development
          </h2>

          <p style={styles.description}>
            Residential and industrial projects have different
            requirements, but both depend on a clear understanding
            of the land, its surroundings and the needs of future
            users. The leadership team's combined perspectives
            help inform these early considerations and the
            company's wider business direction.
          </p>

          <div style={styles.contentGrid}>

            <article style={styles.contentCard}>

              <div style={styles.contentNumber}>
                01
              </div>

              <h3 style={styles.contentTitle}>
                Residential Development
              </h3>

              <p style={styles.contentText}>
                A residential proposal calls for attention to
                arrival, privacy, circulation and the relationship
                with the neighbourhood.
              </p>

            </article>

            <article style={styles.contentCard}>

              <div style={styles.contentNumber}>
                02
              </div>

              <h3 style={styles.contentTitle}>
                Industrial Development
              </h3>

              <p style={styles.contentText}>
                An industrial site calls for practical consideration
                of plot layouts, vehicle movement, utilities and
                shared infrastructure.
              </p>

            </article>

          </div>

        </section>

        {/* LONG TERM VISION */}

        <section
          style={{
            ...styles.section,
            background: "#ffffff",
          }}
        >

          <div style={styles.sectionLabel}>
            OUR LONG-TERM VISION
          </div>

          <h2 style={styles.heading}>
            Building with a Long-Term View
          </h2>

          <p
            style={{
              ...styles.description,
              maxWidth: "950px",
              marginBottom: "0",
            }}
          >
            Rajashi's vision is to develop residential and
            industrial properties that respond to their locations
            and serve the people who live or work in them.
          </p>

          <p
            style={{
              ...styles.description,
              maxWidth: "950px",
              marginTop: "22px",
              marginBottom: "0",
            }}
          >
            The leadership team remains focused on evaluating
            opportunities carefully, understanding the practical
            requirements of each development and allowing
            proposals to progress through detailed assessment
            and applicable approval processes.
          </p>

        </section>

        {/* CONTACT CTA */}

        <section style={styles.cta}>

          <div style={styles.ctaGrid}>

            <div>

              <div style={styles.sectionLabel}>
                CONNECT WITH RAJASHI
              </div>

              <h2 style={styles.heading}>
                Let's Discuss Your Next Opportunity
              </h2>

              <p style={styles.description}>
                For business collaborations, development
                opportunities or general enquiries, connect
                with the Rajashi team.
              </p>

              <Link
                href="/contact"
                style={styles.button}
              >
                Contact Rajashi
                <ArrowUpRight size={17} />
              </Link>

            </div>

            <div>

              <Image
                src="/images/leadership-hero.jpg"
                alt="Aerial view of land and planned property development"
                width={900}
                height={550}
                style={styles.ctaImage}
              />

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
