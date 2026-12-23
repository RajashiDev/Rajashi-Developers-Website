import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { imageUrl } from "@/lib/site";
export function Projects() {
 return <section className="section projects" id="projects">
  <div className="section-heading"><div><span className="eyebrow"><i/> FEATURED DEVELOPMENT</span><h2>A new residential address<br/>on <em>Park Street.</em></h2></div><p>Central Kolkata · Proposed residential development</p></div>
  <div className="feature-project">
   <div className="feature-image"><Image src={imageUrl("photo-1600607687939-ce8a6c25118c",1800)} alt="Contemporary luxury residential building concept" fill sizes="60vw"/></div>
   <div className="feature-copy"><span className="project-number">01 / KOLKATA</span><h3>Kaiserhof<br/><em>Park Street</em></h3>
    <p>Rajashi is planning an exclusively residential development at 59A, 59B, 59C and 59D Park Street, Kolkata. Conceived as one residential address, the proposal is intended to offer generously planned homes for families seeking central-city convenience with privacy and space.</p>
    <p>The design brief takes cues from Park Street’s established streetscape, with careful attention to the façade, entrance sequence, shared circulation, daylight and everyday family living.</p>
    <a className="text-link" href="#contact">Enquire about the project <ArrowUpRight size={15}/></a>
    <small>Project is proposed. Final configuration, amenities and delivery programme remain subject to detailed design and applicable approvals.</small>
   </div>
  </div>
  <div className="industrial-strip"><div><span className="eyebrow light"><i/> INDUSTRIAL DEVELOPMENT</span><h3>Planning for<br/><em>what’s next.</em></h3></div><div><p>Rajashi is pursuing industrial development opportunities in Dadri and Kanpur, Uttar Pradesh. The focus is on preparing sites for future occupiers through considered land planning, access, utilities and shared facilities.</p><a className="light-link" href="#expertise">Explore our capabilities <ArrowUpRight size={15}/></a></div></div>
 </section>;
}
