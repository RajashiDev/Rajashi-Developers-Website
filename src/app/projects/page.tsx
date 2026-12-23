
// import Link from "next/link";
// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";

// const upcomingProjects = [
//   {
//     id: "park-street",
//     title: "Park Street Residential Development",
//     location: "Kolkata, West Bengal",
//     status: "Proposed",
//     type: "Residential Development",
//     description:
//       "A residential development opportunity in the Park Street area of Kolkata, envisioned to bring together thoughtful planning, contemporary living and an established urban location.",
//     image: "/images/projects/park-street-residential.jpg",
//     imageAlt: "Residential development concept in central Kolkata",
//   },
//   {
//     id: "dadri",
//     title: "Dadri Industrial Park",
//     location: "Dadri, Uttar Pradesh",
//     status: "Proposed",
//     type: "Industrial Development",
//     description:
//       "An industrial development opportunity in the Dadri region, with a focus on connectivity, efficient land utilisation and infrastructure-led planning.",
//     image: "/images/projects/dadri-industrial-park.jpg",
//     imageAlt: "Industrial park development concept in Dadri",
//   },
//   {
//     id: "kanpur",
//     title: "Kanpur Industrial Opportunity",
//     location: "Kanpur, Uttar Pradesh",
//     status: "Under Evaluation",
//     type: "Industrial Development",
//     description:
//       "An industrial development opportunity currently under evaluation, with potential considerations including site suitability, access, infrastructure and development feasibility.",
//     image: "/images/projects/kanpur-industrial.avif",
//     imageAlt: "Industrial development opportunity concept in Kanpur",
//   },
// ];

// const pastWork: {
//   title: string;
//   location: string;
//   type: string;
//   description: string;
//   image: string;
//   imageAlt: string;
// }[] = [];

// const developmentConcepts = [
//   {
//     id: "sealdah",
//     title: "Commercial Development Near Sealdah",
//     location: "Central Kolkata, West Bengal",
//     status: "Concept Under Exploration",
//     type: "Commercial Development",
//     description:
//       "Rajashi is exploring a commercial development opportunity near Sealdah in central Kolkata. The concept considers retail outlets that would allow existing traders to continue serving their customers in a more organised commercial environment. The proposed layout is envisioned with clear shop frontage, convenient pedestrian access and an approachable retail setting.",
//     role: "Development Exploration",
//     image: "/images/projects/sealdah-commercial-concept.jpg",
//     imageAlt:
//       "Concept illustration of street-level retail frontage near Sealdah in central Kolkata, with small shop units and pedestrian access",
//     caption:
//       "Concept illustration. Final design and development details are subject to assessment.",
//   },
//   {
//     id: "siliguri",
//     title: "Branded Luxury Residences in Siliguri",
//     location: "Central Siliguri, West Bengal",
//     status: "Proposed Joint Development",
//     type: "Luxury Residential / Joint Development",
//     description:
//       "Rajashi is planning a proposed joint development in central Siliguri comprising approximately 10 lakh sq. ft. of branded luxury homes. The residential brief envisions generously planned apartments, landscaped shared areas and everyday amenities designed to support a premium living experience. A complementary hospitality concept is also under consideration. The access, privacy and operational requirements of both uses would need to be assessed as part of the development planning process.",
//     role: "Joint Development",
//     image: "/images/projects/siliguri-residential-concept.jpg",
//     imageAlt:
//       "Concept illustration of contemporary luxury residences around landscaped shared gardens in an urban setting inspired by Siliguri",
//     caption:
//       "Concept illustration. Residential scale and any hospitality component remain subject to development assessment and approval.",
//   },
//   {
//     id: "champa",
//     title: "Industrial Park Opportunity in Champa",
//     location: "Champa, Chhattisgarh",
//     status: "Early-Stage Exploration",
//     type: "Industrial Development",
//     description:
//       "Rajashi is exploring an industrial park opportunity in the Champa area of Chhattisgarh. The initial assessment considers factors such as site access, utilities and the potential provision of shared infrastructure. The concept remains at an early stage, with further technical and development evaluation required.",
//     role: "Development Exploration",
//     image: "/images/projects/champa-industrial-concept.jpg",
//     imageAlt:
//       "Concept illustration of lightly vegetated industrial land in central India with open ground and an approach road",
//     caption:
//       "Concept illustration. No final site layout, utility configuration or development plan is implied.",
//   },
// ];

// function ProjectCard({
//   project,
// }: {
//   project: (typeof upcomingProjects)[number];
// }) {
//   return (
//     <article className="project-card">
//       <div className="project-image">
//         <img src={project.image} alt={project.imageAlt} />
//         <span className="project-status">{project.status}</span>
//       </div>

//       <div className="project-card-content">
//         <p className="project-location">{project.location}</p>
//         <h3>{project.title}</h3>
//         <p className="project-type">{project.type}</p>
//         <p className="project-description">{project.description}</p>
//       </div>
//     </article>
//   );
// }

// function ConceptCard({
//   project,
// }: {
//   project: (typeof developmentConcepts)[number];
// }) {
//   return (
//     <article className="concept-card" id={project.id}>
//       <div className="concept-image">
//         <img src={project.image} alt={project.imageAlt} />
//         <span className="concept-status">{project.status}</span>
//       </div>

//       <div className="concept-content">
//         <p className="concept-location">{project.location}</p>
//         <h3>{project.title}</h3>
//         <p className="concept-type">{project.type}</p>
//         <p className="concept-description">{project.description}</p>

//         <div className="concept-role">
//           <span>Development Role</span>
//           <strong>{project.role}</strong>
//         </div>

//         <p className="concept-caption">{project.caption}</p>

//         <Link
//           href={`/contact?topic=${project.id}#enquiry-form`}
//           className="concept-link"
//         >
//           Enquire About This Concept
//           <span aria-hidden="true">↗</span>
//         </Link>
//       </div>
//     </article>
//   );
// }

// export default function ProjectsPage() {
//   return (
//     <>
//       <Header />

//       <main className="projects-page">
//         {/* HERO */}
//         <section className="projects-hero">
//           <div className="hero-overlay" />

//           <div className="hero-content">
//             <span className="hero-eyebrow">
//               RAJASHI DEVELOPERS PRIVATE LIMITED
//             </span>

//             <h1>
//               Our Projects &<br />
//               Development Concepts
//             </h1>

//             <p>
//               Exploring development opportunities across residential,
//               commercial and industrial sectors through thoughtful planning
//               and a long-term vision.
//             </p>

//             <div className="hero-buttons">
//               <Link href="#upcoming-projects" className="hero-primary-btn">
//                 Explore Projects
//               </Link>

//               <Link href="#development-concepts" className="hero-secondary-btn">
//                 Development Concepts
//               </Link>
//             </div>
//           </div>
//         </section>

//         {/* INTRO */}
//         <section className="projects-intro section-container">
//           <div className="section-heading">
//             <span className="section-label">
//               OUR DEVELOPMENT PORTFOLIO
//             </span>

//             <h2>
//               Building Opportunities.<br />
//               Shaping Tomorrow.
//             </h2>
//           </div>

//           <div className="intro-copy">
//             <p>
//               Rajashi Developers is focused on identifying and evaluating
//               development opportunities across multiple sectors. Our portfolio
//               includes proposed projects, development opportunities under
//               evaluation and early-stage concepts.
//             </p>

//             <p>
//               Project status and development details may evolve as planning,
//               feasibility assessments and approvals progress.
//             </p>
//           </div>
//         </section>

//         {/* UPCOMING PROJECTS */}
//         <section className="upcoming-section" id="upcoming-projects">
//           <div className="section-container">
//             <div className="section-heading centered-heading">
//               <span className="section-label">OUR PIPELINE</span>

//               <h2>Upcoming Projects</h2>

//               <p>
//                 Development opportunities currently proposed or being
//                 evaluated by Rajashi Developers.
//               </p>
//             </div>

//             <div className="projects-grid">
//               {upcomingProjects.map((project) => (
//                 <ProjectCard key={project.id} project={project} />
//               ))}
//             </div>

//             {/* COMMON ENQUIRY BUTTON */}
//             <div className="upcoming-project-enquiry">
//               <Link
//                 href="/contact?topic=dadri#enquiry-form"
//                 className="project-link"
//               >
//                 Enquire About This Project
//                 <span aria-hidden="true">↗</span>
//               </Link>
//             </div>

//             <p className="disclaimer">
//               Project information is indicative and subject to feasibility,
//               planning, approvals and development agreements.
//             </p>
//           </div>
//         </section>

//         {/* PAST WORK */}
//         <section className="past-work-section" id="past-work">
//           <div className="section-container">
//             <div className="section-heading centered-heading">
//               <span className="section-label">OUR EXPERIENCE</span>

//               <h2>Past Work</h2>

//               <p>
//                 A look at completed development work and established project
//                 experience.
//               </p>
//             </div>

//             {pastWork.length > 0 ? (
//               <div className="projects-grid">
//                 {pastWork.map((project, index) => (
//                   <article
//                     className="project-card"
//                     key={`${project.title}-${index}`}
//                   >
//                     <div className="project-image">
//                       <img src={project.image} alt={project.imageAlt} />
//                     </div>

//                     <div className="project-card-content">
//                       <p className="project-location">{project.location}</p>
//                       <h3>{project.title}</h3>
//                       <p className="project-type">{project.type}</p>
//                       <p className="project-description">
//                         {project.description}
//                       </p>
//                     </div>
//                   </article>
//                 ))}
//               </div>
//             ) : (
//               <div className="past-work-empty">
//                 <div className="empty-icon">✦</div>

//                 <h3>Project Portfolio in Development</h3>

//                 <p>
//                   Completed project details will be added here as verified
//                   project information and approved imagery become available.
//                 </p>
//               </div>
//             )}
//           </div>
//         </section>

//         {/* DEVELOPMENT CONCEPTS */}
//         <section
//           className="development-concepts-section"
//           id="development-concepts"
//         >
//           <div className="section-container">
//             <div className="concepts-intro">
//               <div className="section-heading">
//                 <span className="section-label">FUTURE DEVELOPMENT</span>

//                 <h2>
//                   Additional Development<br />
//                   Concepts
//                 </h2>
//               </div>

//               <p>
//                 Alongside our project pipeline, Rajashi is exploring
//                 development concepts across commercial, residential and
//                 industrial sectors. These concepts reflect early planning
//                 directions and opportunities that may evolve as feasibility,
//                 technical reviews and development discussions progress.
//               </p>
//             </div>

//             <div className="concepts-grid">
//               {developmentConcepts.map((project) => (
//                 <ConceptCard key={project.id} project={project} />
//               ))}
//             </div>

//             <div className="concepts-note">
//               <strong>Important Note</strong>

//               <p>
//                 The concepts presented on this page are for general
//                 informational purposes and may be subject to change. Images
//                 are illustrative only and do not represent approved plans,
//                 final designs, confirmed site layouts or completed
//                 developments. Project details are subject to due diligence,
//                 feasibility, approvals and relevant agreements.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="projects-cta">
//           <div className="section-container cta-inner">
//             <div>
//               <span className="section-label">LET'S CONNECT</span>

//               <h2>
//                 Interested in a Development<br />
//                 Opportunity?
//               </h2>

//               <p>
//                 Connect with Rajashi Developers to discuss project
//                 opportunities, partnerships and development enquiries.
//               </p>
//             </div>

//             <Link href="/contact#enquiry-form" className="cta-button">
//               Contact Our Team
//               <span aria-hidden="true">↗</span>
//             </Link>
//           </div>
//         </section>
//       </main>

//       <Footer />

//       <style>{`
//         :global(*) {
//           box-sizing: border-box;
//         }

//         .projects-page {
//           --olive: #68733d;
//           --olive-dark: #424c27;
//           --olive-light: #eef0e5;
//           --cream: #f8f8f3;
//           --white: #ffffff;
//           --text: #25291e;
//           --muted: #707466;
//           --border: #e3e5da;

//           background: var(--white);
//           color: var(--text);
//           overflow: hidden;
//         }

//         .section-container {
//           width: min(1180px, calc(100% - 48px));
//           margin: 0 auto;
//         }

//         /* HERO */

//         .projects-hero {
//           min-height: 590px;
//           position: relative;
//           display: flex;
//           align-items: center;

//           background:
//             linear-gradient(
//               90deg,
//               rgba(35, 43, 24, 0.88) 0%,
//               rgba(45, 53, 31, 0.72) 48%,
//               rgba(45, 53, 31, 0.2) 100%
//             ),
//             url("/images/projects/projects-hero.png") center/cover no-repeat;
//         }

//         .hero-overlay {
//           position: absolute;
//           inset: 0;

//           background: linear-gradient(
//             0deg,
//             rgba(35, 43, 24, 0.25),
//             transparent 50%
//           );
//         }

//         .hero-content {
//           position: relative;
//           z-index: 1;
//           width: min(1180px, calc(100% - 48px));
//           margin: 0 auto;
//           padding: 100px 0;
//           color: var(--white);
//         }

//         .hero-eyebrow,
//         .section-label {
//           display: inline-block;
//           font-size: 14px;
//           letter-spacing: 2.5px;
//           font-weight: 700;
//           text-transform: uppercase;
//         }

//         .hero-eyebrow {
//           color: #d9dfb8;
//           margin-bottom: 22px;
//         }

//         .hero-content h1 {
//           font-size: clamp(48px, 6.5vw, 78px);
//           line-height: 1.08;
//           letter-spacing: -2px;
//           max-width: 850px;
//           margin: 0 0 24px;
//           font-weight: 600;
//         }

//         .hero-content > p {
//           max-width: 700px;
//           font-size: 19px;
//           line-height: 1.85;
//           color: rgba(255, 255, 255, 0.88);
//           margin: 0;
//         }

//         .hero-buttons {
//           display: flex;
//           gap: 14px;
//           flex-wrap: wrap;
//           margin-top: 35px;
//         }

//         .hero-primary-btn,
//         .hero-secondary-btn {
//           min-height: 52px;
//           padding: 15px 25px;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           text-decoration: none;
//           font-size: 16px;
//           font-weight: 600;
//           transition: 0.25s ease;
//         }

//         .hero-primary-btn {
//           background: var(--olive);
//           color: var(--white);
//         }

//         .hero-primary-btn:hover {
//           background: #7d8950;
//           transform: translateY(-2px);
//         }

//         .hero-secondary-btn {
//           border: 1px solid rgba(255, 255, 255, 0.7);
//           color: var(--white);
//         }

//         .hero-secondary-btn:hover {
//           background: var(--white);
//           color: var(--olive-dark);
//         }

//         /* INTRO */

//         .projects-intro {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 70px;
//           align-items: center;
//           padding-top: 105px;
//           padding-bottom: 105px;
//         }

//         .section-label {
//           color: var(--olive);
//           margin-bottom: 18px;
//         }

//         .section-heading h2 {
//           font-size: clamp(36px, 4.5vw, 54px);
//           line-height: 1.2;
//           font-weight: 600;
//           letter-spacing: -1.4px;
//           margin: 0;
//         }

//         .intro-copy p,
//         .concepts-intro > p {
//           color: var(--muted);
//           font-size: 18px;
//           line-height: 1.9;
//           margin: 0 0 18px;
//         }

//         /* UPCOMING PROJECTS */

//         .upcoming-section {
//           background: var(--cream);
//           padding: 100px 0;
//         }

//         .centered-heading {
//           text-align: center;
//           max-width: 760px;
//           margin: 0 auto 50px;
//         }

//         .centered-heading > p {
//           color: var(--muted);
//           line-height: 1.85;
//           font-size: 18px;
//           margin: 18px auto 0;
//           max-width: 650px;
//         }

//         .projects-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 25px;
//         }

//         .project-card {
//           background: var(--white);
//           border: 1px solid var(--border);
//           display: flex;
//           flex-direction: column;
//           min-width: 0;
//           transition: transform 0.3s ease, box-shadow 0.3s ease;
//         }

//         .project-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 18px 40px rgba(42, 49, 27, 0.08);
//         }

//         .project-image {
//           position: relative;
//           aspect-ratio: 4 / 3;
//           overflow: hidden;
//           background: #e8e9df;
//         }

//         .project-image img {
//           width: 100%;
//           height: 100%;
//           display: block;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .project-card:hover .project-image img {
//           transform: scale(1.04);
//         }

//         .project-status,
//         .concept-status {
//           position: absolute;
//           left: 16px;
//           top: 16px;
//           padding: 9px 13px;
//           background: var(--olive-dark);
//           color: var(--white);
//           font-size: 13px;
//           font-weight: 700;
//           letter-spacing: 0.5px;
//           text-transform: uppercase;
//         }

//         .project-card-content {
//           padding: 28px;
//           display: flex;
//           flex-direction: column;
//           flex: 1;
//         }

//         .project-location,
//         .concept-location {
//           color: var(--olive);
//           text-transform: uppercase;
//           font-size: 13px;
//           letter-spacing: 1.3px;
//           font-weight: 700;
//           margin: 0 0 12px;
//         }

//         .project-card h3,
//         .concept-card h3 {
//           font-size: 26px;
//           line-height: 1.4;
//           font-weight: 600;
//           margin: 0 0 12px;
//           letter-spacing: -0.4px;
//         }

//         .project-type,
//         .concept-type {
//           font-size: 15px;
//           color: var(--muted);
//           font-weight: 600;
//           margin: 0 0 16px;
//         }

//         .project-description,
//         .concept-description {
//           color: var(--muted);
//           font-size: 16px;
//           line-height: 1.9;
//           margin: 0;
//         }

//         /* COMMON UPCOMING PROJECT ENQUIRY BUTTON */

//         .upcoming-project-enquiry {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           margin-top: 35px;
//         }

//         .project-link,
//         .concept-link {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 15px;
//           margin-top: 25px;
//           padding-top: 18px;
//           border-top: 1px solid var(--border);
//           color: var(--olive-dark);
//           font-size: 15px;
//           font-weight: 700;
//           text-decoration: none;
//         }

//         .upcoming-project-enquiry .project-link {
//           width: auto;
//           min-width: 280px;
//           justify-content: space-between;
//           gap: 30px;
//           margin-top: 0;
//           padding: 18px 25px;
//           border: 1px solid var(--border);
//           background: var(--white);
//           transition: all 0.3s ease;
//         }

//         .upcoming-project-enquiry .project-link:hover {
//           background: var(--olive-light);
//           border-color: var(--olive);
//         }

//         .project-link span,
//         .concept-link span {
//           font-size: 21px;
//           transition: transform 0.2s ease;
//         }

//         .project-link:hover span,
//         .concept-link:hover span {
//           transform: translate(3px, -3px);
//         }

//         .disclaimer {
//           color: var(--muted);
//           text-align: center;
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 30px auto 0;
//           max-width: 850px;
//         }

//         /* PAST WORK */

//         .past-work-section {
//           padding: 100px 0;
//           background: var(--white);
//         }

//         .past-work-empty {
//           max-width: 700px;
//           margin: 0 auto;
//           padding: 50px 35px;
//           text-align: center;
//           background: var(--cream);
//           border: 1px solid var(--border);
//         }

//         .empty-icon {
//           color: var(--olive);
//           font-size: 36px;
//           margin-bottom: 15px;
//         }

//         .past-work-empty h3 {
//           font-size: 27px;
//           margin: 0 0 14px;
//           font-weight: 600;
//         }

//         .past-work-empty p {
//           color: var(--muted);
//           font-size: 16px;
//           line-height: 1.9;
//           margin: 0;
//         }

//         /* DEVELOPMENT CONCEPTS */

//         .development-concepts-section {
//           padding: 100px 0;
//           background: var(--cream);
//         }

//         .concepts-intro {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 70px;
//           align-items: end;
//           margin-bottom: 55px;
//         }

//         .concepts-intro > p {
//           margin-bottom: 0;
//         }

//         .concepts-grid {
//           display: grid;
//           grid-template-columns: 1fr;
//           gap: 30px;
//         }

//         .concept-card {
//           display: grid;
//           grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
//           background: var(--white);
//           border: 1px solid var(--border);
//           scroll-margin-top: 100px;
//         }

//         .concept-image {
//           position: relative;
//           aspect-ratio: 4 / 3;
//           overflow: hidden;
//           background: #e8e9df;
//           align-self: start;
//         }

//         .concept-image img {
//           width: 100%;
//           height: 100%;
//           display: block;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .concept-card:hover .concept-image img {
//           transform: scale(1.04);
//         }

//         .concept-content {
//           padding: 40px;
//           display: flex;
//           flex-direction: column;
//           align-items: flex-start;
//         }

//         .concept-card h3 {
//           font-size: 30px;
//         }

//         .concept-role {
//           display: flex;
//           flex-direction: column;
//           gap: 7px;
//           padding: 19px 22px;
//           margin-top: 23px;
//           width: 100%;
//           background: var(--olive-light);
//         }

//         .concept-role span {
//           font-size: 12px;
//           color: var(--muted);
//           text-transform: uppercase;
//           letter-spacing: 1.2px;
//           font-weight: 700;
//         }

//         .concept-role strong {
//           color: var(--olive-dark);
//           font-size: 16px;
//         }

//         .concept-caption {
//           font-size: 13px;
//           line-height: 1.8;
//           color: var(--muted);
//           font-style: italic;
//           margin: 18px 0 0;
//         }

//         .concept-link {
//           width: 100%;
//           margin-top: auto;
//           padding-top: 22px;
//         }

//         .concepts-note {
//           padding: 27px 32px;
//           margin-top: 35px;
//           border-left: 4px solid var(--olive);
//           background: #e9ebdf;
//         }

//         .concepts-note strong {
//           color: var(--olive-dark);
//           font-size: 16px;
//           display: block;
//           margin-bottom: 10px;
//         }

//         .concepts-note p {
//           color: #626758;
//           font-size: 14px;
//           line-height: 1.9;
//           margin: 0;
//         }

//         /* CTA */

//         .projects-cta {
//           position: relative;

//           background:
//             linear-gradient(
//               90deg,
//               rgba(45, 53, 31, 0.92) 0%,
//               rgba(45, 53, 31, 0.78) 55%,
//               rgba(45, 53, 31, 0.55) 100%
//             ),
//             url("/images/projects/projects-closing.png") center/cover no-repeat;

//           color: var(--white);
//           padding: 100px 0;
//           overflow: hidden;
//         }

//         .cta-inner {
//           position: relative;
//           z-index: 2;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 40px;
//         }

//         .projects-cta .section-label {
//           color: #d9dfb8;
//         }

//         .projects-cta h2 {
//           font-size: clamp(36px, 4.5vw, 50px);
//           line-height: 1.2;
//           letter-spacing: -1px;
//           font-weight: 600;
//           margin: 0 0 18px;
//         }

//         .projects-cta p {
//           color: rgba(255, 255, 255, 0.78);
//           max-width: 650px;
//           line-height: 1.9;
//           font-size: 18px;
//           margin: 0;
//         }

//         .cta-button {
//           flex-shrink: 0;
//           display: inline-flex;
//           align-items: center;
//           gap: 25px;
//           padding: 19px 26px;
//           background: var(--white);
//           color: var(--olive-dark);
//           font-size: 16px;
//           font-weight: 700;
//           text-decoration: none;
//           transition: 0.25s ease;
//         }

//         .cta-button:hover {
//           background: #e8ebd9;
//           transform: translateY(-2px);
//         }

//         /* TABLET RESPONSIVE */

//         @media (max-width: 950px) {
//           .projects-intro,
//           .concepts-intro {
//             grid-template-columns: 1fr;
//             gap: 25px;
//           }

//           .projects-grid {
//             grid-template-columns: repeat(2, minmax(0, 1fr));
//           }

//           .concept-card {
//             grid-template-columns: 1fr;
//           }

//           .concept-image {
//             width: 100%;
//           }

//           .cta-inner {
//             align-items: flex-start;
//             flex-direction: column;
//           }
//         }

//         /* MOBILE RESPONSIVE */

//         @media (max-width: 600px) {
//           .section-container,
//           .hero-content {
//             width: min(100% - 32px, 1180px);
//           }

//           .projects-hero {
//             min-height: 520px;
//           }

//           .hero-content {
//             padding: 75px 0;
//           }

//           .hero-eyebrow,
//           .section-label {
//             font-size: 12px;
//             letter-spacing: 1.8px;
//           }

//           .hero-content h1 {
//             font-size: 38px;
//             letter-spacing: -1.2px;
//           }

//           .hero-content > p {
//             font-size: 16px;
//             line-height: 1.8;
//           }

//           .hero-primary-btn,
//           .hero-secondary-btn {
//             font-size: 15px;
//           }

//           .hero-buttons {
//             flex-direction: column;
//             align-items: stretch;
//           }

//           .projects-intro,
//           .upcoming-section,
//           .past-work-section,
//           .development-concepts-section {
//             padding-top: 70px;
//             padding-bottom: 70px;
//           }

//           .section-heading h2 {
//             font-size: 34px;
//             line-height: 1.25;
//           }

//           .intro-copy p,
//           .concepts-intro > p,
//           .centered-heading > p {
//             font-size: 16px;
//             line-height: 1.85;
//           }

//           .projects-grid {
//             grid-template-columns: 1fr;
//           }

//           .project-card-content {
//             padding: 22px;
//           }

//           .project-location,
//           .concept-location {
//             font-size: 12px;
//           }

//           .project-card h3,
//           .concept-card h3 {
//             font-size: 24px;
//             line-height: 1.35;
//           }

//           .project-type,
//           .concept-type {
//             font-size: 14px;
//           }

//           .project-description,
//           .concept-description {
//             font-size: 15px;
//             line-height: 1.85;
//           }

//           .project-status,
//           .concept-status {
//             font-size: 11px;
//           }

//           .project-link,
//           .concept-link {
//             font-size: 14px;
//           }

//           .upcoming-project-enquiry {
//             margin-top: 28px;
//           }

//           .upcoming-project-enquiry .project-link {
//             width: 100%;
//             min-width: 0;
//           }

//           .disclaimer {
//             font-size: 13px;
//           }

//           .past-work-empty {
//             padding: 35px 22px;
//           }

//           .past-work-empty h3 {
//             font-size: 23px;
//           }

//           .past-work-empty p {
//             font-size: 15px;
//           }

//           .concept-content {
//             padding: 24px;
//           }

//           .concept-role {
//             padding: 16px;
//           }

//           .concept-role span {
//             font-size: 11px;
//           }

//           .concept-role strong {
//             font-size: 15px;
//           }

//           .concept-caption {
//             font-size: 12px;
//           }

//           .concepts-note {
//             padding: 20px;
//           }

//           .concepts-note strong {
//             font-size: 15px;
//           }

//           .concepts-note p {
//             font-size: 13px;
//             line-height: 1.85;
//           }

//           .projects-cta {
//             padding: 65px 0;
//           }

//           .projects-cta h2 {
//             font-size: 32px;
//             line-height: 1.3;
//           }

//           .projects-cta p {
//             font-size: 16px;
//             line-height: 1.85;
//           }

//           .cta-button {
//             width: 100%;
//             justify-content: space-between;
//             font-size: 15px;
//           }
//         }
//       `}</style>
//     </>
//   );
// }




import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Commercial and Residential Real Estate Projects | Rajashi Developers Kolkata",
  description:
    "Explore Rajashi's proposed residential, commercial projects and industrial development opportunities in Kolkata, Siliguri, Uttar Pradesh and Chhattisgarh.",
  keywords: [
    "residential projects in Kolkata",
    "luxury apartments in Kolkata",
    "commercial property in Kolkata",
    "industrial park in India",
    "luxury apartments in Siliguri",
  ],
};

const projects = [
  {
    id: "park-street",
    title: "Kaiserhof Park Street, Kolkata",
    location: "59A, 59B, 59C and 59D Park Street, Kolkata",
    status: "Proposed",
    type: "Exclusive Residential Development",
    description:
      "Kaiserhof Park Street is the working name for a proposed exclusively residential development at 59A, 59B, 59C and 59D Park Street, Kolkata. The concept is intended to bring generously planned luxury apartments to a central location for families who value privacy and space at home. The adjoining premises are being considered as one residential address. The design brief takes cues from Park Street's character and considers the entrance, arrival experience and transition from the public street to private homes. Living spaces, daylight, privacy and ease of maintenance inform the proposal. Final configuration and amenities remain subject to detailed design and applicable municipal and heritage processes.",
    image: "/images/projects/park-street-residential.jpg",
    imageAlt: "Proposed residential development concept at Park Street, Kolkata",
    caption:
      "The proposal remains subject to detailed design and applicable municipal and heritage processes.",
  },
  {
    id: "sealdah",
    title: "Commercial Development near Sealdah, Kolkata",
    location: "Near Sealdah, Kolkata, West Bengal",
    status: "Under Exploration",
    type: "Commercial Development",
    description:
      "Rajashi is exploring a proposed commercial development near Sealdah, with particular attention to existing traders in the area. The concept includes retail outlets that could allow businesses to continue serving customers in the locality. Initial planning considers clear shop frontage and convenient pedestrian access, helping visitors identify and reach individual outlets. The layout will be assessed in relation to the movement patterns of shoppers and traders.",
    image: "/images/projects/sealdah-commercial-concept.jpg",
    imageAlt:
      "Concept illustration of retail frontage and pedestrian access near Sealdah",
    caption:
      "Concept illustration. Layout and development details remain subject to assessment.",
  },
  {
    id: "siliguri",
    title: "Branded Luxury Homes in Siliguri",
    location: "Central Siliguri, West Bengal",
    status: "Under Assessment",
    type: "Luxury Residential / Joint Development",
    description:
      "A joint development is being explored in central Siliguri, with a residential proposal of approximately 10 lakh sq ft of branded luxury homes. The brief envisages generously planned apartments, landscaped shared areas and amenities for residents' everyday use. A complementary hospitality concept is also under consideration. Any hospitality component would need to work alongside the residences, with access, privacy and day-to-day operations considered together. Both concepts remain under assessment as the scope is clarified.",
    image: "/images/projects/siliguri-residential-concept.jpg",
    imageAlt:
      "Concept illustration of branded luxury residences and landscaped shared areas",
    caption:
      "Concept illustration. Residential scope and any hospitality component remain under assessment.",
  },
  {
    id: "champa",
    title: "Industrial Park Opportunity in Champa, Chhattisgarh",
    location: "Champa, Chhattisgarh",
    status: "Early-Stage Assessment",
    type: "Industrial Development",
    description:
      "Rajashi is at an early stage of assessing an industrial park opportunity in the Champa area of Chhattisgarh. Initial considerations include site access, utility requirements and the potential for shared infrastructure. Further evaluation will be needed to understand site suitability, infrastructure scope and the possible development approach. No final configuration or delivery schedule has been established.",
    image: "/images/projects/champa-industrial-concept.jpg",
    imageAlt:
      "Concept illustration of an industrial development opportunity in Champa",
    caption:
      "Concept illustration. No final site layout, utility configuration or delivery schedule is established.",
  },
  {
    id: "uttar-pradesh",
    title: "Industrial Development in Uttar Pradesh",
    location: "Dadri and Kanpur, Uttar Pradesh",
    status: "Proposed / Under Evaluation",
    type: "Industrial Park Development",
    description:
      "Rajashi's wider industrial initiatives include opportunities in Dadri and Kanpur. In Dadri, the company is pursuing an industrial park proposal with the landowner, considering plot layouts, internal roads, truck movement, drainage, power and water distribution. In Kanpur, a larger opportunity is being evaluated for phased development, including potential alignment with the Uttar Pradesh PLEDGE Park framework. Scope will depend on land arrangements, infrastructure needs and applicable approvals.",
    image: "/images/projects/dadri-industrial-park.jpg",
    imageAlt:
      "Concept illustration of industrial park development in Uttar Pradesh",
    caption:
      "Development scope remains dependent on land arrangements, infrastructure requirements and applicable approvals.",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card" id={project.id}>
      <div className="project-image">
        <img src={project.image} alt={project.imageAlt} />
        <span className="project-status">{project.status}</span>
      </div>

      <div className="project-card-content">
        <p className="project-location">{project.location}</p>
        <h3>{project.title}</h3>
        <p className="project-type">{project.type}</p>
        <p className="project-description">{project.description}</p>

        <p className="project-caption">{project.caption}</p>

        <Link
          href={`/contact?topic=${project.id}#enquiry-form`}
          className="project-link"
        >
          Enquire About This Project
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <Header />

      <main className="projects-page">
        {/* HERO */}
        <section className="projects-hero">
          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="hero-eyebrow">
              RAJASHI DEVELOPERS PRIVATE LIMITED
            </span>

            <h1>Projects and Development Opportunities</h1>

            <p>
              Exploring residential, commercial and industrial development
              opportunities across Kolkata, Siliguri, Uttar Pradesh and
              Chhattisgarh.
            </p>

            <div className="hero-buttons">
              <Link href="#projects" className="hero-primary-btn">
                Explore Projects
              </Link>

              <Link href="/contact#enquiry-form" className="hero-secondary-btn">
                Discuss an Opportunity
              </Link>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="projects-intro section-container">
          <div className="section-heading">
            <span className="section-label">OUR DEVELOPMENT PORTFOLIO</span>

            <h2>
              Development Opportunities
              <br />
              Across Locations
            </h2>
          </div>

          <div className="intro-copy">
            <p>
              Rajashi Developers is working across residential, commercial and
              industrial development opportunities. Each location calls for a
              different response, from planning homes in an established
              neighbourhood to assessing infrastructure for an industrial
              site.
            </p>

            <p>
              The projects below reflect proposals at different stages of
              consideration. Details will evolve as design and approvals
              progress.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="upcoming-section" id="projects">
          <div className="section-container">
            <div className="section-heading centered-heading">
              <span className="section-label">OUR PROJECTS</span>

              <h2>Projects and Development Opportunities</h2>

              <p>
                Explore Rajashi's residential, commercial and industrial
                development proposals across different locations.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            <p className="disclaimer">
              Project information is indicative. All proposals remain subject
              to detailed assessment, feasibility, applicable approvals and
              relevant agreements.
            </p>
          </div>
        </section>

        {/* DEVELOPMENT APPROACH */}
        <section className="development-concepts-section">
          <div className="section-container">
            <div className="concepts-intro">
              <div className="section-heading">
                <span className="section-label">OUR APPROACH</span>

                <h2>Developments at the Right Pace</h2>
              </div>

              <p>
                Rajashi assesses each opportunity against its location and
                intended users. Further details will be shared as the
                proposals progress. Enquiries can be sent through the contact
                page.
              </p>
            </div>

            <div className="development-focus-grid">
              <article className="development-focus-card">
                <span className="focus-number">01</span>
                <h3>Location and Site Assessment</h3>
                <p>
                  Understanding each site's location, surroundings, access
                  and physical characteristics before considering its
                  development potential.
                </p>
              </article>

              <article className="development-focus-card">
                <span className="focus-number">02</span>
                <h3>Infrastructure and Planning</h3>
                <p>
                  Considering the infrastructure, utilities, access and
                  practical requirements that may shape each development
                  proposal.
                </p>
              </article>

              <article className="development-focus-card">
                <span className="focus-number">03</span>
                <h3>Long-Term Consideration</h3>
                <p>
                  Allowing proposals to progress through detailed assessment,
                  development discussions and applicable approval processes.
                </p>
              </article>
            </div>

            <div className="concepts-note">
              <strong>Important Note</strong>

              <p>
                The projects and opportunities presented on this page are
                proposals at different stages of consideration. Images are
                illustrative only and do not represent approved plans, final
                designs, confirmed site layouts or completed developments.
                Project details may evolve and remain subject to due
                diligence, feasibility, applicable approvals and relevant
                agreements.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="projects-cta">
          <div className="section-container cta-inner">
            <div>
              <span className="section-label">LET'S CONNECT</span>

              <h2>
                Interested in a Development
                <br />
                Opportunity?
              </h2>

              <p>
                Connect with Rajashi Developers to discuss project
                opportunities, partnerships and development enquiries.
              </p>
            </div>

            <Link href="/contact#enquiry-form" className="cta-button">
              Contact Our Team
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        :global(*) {
          box-sizing: border-box;
        }

        .projects-page {
          --olive: #68733d;
          --olive-dark: #424c27;
          --olive-light: #eef0e5;
          --cream: #f8f8f3;
          --white: #ffffff;
          --text: #25291e;
          --muted: #707466;
          --border: #e3e5da;

          background: var(--white);
          color: var(--text);
          overflow: hidden;
        }

        .section-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* HERO */

        .projects-hero {
          min-height: 590px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            linear-gradient(
              90deg,
              rgba(35, 43, 24, 0.88) 0%,
              rgba(45, 53, 31, 0.72) 48%,
              rgba(45, 53, 31, 0.2) 100%
            ),
            url("/images/projects/projects-hero.png") center/cover no-repeat;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            0deg,
            rgba(35, 43, 24, 0.25),
            transparent 50%
          );
        }

        .hero-content {
          position: relative;
          z-index: 1;
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          padding: 100px 0;
          color: var(--white);
        }

        .hero-eyebrow,
        .section-label {
          display: inline-block;
          font-size: 14px;
          letter-spacing: 2.5px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .hero-eyebrow {
          color: #d9dfb8;
          margin-bottom: 22px;
        }

        .hero-content h1 {
          font-size: clamp(44px, 6.5vw, 76px);
          line-height: 1.1;
          letter-spacing: -2px;
          max-width: 950px;
          margin: 0 0 24px;
          font-weight: 600;
        }

        .hero-content > p {
          max-width: 700px;
          font-size: 19px;
          line-height: 1.85;
          color: rgba(255, 255, 255, 0.88);
          margin: 0;
        }

        .hero-buttons {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 35px;
        }

        .hero-primary-btn,
        .hero-secondary-btn {
          min-height: 52px;
          padding: 15px 25px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          font-size: 16px;
          font-weight: 600;
          transition: 0.25s ease;
        }

        .hero-primary-btn {
          background: var(--olive);
          color: var(--white);
        }

        .hero-primary-btn:hover {
          background: #7d8950;
          transform: translateY(-2px);
        }

        .hero-secondary-btn {
          border: 1px solid rgba(255, 255, 255, 0.7);
          color: var(--white);
        }

        .hero-secondary-btn:hover {
          background: var(--white);
          color: var(--olive-dark);
        }

        /* INTRO */

        .projects-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
          padding-top: 105px;
          padding-bottom: 105px;
        }

        .section-label {
          color: var(--olive);
          margin-bottom: 18px;
        }

        .section-heading h2 {
          font-size: clamp(36px, 4.5vw, 54px);
          line-height: 1.2;
          font-weight: 600;
          letter-spacing: -1.4px;
          margin: 0;
        }

        .intro-copy p,
        .concepts-intro > p {
          color: var(--muted);
          font-size: 18px;
          line-height: 1.9;
          margin: 0 0 18px;
        }

        /* PROJECTS */

        .upcoming-section {
          background: var(--cream);
          padding: 100px 0;
        }

        .centered-heading {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 50px;
        }

        .centered-heading > p {
          color: var(--muted);
          line-height: 1.85;
          font-size: 18px;
          margin: 18px auto 0;
          max-width: 700px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
        }

        .project-card {
          background: var(--white);
          border: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          min-width: 0;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 40px rgba(42, 49, 27, 0.08);
        }

        .project-image {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #e8e9df;
        }

        .project-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.04);
        }

        .project-status {
          position: absolute;
          left: 16px;
          top: 16px;
          padding: 9px 13px;
          background: var(--olive-dark);
          color: var(--white);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .project-card-content {
          padding: 30px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .project-location {
          color: var(--olive);
          text-transform: uppercase;
          font-size: 12px;
          letter-spacing: 1.3px;
          font-weight: 700;
          margin: 0 0 12px;
        }

        .project-card h3 {
          font-size: 27px;
          line-height: 1.35;
          font-weight: 600;
          margin: 0 0 12px;
          letter-spacing: -0.4px;
        }

        .project-type {
          font-size: 15px;
          color: var(--muted);
          font-weight: 600;
          margin: 0 0 16px;
        }

        .project-description {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.9;
          margin: 0;
        }

        .project-caption {
          color: var(--muted);
          font-size: 13px;
          font-style: italic;
          line-height: 1.8;
          margin: 18px 0 0;
        }

        .project-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid var(--border);
          color: var(--olive-dark);
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .project-link:hover {
          color: var(--olive);
        }

        .project-link span {
          font-size: 21px;
          transition: transform 0.2s ease;
        }

        .project-link:hover span {
          transform: translate(3px, -3px);
        }

        .disclaimer {
          color: var(--muted);
          text-align: center;
          font-size: 14px;
          line-height: 1.8;
          margin: 35px auto 0;
          max-width: 850px;
        }

        /* DEVELOPMENT APPROACH */

        .development-concepts-section {
          padding: 100px 0;
          background: var(--white);
        }

        .concepts-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: end;
          margin-bottom: 50px;
        }

        .concepts-intro > p {
          margin-bottom: 0;
        }

        .development-focus-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .development-focus-card {
          padding: 35px 30px;
          background: var(--cream);
          border: 1px solid var(--border);
          min-height: 230px;
        }

        .focus-number {
          display: inline-block;
          color: var(--olive);
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin-bottom: 22px;
        }

        .development-focus-card h3 {
          color: var(--text);
          font-size: 23px;
          line-height: 1.4;
          font-weight: 600;
          margin: 0 0 14px;
        }

        .development-focus-card p {
          color: var(--muted);
          font-size: 15px;
          line-height: 1.85;
          margin: 0;
        }

        .concepts-note {
          padding: 27px 32px;
          margin-top: 35px;
          border-left: 4px solid var(--olive);
          background: #e9ebdf;
        }

        .concepts-note strong {
          color: var(--olive-dark);
          font-size: 16px;
          display: block;
          margin-bottom: 10px;
        }

        .concepts-note p {
          color: #626758;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        /* CTA */

        .projects-cta {
          position: relative;
          background:
            linear-gradient(
              90deg,
              rgba(45, 53, 31, 0.92) 0%,
              rgba(45, 53, 31, 0.78) 55%,
              rgba(45, 53, 31, 0.55) 100%
            ),
            url("/images/projects/projects-closing.png") center/cover no-repeat;
          color: var(--white);
          padding: 100px 0;
          overflow: hidden;
        }

        .cta-inner {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .projects-cta .section-label {
          color: #d9dfb8;
        }

        .projects-cta h2 {
          font-size: clamp(36px, 4.5vw, 50px);
          line-height: 1.2;
          letter-spacing: -1px;
          font-weight: 600;
          margin: 0 0 18px;
        }

        .projects-cta p {
          color: rgba(255, 255, 255, 0.78);
          max-width: 650px;
          line-height: 1.9;
          font-size: 18px;
          margin: 0;
        }

        .cta-button {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 25px;
          padding: 19px 26px;
          background: var(--white);
          color: var(--olive-dark);
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          transition: 0.25s ease;
        }

        .cta-button:hover {
          background: #e8ebd9;
          transform: translateY(-2px);
        }

        /* TABLET */

        @media (max-width: 950px) {
          .projects-intro,
          .concepts-intro {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .development-focus-grid {
            grid-template-columns: 1fr 1fr;
          }

          .cta-inner {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .section-container,
          .hero-content {
            width: min(100% - 32px, 1180px);
          }

          .projects-hero {
            min-height: 520px;
          }

          .hero-content {
            padding: 75px 0;
          }

          .hero-eyebrow,
          .section-label {
            font-size: 12px;
            letter-spacing: 1.8px;
          }

          .hero-content h1 {
            font-size: 38px;
            letter-spacing: -1.2px;
          }

          .hero-content > p {
            font-size: 16px;
            line-height: 1.8;
          }

          .hero-primary-btn,
          .hero-secondary-btn {
            font-size: 15px;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .projects-intro,
          .upcoming-section,
          .development-concepts-section {
            padding-top: 70px;
            padding-bottom: 70px;
          }

          .section-heading h2 {
            font-size: 34px;
            line-height: 1.25;
          }

          .intro-copy p,
          .concepts-intro > p,
          .centered-heading > p {
            font-size: 16px;
            line-height: 1.85;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .project-card-content {
            padding: 23px;
          }

          .project-card h3 {
            font-size: 24px;
            line-height: 1.35;
          }

          .project-type {
            font-size: 14px;
          }

          .project-description {
            font-size: 15px;
            line-height: 1.85;
          }

          .project-status {
            font-size: 11px;
          }

          .project-link {
            font-size: 14px;
            margin-top: 22px;
          }

          .disclaimer {
            font-size: 13px;
          }

          .development-focus-grid {
            grid-template-columns: 1fr;
          }

          .development-focus-card {
            padding: 27px 23px;
            min-height: auto;
          }

          .development-focus-card h3 {
            font-size: 21px;
          }

          .concepts-note {
            padding: 20px;
          }

          .concepts-note strong {
            font-size: 15px;
          }

          .concepts-note p {
            font-size: 13px;
            line-height: 1.85;
          }

          .projects-cta {
            padding: 65px 0;
          }

          .projects-cta h2 {
            font-size: 32px;
            line-height: 1.3;
          }

          .projects-cta p {
            font-size: 16px;
            line-height: 1.85;
          }

          .cta-button {
            width: 100%;
            justify-content: space-between;
            font-size: 15px;
          }
        }
      `}</style>
    </>
  );
}
