
// import type { Metadata } from "next";
// import Link from "next/link";
// import { ArrowUpRight, Phone, Mail, MapPin, Clock } from "lucide-react";

// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";
// import ContactForm from "./ContactForm";

// export const metadata: Metadata = {
//   title: "Contact Us | rajashi Developers Private Limited | Real Estate & Infrastructure",
//   description:
//     "Get in touch with rajashi Developers business enquiries and project consultations.",
// };

// const styles: Record<string, React.CSSProperties> = {
//   page: {
//     background: "#ffffff",
//     color: "#14213d",
//     width: "100%",
//     overflow: "hidden",
//   },
//   hero: {
//     minHeight: "440px",
//     padding: "110px 7%",
//     display: "flex",
//     alignItems: "center",
//     color: "#ffffff",
//     backgroundImage:
//       "linear-gradient(90deg, rgba(9,25,65,.94), rgba(20,55,120,.72), rgba(15,40,90,.25)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85')",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//   },
//   heroContent: {
//     maxWidth: "750px",
//   },
//   eyebrow: {
//     color: "#a9c7ff",
//     fontSize: "12px",
//     fontWeight: 700,
//     letterSpacing: "3px",
//     textTransform: "uppercase",
//     marginBottom: "22px",
//   },
//   heroTitle: {
//     fontSize: "clamp(42px, 6vw, 70px)",
//     lineHeight: 1.1,
//     margin: "0 0 22px",
//     fontWeight: 750,
//   },
//   heroText: {
//     fontSize: "17px",
//     lineHeight: 1.9,
//     color: "#e6edff",
//     maxWidth: "620px",
//     margin: 0,
//   },
//   breadcrumb: {
//     padding: "18px 7%",
//     fontSize: "13px",
//     color: "#64748b",
//     borderBottom: "1px solid #e8edf5",
//   },
//   section: {
//     padding: "85px 7%",
//   },
//   sectionGrid: {
//     display: "grid",
//     gridTemplateColumns:
//       "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
//     gap: "55px",
//     alignItems: "start",
//   },
//   label: {
//     color: "#2454c6",
//     fontSize: "12px",
//     letterSpacing: "2.5px",
//     fontWeight: 700,
//     textTransform: "uppercase",
//     marginBottom: "16px",
//   },
//   heading: {
//     fontSize: "clamp(30px, 4vw, 43px)",
//     lineHeight: 1.2,
//     color: "#14213d",
//     margin: "0 0 18px",
//     fontWeight: 700,
//   },
//   paragraph: {
//     fontSize: "15px",
//     lineHeight: 1.9,
//     color: "#64748b",
//     margin: "0 0 30px",
//   },
//   infoCard: {
//     display: "flex",
//     gap: "17px",
//     alignItems: "flex-start",
//     padding: "19px 0",
//     borderBottom: "1px solid #e8edf5",
//   },
//   iconBox: {
//     width: "45px",
//     height: "45px",
//     flexShrink: 0,
//     borderRadius: "12px",
//     background: "#edf3ff",
//     color: "#2454c6",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   infoTitle: {
//     fontSize: "14px",
//     fontWeight: 700,
//     margin: "0 0 6px",
//     color: "#14213d",
//   },
//   infoText: {
//     fontSize: "14px",
//     lineHeight: 1.7,
//     color: "#64748b",
//     margin: 0,
//     textDecoration: "none",
//   },
//   imageCard: {
//     marginTop: "30px",
//     minHeight: "260px",
//     borderRadius: "18px",
//     overflow: "hidden",
//     backgroundImage:
//       "linear-gradient(0deg, rgba(9,25,65,.65), transparent 65%), url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85')",
//     backgroundPosition: "center",
//     backgroundSize: "cover",
//     display: "flex",
//     alignItems: "flex-end",
//     padding: "28px",
//     color: "#ffffff",
//   },
//   imageTitle: {
//     fontSize: "22px",
//     fontWeight: 700,
//     margin: 0,
//   },
//   formWrapper: {
//     background: "#ffffff",
//     border: "1px solid #e5eaf3",
//     borderRadius: "20px",
//     padding: "clamp(20px, 4vw, 38px)",
//     boxShadow: "0 15px 50px rgba(24,50,100,.08)",
//   },
// };

// export default function ContactPage() {
//   return (
//     <>
//       <Header />

//       <main style={styles.page}>

//         {/* HERO */}

//         <section style={styles.hero}>
//           <div style={styles.heroContent}>
//             <div style={styles.eyebrow}>
//               LET'S BUILD SOMETHING GREAT
//             </div>

//             <h1 style={styles.heroTitle}>
//               Let's Start a Conversation.
//             </h1>

//             <p style={styles.heroText}>
//               Have a project in mind? Tell us about your goals,
//               challenges and requirements. Our team will get
//               in touch to discuss the right solution.
//             </p>
//           </div>
//         </section>

//         {/* BREADCRUMB */}

//         <div style={styles.breadcrumb}>
//           <Link
//             href="/"
//             style={{ color: "#2454c6", textDecoration: "none" }}
//           >
//             Home
//           </Link>
//           {" / Contact Us"}
//         </div>

//         {/* CONTACT SECTION */}

//         <section style={styles.section}>
//           <div style={styles.sectionGrid}>

//             {/* LEFT INFORMATION */}

//             <div>
//               <div style={styles.label}>
//                 GET IN TOUCH
//               </div>

//               <h2 style={styles.heading}>
//                 Let's talk about your next project.
//               </h2>

//               <p style={styles.paragraph}>
//                 Whether you need Rajashi is ready to help.
//               </p>

//               {/* <div style={styles.infoCard}>
//                 <div style={styles.iconBox}>
//                   <Phone size={20} />
//                 </div>
//                 <div>
//                   <h3 style={styles.infoTitle}>Call Us</h3>
//                   <a
//                     href="tel:+917044399907"
//                     style={styles.infoText}
//                   >
//                     +91 70443 99907
//                   </a>
//                 </div>
//               </div> */}

//               <div style={styles.infoCard}>
//                 <div style={styles.iconBox}>
//                   <Mail size={20} />
//                 </div>
//                 <div>
//                   <h3 style={styles.infoTitle}>Email Us</h3>
//                   <a
//                     href="mailto:rajashi.dev@gmail.com"
//                     style={styles.infoText}
//                   >
//                     rajashi.dev@gmail.com
//                   </a>
//                 </div>
//               </div>

//               <div style={styles.infoCard}>
//                 <div style={styles.iconBox}>
//                   <MapPin size={20} />
//                 </div>
//                 <div>
//                   <h3 style={styles.infoTitle}>Our Location</h3>
//                   <p style={styles.infoText}>
//                     59 Park Street, Kolkata -700016, West Bengal, India
//                   </p>
//                 </div>
//               </div>

//               {/* <div style={styles.infoCard}>
//                 <div style={styles.iconBox}>
//                   <Clock size={20} />
//                 </div>
//                 <div>
//                   <h3 style={styles.infoTitle}>Business Enquiries</h3>
//                   <p style={styles.infoText}>
//                     Monday – Saturday
//                   </p>
//                 </div>
//               </div> */}

//               <div style={styles.imageCard}>
//                 <div>
//                   <h3 style={styles.imageTitle}>
//                     Ideas deserve the right technology.
//                   </h3>
//                   <p style={{ fontSize: "13px", marginBottom: 0 }}>
//                     Let's turn your vision into reality.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* CONTACT FORM */}

//             <div style={styles.formWrapper}>
//               <ContactForm />
//             </div>

//           </div>
//         </section>

//       </main>

//       <Footer />
//     </>
//   );
// }




import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Get in Touch with Rajashi Developers",
  description:
    "Contact Rajashi Developers for enquiries about development opportunities, construction services and building materials supply.",
  keywords: [
    "Rajashi Developers",
    "construction services",
    "building materials supply",
  ],
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "#ffffff",
    color: "#14213d",
    width: "100%",
    overflow: "hidden",
  },

  hero: {
    minHeight: "440px",
    padding: "110px 7%",
    display: "flex",
    alignItems: "center",
    color: "#ffffff",
    backgroundImage:
      "linear-gradient(90deg, rgba(9,25,65,.94), rgba(20,55,120,.72), rgba(15,40,90,.25)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxSizing: "border-box",
  },

  heroContent: {
    maxWidth: "750px",
    width: "100%",
  },

  eyebrow: {
    color: "#a9c7ff",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "3px",
    textTransform: "uppercase",
    marginBottom: "22px",
  },

  heroTitle: {
    fontSize: "clamp(38px, 6vw, 70px)",
    lineHeight: 1.1,
    margin: "0 0 22px",
    fontWeight: 700,
    maxWidth: "750px",
  },

  heroText: {
    fontSize: "17px",
    lineHeight: 1.9,
    color: "#e6edff",
    maxWidth: "620px",
    margin: 0,
  },

  breadcrumb: {
    padding: "18px 7%",
    fontSize: "13px",
    color: "#64748b",
    borderBottom: "1px solid #e8edf5",
  },

  section: {
    padding: "85px 7%",
    boxSizing: "border-box",
  },

  sectionGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
    gap: "55px",
    alignItems: "start",
    width: "100%",
  },

  label: {
    color: "#2454c6",
    fontSize: "12px",
    letterSpacing: "2.5px",
    fontWeight: 700,
    textTransform: "uppercase",
    marginBottom: "16px",
  },

  heading: {
    fontSize: "clamp(30px, 4vw, 43px)",
    lineHeight: 1.2,
    color: "#14213d",
    margin: "0 0 18px",
    fontWeight: 700,
  },

  paragraph: {
    fontSize: "15px",
    lineHeight: 1.9,
    color: "#64748b",
    margin: "0 0 30px",
  },

  infoCard: {
    display: "flex",
    gap: "17px",
    alignItems: "flex-start",
    padding: "19px 0",
    borderBottom: "1px solid #e8edf5",
  },

  iconBox: {
    width: "45px",
    height: "45px",
    flexShrink: 0,
    borderRadius: "12px",
    background: "#edf3ff",
    color: "#2454c6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  infoTitle: {
    fontSize: "14px",
    fontWeight: 700,
    margin: "0 0 6px",
    color: "#14213d",
  },

  infoText: {
    fontSize: "14px",
    lineHeight: 1.7,
    color: "#64748b",
    margin: 0,
    textDecoration: "none",
    overflowWrap: "anywhere",
  },

  imageCard: {
    marginTop: "30px",
    minHeight: "260px",
    borderRadius: "18px",
    overflow: "hidden",
    backgroundImage:
      "linear-gradient(0deg, rgba(9,25,65,.75), rgba(9,25,65,.05) 75%), url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85')",
    backgroundPosition: "center",
    backgroundSize: "cover",
    display: "flex",
    alignItems: "flex-end",
    padding: "28px",
    color: "#ffffff",
    boxSizing: "border-box",
  },

  imageTitle: {
    fontSize: "22px",
    fontWeight: 700,
    margin: 0,
    lineHeight: 1.4,
  },

  formWrapper: {
    background: "#ffffff",
    border: "1px solid #e5eaf3",
    borderRadius: "20px",
    padding: "clamp(20px, 4vw, 38px)",
    boxShadow: "0 15px 50px rgba(24,50,100,.08)",
    minWidth: 0,
    boxSizing: "border-box",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <main style={styles.page}>
        {/* HERO */}
        <section style={styles.hero}>
          <div style={styles.heroContent}>
            <div style={styles.eyebrow}>
              GET IN TOUCH WITH RAJASHI DEVELOPERS
            </div>

            <h1 style={styles.heroTitle}>
              Contact Rajashi Developers
            </h1>

            <p style={styles.heroText}>
              Connect with our team for enquiries about development
              opportunities, construction services and building
              materials supply.
            </p>
          </div>
        </section>

        {/* BREADCRUMB */}
        <div style={styles.breadcrumb}>
          <Link
            href="/"
            style={{
              color: "#2454c6",
              textDecoration: "none",
            }}
          >
            Home
          </Link>
          {" / Contact Us"}
        </div>

        {/* CONTACT SECTION */}
        <section style={styles.section}>
          <div style={styles.sectionGrid}>
            {/* LEFT INFORMATION */}
            <div>
              <div style={styles.label}>
                GET IN TOUCH
              </div>

              <h2 style={styles.heading}>
                Get in Touch
              </h2>

              <p style={styles.paragraph}>
                For enquiries about Rajashi Developers, our residential
                development proposals, commercial and industrial
                opportunities, construction services or building
                materials supply, please get in touch through the
                contact form on this page. Share a brief note about
                your requirement and the relevant team member will
                review your enquiry. We welcome discussions with
                prospective customers, business partners, landowners
                and organisations interested in a development or
                service opportunity. Please include your preferred
                contact details so that we can respond appropriately.
              </p>

              {/* EMAIL INFORMATION */}
              <div style={styles.infoCard}>
                <div style={styles.iconBox}>
                  <Mail size={20} />
                </div>

                <div>
                  <h3 style={styles.infoTitle}>
                    Email Us
                  </h3>

                  <a
                    href="mailto:rajashi.dev@gmail.com"
                    style={styles.infoText}
                  >
                    rajashi.dev@gmail.com
                  </a>
                </div>
              </div>

              {/* LOCATION INFORMATION */}
              <div style={styles.infoCard}>
                <div style={styles.iconBox}>
                  <MapPin size={20} />
                </div>

                <div>
                  <h3 style={styles.infoTitle}>
                    Our Location
                  </h3>

                  <p style={styles.infoText}>
                    59 Park Street, Kolkata - 700016,
                    West Bengal, India
                  </p>
                </div>
              </div>

              {/* IMAGE CARD */}
              <div style={styles.imageCard}>
                <div>
                  <h3 style={styles.imageTitle}>
                    Let's explore the right development opportunity.
                  </h3>

                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.7,
                      marginBottom: 0,
                      color: "#e6edff",
                    }}
                  >
                    Share your requirements and start a conversation
                    with Rajashi Developers.
                  </p>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div style={styles.formWrapper}>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* RESPONSIVE STYLES */}
      <style>{`
        @media (max-width: 768px) {
          .contact-hero-title {
            font-size: 40px;
          }
        }

        @media (max-width: 650px) {
          .contact-page-section {
            padding: 55px 22px;
          }
        }
      `}</style>
    </>
  );
}
