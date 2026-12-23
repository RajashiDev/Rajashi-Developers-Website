// import { Header } from "../../components/Header";
// import { Footer } from "../../components/Footer";

// const verticals = [
//   {
//     number: "01",
//     title: "Residential Development",
//     image: "/logo/residential.png",
//     description:
//       "Planning and development of premium homes, led by the proposed Park Street residences in Kolkata.",
//   },
//   {
//     number: "02",
//     title: "Industrial Parks and Infrastructure",
//     image: "/logo/industrial.png",
//     description:
//       "Land evaluation, master planning and proposed development of industrial sites and shared infrastructure in Uttar Pradesh.",
//   },
//   {
//     number: "03",
//     title: "Construction Services",
//     image: "/logo/construction.png",
//     description:
//       "Site preparation, electrical works, construction supervision, material handling and maintenance support.",
//   },
//   {
//     number: "04",
//     title: "Construction Materials Supply",
//     image: "/logo/materials.png",
//     description:
//       "Procurement and supply of cement, steel, sand and aggregates for Rajashi's development activities and third-party customers.",
//   },
// ];

// export default function AboutPage() {
//   return (
//     <>
//       <Header />

//       <main className="about-page">
//         {/* HERO SECTION */}
//         <section className="about-hero">
//           <div className="about-hero-content">
//             <span className="eyebrow light">
//               OUR STORY · OUR APPROACH
//             </span>

//             <h1>
//               Building Spaces.
//               <br />
//               <em>Creating Value.</em>
//             </h1>

//             <p>
//               Thoughtful development for residential,
//               industrial and infrastructure needs.
//             </p>
//           </div>
//         </section>

//         {/* COMPANY INTRODUCTION */}
//         <section className="about-intro">
//           <div className="about-intro-text">
//             <span className="eyebrow">ABOUT THE COMPANY</span>

//             <h2>Rajashi Developers Private Limited</h2>

//             <p>
//               Rajashi Developers Private Limited is a Kolkata-based
//               real estate development company established in 2012.
//               The company's business spans residential development,
//               industrial parks and infrastructure, construction
//               services, and the procurement and supply of
//               construction materials.
//             </p>

//             <p>
//               Its flagship residential proposal is on Park Street
//               in Kolkata, while its industrial development
//               initiatives are focused on Uttar Pradesh.
//             </p>

//             <p>
//               Rajashi's approach begins with the location, the
//               condition and potential of the land, and the needs
//               of the people or businesses who will use the
//               development.
//             </p>
//           </div>

//           <div className="about-intro-image">
//             <img
//               src="/logo/company.png"
//               alt="Rajashi Developers corporate development"
//             />
//           </div>
//         </section>

//         {/* APPROACH SECTION */}
//         <section className="about-approach">
//           <div>
//             <span className="eyebrow">OUR APPROACH</span>

//             <h2>
//               Development That Starts With Understanding
//             </h2>
//           </div>

//           <div>
//             <p>
//               In a residential project, those considerations
//               shape the entrance, the homes and the relationship
//               of the building to the street.
//             </p>

//             <p>
//               For an industrial park, they guide how vehicles
//               move through the site, how plots connect to
//               utilities, and how common infrastructure can be
//               built in phases.
//             </p>
//           </div>
//         </section>

//         {/* VISION SECTION */}
//         <section className="about-vision">
//           <div className="vision-image">
//             <img
//               src="/logo/vision.png"
//               alt="Modern sustainable urban development"
//             />
//           </div>

//           <div className="vision-content">
//             <span className="eyebrow">OUR VISION</span>

//             <h2>Building a Better Future</h2>

//             <p>
//               To develop well-planned residential and industrial
//               properties that respond to their locations and
//               serve the people who live or work in them.
//             </p>

//             <p>
//               In Kolkata, this means designing contemporary homes
//               with care for the character of established
//               neighbourhoods.
//             </p>

//             <p>
//               In Uttar Pradesh, it means planning industrial
//               sites around practical access, utilities and the
//               needs of future occupiers.
//             </p>
//           </div>
//         </section>

//         {/* BUSINESS VERTICALS */}
//         <section className="about-verticals">
//           <div className="section-heading">
//             <span className="eyebrow">WHAT WE DO</span>

//             <h2>Our Business Verticals</h2>

//             <p>
//               Four connected areas of business supporting
//               residential and industrial development.
//             </p>
//           </div>

//           <div className="vertical-grid">
//             {verticals.map((item) => (
//               <article
//                 className="vertical-card"
//                 key={item.number}
//               >
//                 <div className="vertical-image">
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                   />
//                 </div>

//                 <div className="vertical-content">
//                   <span>{item.number}</span>

//                   <h3>{item.title}</h3>

//                   <p>{item.description}</p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* CLOSING SECTION */}
//         <section className="about-closing">
//           <span className="eyebrow light">
//             RAJASHI DEVELOPERS
//           </span>

//           <h2>
//             Thoughtful Planning. Meaningful Development.
//           </h2>

//           <p>
//             Creating residential and industrial developments
//             with a clear understanding of place, purpose
//             and people.
//           </p>

//           <a
//             href="/contact"
//             className="about-contact-btn"
//           >
//             Connect With Us →
//           </a>
//         </section>
//       </main>

//       <Footer />

//       {/* INLINE CSS */}
//       <style>{`

//         .about-page {
//           background: #ffffff;
//           color: #263c2c;
//           overflow: hidden;
//         }

//         .about-page * {
//           box-sizing: border-box;
//         }

//         /* HERO */

//         .about-hero {
//           min-height: 520px;
//           display: flex;
//           align-items: center;
//           padding: 90px 8%;
//           background:
//             linear-gradient(
//               90deg,
//               rgba(20, 43, 29, 0.88),
//               rgba(20, 43, 29, 0.15)
//             ),
//             url("/images/about/company.png")
//             center / cover no-repeat;
//           color: white;
//         }

//         .about-hero-content {
//           max-width: 800px;
//         }

//         .about-hero h1 {
//           font-size: clamp(54px, 6.5vw, 88px);
//           line-height: 1.08;
//           margin: 28px 0;
//           font-weight: 700;
//         }

//         .about-hero h1 em {
//           color: #c2cc9a;
//           font-style: normal;
//         }

//         .about-hero p {
//           font-size: clamp(19px, 1.6vw, 23px);
//           max-width: 650px;
//           line-height: 1.8;
//         }

//         /* COMMON EYEBROW */

//         .about-page .eyebrow {
//           display: inline-block;
//           color: #71834e;
//           font-size: 15px;
//           font-weight: 800;
//           letter-spacing: 2.5px;
//           text-transform: uppercase;
//           margin-bottom: 22px;
//         }

//         .about-page .eyebrow.light {
//           color: #e0e9c8;
//         }

//         /* COMPANY INTRO / APPROACH / VISION */

//         .about-intro,
//         .about-vision,
//         .about-approach {
//           padding: 110px 8%;
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 75px;
//           align-items: center;
//         }

//         .about-intro h2,
//         .about-vision h2,
//         .about-approach h2,
//         .about-page .section-heading h2 {
//           font-size: clamp(38px, 4.2vw, 54px);
//           line-height: 1.2;
//           margin: 0 0 30px;
//           color: #263c2c;
//           font-weight: 600;
//         }

//         .about-intro p,
//         .about-vision p,
//         .about-approach p {
//           color: #626c63;
//           font-size: 19px;
//           line-height: 1.95;
//           margin-bottom: 22px;
//         }

//         .about-intro-image img,
//         .vision-image img {
//           width: 100%;
//           height: 460px;
//           object-fit: cover;
//           border-radius: 14px;
//           display: block;
//         }

//         /* APPROACH */

//         .about-approach {
//           background: #f3f5ed;
//         }

//         /* VISION */

//         .about-vision {
//           background: #ffffff;
//         }

//         /* BUSINESS VERTICALS */

//         .about-verticals {
//           padding: 110px 8%;
//           background: #f7f8f3;
//         }

//         .about-page .section-heading {
//           max-width: 760px;
//           margin-bottom: 55px;
//         }

//         .about-page .section-heading p {
//           color: #687168;
//           font-size: 19px;
//           line-height: 1.9;
//         }

//         .vertical-grid {
//           display: grid;
//           grid-template-columns: repeat(2, minmax(0, 1fr));
//           gap: 32px;
//         }

//         .vertical-card {
//           background: #ffffff;
//           border: 1px solid #e6e9df;
//           border-radius: 14px;
//           overflow: hidden;
//           transition:
//             transform 0.3s ease,
//             box-shadow 0.3s ease;
//         }

//         .vertical-card:hover {
//           transform: translateY(-6px);
//           box-shadow:
//             0 15px 35px rgba(31, 54, 35, 0.12);
//         }

//         .vertical-image {
//           height: 290px;
//           overflow: hidden;
//         }

//         .vertical-image img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           display: block;
//           transition: transform 0.5s ease;
//         }

//         .vertical-card:hover .vertical-image img {
//           transform: scale(1.05);
//         }

//         .vertical-content {
//           padding: 34px;
//         }

//         .vertical-content span {
//           color: #8b9b65;
//           font-weight: 800;
//           font-size: 16px;
//         }

//         .vertical-content h3 {
//           font-size: clamp(25px, 2.2vw, 30px);
//           line-height: 1.35;
//           margin: 15px 0;
//           color: #263c2c;
//         }

//         .vertical-content p {
//           color: #687168;
//           font-size: 18px;
//           line-height: 1.9;
//           margin: 0;
//         }

//         /* CLOSING CTA */

//         .about-closing {
//           padding: 105px 8%;
//           text-align: center;
//           background: #263c2c;
//           color: #ffffff;
//         }

//         .about-closing h2 {
//           font-size: clamp(38px, 4.5vw, 58px);
//           line-height: 1.2;
//           max-width: 950px;
//           margin: 20px auto;
//           color: #ffffff;
//         }

//         .about-closing p {
//           font-size: 19px;
//           max-width: 750px;
//           margin: 25px auto 38px;
//           line-height: 1.9;
//           color: #e0e8dc;
//         }

//         .about-contact-btn {
//           display: inline-block;
//           background: #c2cc9a;
//           color: #263c2c;
//           padding: 18px 34px;
//           border-radius: 5px;
//           text-decoration: none;
//           font-size: 17px;
//           font-weight: 700;
//           transition: 0.3s;
//         }

//         .about-contact-btn:hover {
//           background: #ffffff;
//           transform: translateY(-3px);
//         }

//         /* TABLET */

//         @media (max-width: 1024px) {

//           .about-intro,
//           .about-vision,
//           .about-approach {
//             gap: 40px;
//             padding: 85px 6%;
//           }

//           .about-verticals {
//             padding: 85px 6%;
//           }

//           .about-intro p,
//           .about-vision p,
//           .about-approach p {
//             font-size: 18px;
//           }

//         }

//         /* MOBILE */

//         @media (max-width: 768px) {

//           .about-hero {
//             min-height: 400px;
//             padding: 70px 6%;
//           }

//           .about-hero h1 {
//             font-size: clamp(42px, 8vw, 56px);
//           }

//           .about-hero p {
//             font-size: 18px;
//           }

//           .about-intro,
//           .about-vision,
//           .about-approach {
//             grid-template-columns: 1fr;
//             padding: 70px 6%;
//             gap: 35px;
//           }

//           .about-vision .vision-image {
//             order: 2;
//           }

//           .about-verticals {
//             padding: 70px 6%;
//           }

//           .vertical-grid {
//             grid-template-columns: 1fr;
//             gap: 25px;
//           }

//           .about-intro-image img,
//           .vision-image img {
//             height: 340px;
//           }

//           .vertical-image {
//             height: 250px;
//           }

//           .vertical-content {
//             padding: 28px;
//           }

//           .about-closing {
//             padding: 75px 6%;
//           }

//           .about-closing h2 {
//             font-size: 38px;
//           }

//         }

//         /* SMALL MOBILE */

//         @media (max-width: 480px) {

//           .about-hero {
//             min-height: 360px;
//           }

//           .about-hero h1 {
//             font-size: 38px;
//           }

//           .about-hero p {
//             font-size: 16px;
//           }

//           .about-page .eyebrow {
//             font-size: 13px;
//             letter-spacing: 2px;
//           }

//           .about-intro,
//           .about-vision,
//           .about-approach {
//             padding: 55px 6%;
//           }

//           .about-intro h2,
//           .about-vision h2,
//           .about-approach h2,
//           .about-page .section-heading h2 {
//             font-size: 34px;
//           }

//           .about-intro p,
//           .about-vision p,
//           .about-approach p {
//             font-size: 16px;
//             line-height: 1.85;
//           }

//           .about-intro-image img,
//           .vision-image img {
//             height: 270px;
//           }

//           .about-verticals {
//             padding: 60px 6%;
//           }

//           .about-page .section-heading p {
//             font-size: 16px;
//           }

//           .vertical-image {
//             height: 210px;
//           }

//           .vertical-content {
//             padding: 23px;
//           }

//           .vertical-content span {
//             font-size: 14px;
//           }

//           .vertical-content h3 {
//             font-size: 23px;
//           }

//           .vertical-content p {
//             font-size: 16px;
//             line-height: 1.85;
//           }

//           .about-closing {
//             padding: 65px 6%;
//           }

//           .about-closing h2 {
//             font-size: 32px;
//           }

//           .about-closing p {
//             font-size: 16px;
//           }

//           .about-contact-btn {
//             font-size: 15px;
//             padding: 15px 26px;
//           }

//         }

//       `}</style>
//     </>
//   );
// }






import type { Metadata } from "next";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";

export const metadata: Metadata = {
  title: "Rajashi Developers | Kolkata | An Overview",
  description:
    "Learn about Rajashi Developers, a Kolkata company in residential development, industrial infrastructure, construction services and materials supply.",
  keywords: [
    "real estate development company",
    "real estate company in Kolkata",
    "real estate developers in India",
    "industrial development in India",
  ],
};

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="about-page">

        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="eyebrow light">
              OUR STORY · OUR APPROACH
            </span>

            <h1>About Rajashi Developers</h1>

            <p>
              A Kolkata-based real estate development company
              working across residential development, industrial
              infrastructure, construction services and materials
              supply.
            </p>
          </div>
        </section>

        {/* COMPANY OVERVIEW */}
        <section className="about-intro">
          <div className="about-intro-text">
            <span className="eyebrow">ABOUT THE COMPANY</span>

            <h2>Rajashi Developers Private Limited</h2>

            <p>
              Rajashi Developers Private Limited is a Kolkata-based
              real estate development company established in 2012.
              The company works across residential development,
              industrial parks and infrastructure, construction
              services, and construction materials procurement and
              supply. These business areas are connected by a
              common approach: understand the location, assess the
              potential of the land and plan around the requirements
              of the people or businesses who will use the completed
              development.
            </p>
          </div>

          <div className="about-intro-image">
            <img
              src="/logo/company.png"
              alt="Rajashi Developers real estate development"
            />
          </div>
        </section>

        {/* DEVELOPMENT APPROACH */}
        <section className="about-approach">
          <div className="approach-heading">
            <span className="eyebrow">OUR APPROACH</span>

            <h2>
              A Development Approach Shaped by Location
            </h2>
          </div>

          <div className="approach-content">
            <p>
              Every site has its own context. In an established
              residential neighbourhood, the design needs to
              consider the street, the entrance, the movement of
              residents and the way homes support everyday family
              life.
            </p>

            <p>
              For an industrial site, the priorities are different.
              Vehicle movement, plot access, utility connections,
              drainage and common facilities can influence whether
              the site works efficiently for future occupiers.
              Rajashi uses these practical considerations to guide
              its early development thinking, rather than treating
              every project as the same exercise.
            </p>
          </div>
        </section>

        {/* RESIDENTIAL DEVELOPMENT */}
        <section className="about-detail residential-section">
          <div className="detail-image">
            <img
              src="/images/about/company.png"
              alt="Residential real estate development in Kolkata"
            />
          </div>

          <div className="detail-content">
            <span className="eyebrow">
              01 · RESIDENTIAL DEVELOPMENT
            </span>

            <h2>Residential Development</h2>

            <p>
              Residential development is an important part of the
              company's work. The proposed Kaiserhof Park Street
              project in Kolkata is intended to create an exclusively
              residential address in a well-known central
              neighbourhood.
            </p>

            <p>
              Its brief places emphasis on generously planned homes,
              privacy and a considered relationship with the
              surrounding streetscape.
            </p>

            <p>
              Rajashi is also exploring a joint development in
              central Siliguri, where the residential concept is
              expected to bring together branded luxury homes,
              landscaped shared areas and amenities for everyday
              use. Both proposals will be shaped further through
              detailed design and the relevant approval processes.
            </p>
          </div>
        </section>

        {/* INDUSTRIAL DEVELOPMENT */}
        <section className="about-detail industrial-section">
          <div className="detail-content">
            <span className="eyebrow">
              02 · INDUSTRIAL INFRASTRUCTURE
            </span>

            <h2>Industrial Parks and Infrastructure</h2>

            <p>
              Rajashi is pursuing industrial development
              opportunities in Uttar Pradesh, including proposals
              in Dadri and Kanpur.
            </p>

            <p>
              The work involves assessing land, planning industrial
              plots and considering how internal roads, power,
              water, drainage and shared facilities could be
              arranged.
            </p>

            <p>
              In Kanpur, the opportunity is being evaluated for
              phased development, with the potential scope informed
              by land arrangements and future occupier requirements.
              The company is also examining an early-stage industrial
              park opportunity in the Champa area of Chhattisgarh.
            </p>
          </div>

          <div className="detail-image">
            <img
              src="/logo/industrial.png"
              alt="Industrial parks and infrastructure development"
            />
          </div>
        </section>

        {/* CONSTRUCTION SERVICES AND MATERIAL SUPPLY */}
        <section className="about-services">
          <div className="services-heading">
            <span className="eyebrow">
              03 · CONSTRUCTION & PROCUREMENT
            </span>

            <h2>Construction Services and Material Supply</h2>

            <p>
              Supporting development activities through construction
              coordination, site services and reliable material
              procurement.
            </p>
          </div>

          <div className="services-grid">

            <article className="service-item">
              <div className="service-number">01</div>

              <h3>Construction Services</h3>

              <p>
                Construction services can support assignments from
                initial site preparation through active work and
                maintenance. Depending on the agreed scope, this may
                include grading and levelling, electrical installation
                coordination, site supervision, contractor
                coordination and material handling.
              </p>
            </article>

            <article className="service-item">
              <div className="service-number">02</div>

              <h3>Construction Materials Supply</h3>

              <p>
                Rajashi also procures and supplies cement, steel,
                sand, aggregates and other inputs for its own
                development activities and third-party customers,
                with deliveries planned around project requirements.
              </p>
            </article>

          </div>
        </section>

        {/* VISION SECTION */}
        <section className="about-vision">

          <div className="vision-image">
            <img
              src="/logo/vision.png"
              alt="Thoughtfully planned residential and industrial development"
            />
          </div>

          <div className="vision-content">
            <span className="eyebrow">OUR VISION</span>

            <h2>Our Vision</h2>

            <p>
              Rajashi aims to develop well-planned residential and
              industrial properties that respond to their locations
              and serve the people who live or work in them.
            </p>

            <p>
              In Kolkata, that means contemporary homes that respect
              the character of established neighbourhoods.
            </p>

            <p>
              In industrial locations, it means practical site
              planning, reliable access and infrastructure considered
              as part of a wider development framework.
            </p>

            <p>
              Across every business vertical, the objective is to
              make sound decisions at the planning stage and carry
              them through with a clear understanding of the site's
              intended use.
            </p>
          </div>

        </section>

        {/* CLOSING SECTION */}
        <section className="about-closing">

          <span className="eyebrow light">
            RAJASHI DEVELOPERS
          </span>

          <h2>
            Thoughtful Planning. Meaningful Development.
          </h2>

          <p>
            Creating residential and industrial developments
            with a clear understanding of place, purpose
            and people.
          </p>

          <a
            href="/contact"
            className="about-contact-btn"
          >
            Connect With Us →
          </a>

        </section>

      </main>

      <Footer />

      {/* INLINE CSS */}
      <style>{`

        .about-page {
          background: #ffffff;
          color: #263c2c;
          overflow: hidden;
          font-family: inherit;
        }

        .about-page * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .about-hero {
          min-height: 520px;
          display: flex;
          align-items: center;
          padding: 90px 8%;
          background:
            linear-gradient(
              90deg,
              rgba(20, 43, 29, 0.88),
              rgba(20, 43, 29, 0.15)
            ),
            url("/images/about/company.png")
            center / cover no-repeat;
          color: white;
        }

        .about-hero-content {
          max-width: 950px;
        }

        .about-hero h1 {
          font-size: clamp(42px, 5.5vw, 68px);
          line-height: 1.2;
          margin: 28px 0;
          font-weight: 500;
          color: #ffffff;
          letter-spacing: -1.5px;
        }

        .about-hero p {
          font-size: 22px;
          max-width: 750px;
          line-height: 1.8;
          font-weight: 400;
          color: #f1f3ed;
        }

        /* COMMON EYEBROW */

        .about-page .eyebrow {
          display: inline-block;
          color: #71834e;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .about-page .eyebrow.light {
          color: #e0e9c8;
        }

        /* COMMON HEADINGS */

        .about-intro h2,
        .about-vision h2,
        .detail-content h2,
        .about-approach h2,
        .services-heading h2 {
          font-size: clamp(36px, 4.5vw, 58px);
          line-height: 1.2;
          margin: 0 0 30px;
          color: #263c2c;
          font-weight: 500;
          letter-spacing: -1px;
        }

        /* BODY TYPOGRAPHY */

        .about-intro p,
        .about-vision p,
        .detail-content p,
        .about-approach p {
          color: #626c63;
          font-size: 20px;
          line-height: 1.9;
          font-weight: 400;
          margin-bottom: 22px;
        }

        /* INTRODUCTION */

        .about-intro {
          padding: 110px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: center;
        }

        .about-intro-image img,
        .vision-image img,
        .detail-image img {
          width: 100%;
          height: 460px;
          object-fit: cover;
          border-radius: 14px;
          display: block;
        }

        /* DEVELOPMENT APPROACH */

        .about-approach {
          padding: 105px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: start;
          background: #f3f5ed;
        }

        .about-approach h2 {
          margin-bottom: 0;
        }

        .approach-content p:first-child {
          margin-top: 0;
        }

        /* DETAIL SECTIONS */

        .about-detail {
          padding: 110px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: center;
        }

        .detail-content p:last-child {
          margin-bottom: 0;
        }

        .detail-image img {
          height: 480px;
        }

        .industrial-section {
          background: #f7f8f3;
        }

        /* SERVICES */

        .about-services {
          padding: 110px 8%;
          background: #ffffff;
        }

        .services-heading {
          max-width: 850px;
          margin-bottom: 55px;
        }

        .services-heading p {
          font-size: 20px;
          line-height: 1.9;
          font-weight: 400;
          color: #687168;
          max-width: 700px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
        }

        .service-item {
          padding: 42px;
          border: 1px solid #e6e9df;
          border-radius: 12px;
          background: #f8f9f5;
          transition: 0.3s ease;
        }

        .service-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(31, 54, 35, 0.09);
        }

        .service-number {
          font-size: 36px;
          font-weight: 500;
          color: #8b9b65;
          margin-bottom: 25px;
        }

        .service-item h3 {
          font-size: 28px;
          line-height: 1.35;
          font-weight: 500;
          color: #263c2c;
          margin: 0 0 20px;
        }

        .service-item p {
          color: #687168;
          font-size: 20px;
          line-height: 1.9;
          font-weight: 400;
          margin: 0;
        }

        /* VISION */

        .about-vision {
          padding: 110px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: center;
          background: #f3f5ed;
        }

        /* CLOSING CTA */

        .about-closing {
          padding: 105px 8%;
          text-align: center;
          background: #263c2c;
          color: #ffffff;
        }

        .about-closing h2 {
          font-size: clamp(36px, 4.5vw, 58px);
          line-height: 1.2;
          max-width: 950px;
          margin: 20px auto;
          color: #ffffff;
          font-weight: 500;
          letter-spacing: -1px;
        }

        .about-closing p {
          font-size: 20px;
          max-width: 750px;
          margin: 25px auto 38px;
          line-height: 1.9;
          font-weight: 400;
          color: #e0e8dc;
        }

        .about-contact-btn {
          display: inline-block;
          background: #c2cc9a;
          color: #263c2c;
          padding: 18px 34px;
          border-radius: 5px;
          text-decoration: none;
          font-size: 20px;
          line-height: 1.8;
          font-weight: 500;
          transition: 0.3s;
        }

        .about-contact-btn:hover {
          background: #ffffff;
          transform: translateY(-3px);
        }

        /* TABLET */

        @media (max-width: 1024px) {

          .about-intro,
          .about-vision,
          .about-approach,
          .about-detail {
            gap: 40px;
            padding: 85px 6%;
          }

          .about-services {
            padding: 85px 6%;
          }

          .about-intro p,
          .about-vision p,
          .detail-content p,
          .about-approach p,
          .services-heading p,
          .service-item p {
            font-size: 18px;
          }

        }

        /* MOBILE */

        @media (max-width: 768px) {

          .about-hero {
            min-height: 420px;
            padding: 70px 6%;
          }

          .about-hero h1 {
            font-size: clamp(38px, 8vw, 52px);
          }

          .about-hero p {
            font-size: 18px;
          }

          .about-intro,
          .about-vision,
          .about-approach,
          .about-detail {
            grid-template-columns: 1fr;
            padding: 70px 6%;
            gap: 35px;
          }

          .about-vision .vision-image {
            order: 2;
          }

          .about-services {
            padding: 70px 6%;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .about-intro-image img,
          .vision-image img,
          .detail-image img {
            height: 340px;
          }

          .service-item {
            padding: 30px;
          }

          .about-closing {
            padding: 75px 6%;
          }

          .about-closing h2 {
            font-size: 38px;
          }

        }

        /* SMALL MOBILE */

        @media (max-width: 480px) {

          .about-hero {
            min-height: 370px;
          }

          .about-hero h1 {
            font-size: 36px;
          }

          .about-hero p {
            font-size: 16px;
          }

          .about-page .eyebrow {
            font-size: 12px;
            letter-spacing: 2px;
          }

          .about-intro,
          .about-vision,
          .about-approach,
          .about-detail {
            padding: 55px 6%;
          }

          .about-intro h2,
          .about-vision h2,
          .detail-content h2,
          .about-approach h2,
          .services-heading h2 {
            font-size: 34px;
          }

          .about-intro p,
          .about-vision p,
          .detail-content p,
          .about-approach p {
            font-size: 17px;
            line-height: 1.85;
          }

          .about-intro-image img,
          .vision-image img,
          .detail-image img {
            height: 270px;
          }

          .about-services {
            padding: 60px 6%;
          }

          .services-heading p {
            font-size: 17px;
          }

          .service-item {
            padding: 25px;
          }

          .service-number {
            font-size: 30px;
          }

          .service-item h3 {
            font-size: 24px;
          }

          .service-item p {
            font-size: 17px;
            line-height: 1.85;
          }

          .about-closing {
            padding: 65px 6%;
          }

          .about-closing h2 {
            font-size: 32px;
          }

          .about-closing p {
            font-size: 17px;
          }

          .about-contact-btn {
            font-size: 16px;
            padding: 15px 26px;
          }

        }

      `}</style>
    </>
  );
}
