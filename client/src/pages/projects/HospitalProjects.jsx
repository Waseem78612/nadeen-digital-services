import ProjectGallery from '../../components/ui/ProjectGallery.jsx';

export default function HospitalProjectsPage() {
  return (
    <ProjectGallery
      title="Hospital Projects"
      subtitle="Healthcare Facility Design"
      description="Healthcare and institutional facility architectural designs with functional planning, MEP coordination, basement infrastructure and 3D visualisation — ensuring compliant, efficient and welcoming environments."
      metaDesc="Hospital project portfolio by Nadeem Architect. Healthcare facility design, MEP plans, institutional architecture Punjab Pakistan."
      items={[
        { img:'/uploads/4b2b1d80-c07c-45b4-9f8a-07f0380c1729.webp', title:'Multi-Storey Healthcare Facility — Parking Forecourt', tag:'3D Exterior Render', desc:'Large multi-storey healthcare complex with symmetrical facade, terracotta brick panel accents, climbing planted green walls and full-width paved parking forecourt with vehicle circulation.' },
        { img:'/uploads/4fad156e-b73d-4f92-bda0-3a609740851a.webp', title:'Hospital Basement Parking Plan', tag:'2D Basement Plan', desc:'2nd basement parking layout for hospital complex: 200+ car bays, two stair/lift cores, store room, panel room, UGWT (underground water tank) and transformer room — full column grid.' },
        { img:'/uploads/5af23669-9213-4504-82d1-9db5a67c11a9.webp', title:'Ground Floor Plumbing Plan', tag:'MEP Drawing', desc:'Ground floor MEP services: cold water supply, hot water distribution, SUI gas piping, geyser locations, main water supply line, pump connection and OHW tank routing — all annotated with pipe sizes.' },
        { img:'/uploads/1a3b8dd4-169d-4423-a803-1736933b07ce.webp', title:'Upper Floor Plumbing Plan', tag:'MEP Drawing', desc:'Upper floor plumbing layout: cold water, hot water and SUI gas distribution with fixture connections and OHW tank pipe routing — essential for multi-storey healthcare water systems.' },
        { img:'/uploads/2ab650dd-727c-4e8a-b53d-982201135dde.webp', title:'Mummty Floor MEP Plan', tag:'MEP Drawing', desc:'Mummty-level services layout with GHW tank, fibre shed and cold/hot water pipe routing — critical infrastructure for healthcare facility water supply.' },
        { img:'/uploads/2c59a8b5-8f61-48fe-8975-8edde06a5448.webp', title:'Structural Cross Section', tag:'Structural Drawing', desc:'Cross-section showing structural slab levels, OHW tank placement, floor layer compositions and construction specifications across a multi-storey facility.' },
        { img:'/uploads/4e9b3da6-dfd5-49f8-b26b-379730df4b95.webp', title:'Hospital Site Plan', tag:'2D Site Plan', desc:'Full site plan showing hospital plot on main carriageway with green belt shoulders, paved areas, parking bays, playground/recreation zones and full statement of area.' },
      ]}
    />
  );
}
