import Image from "next/image";
import { imageUrl } from "@/lib/site";
export function About() {
 return <section className="about-band" id="about">
  <div className="about-photo"><Image src={imageUrl("photo-1600566753086-00f18fb6b3ea",1400)} alt="Architectural details and considered materials" fill sizes="50vw"/></div>
  <div className="about-copy"><span className="eyebrow light"><i/> OUR APPROACH</span><h2>Start with the<br/><em>place. Build for people.</em></h2>
   <p>We consider the character and condition of a site, how people will arrive and move through it, and what the development needs to support over time.</p>
   <p>For homes, that means balancing contemporary living with the identity of an established neighbourhood. For industrial sites, it means planning access, utilities, plot layouts and shared infrastructure as one coordinated framework.</p>
   <div className="about-vision"><span>OUR VISION</span><p>To develop well-planned residential and industrial properties that respond to their locations and serve the people who live or work in them.</p></div>
  </div>
 </section>;
}
