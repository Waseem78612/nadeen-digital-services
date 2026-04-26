import ProjectGallery from '../../components/ui/ProjectGallery.jsx';

export default function TownPlanProjectsPage() {
  return (
    <ProjectGallery
      title="Town Planning Projects"
      subtitle="Urban & Site Layout Planning"
      description="Comprehensive town layout and site planning projects — including full site plans with road carriageways, green belt shoulders, playground allocations, parking layouts and commercial plot schemes across Punjab."
      metaDesc="Town planning portfolio by Nadeem Architect. Urban layout, site planning, commercial schemes, master plans Punjab Pakistan."
      items={[
        { img:'/uploads/4e9b3da6-dfd5-49f8-b26b-379730df4b95.webp', title:'Sufi City — Full Site Plan', tag:'2D Site Plan', desc:'Comprehensive site plan at 1/10"=1\'-0": 223\'×245\' plot on 55\' main road carriageway, 10\' green belt shoulders, 12\'-6" side shoulders, two playgrounds, multiple paved areas, perimeter parking, schedule of reinforcement and statement of area.' },
        { img:'/uploads/00a293ae-a232-4aef-bfaa-1a91148a9867.webp', title:'Commercial Complex Site Layout', tag:'2D Site Plan', desc:'Site layout for 20-unit commercial complex on Northern Bypass Road: shops, halls, 42-ft driveway, 30-ft parking, arcade and access to Bosan Road Bypass Chowk.' },
        { img:'/uploads/4fad156e-b73d-4f92-bda0-3a609740851a.webp', title:'Multi-Storey Development — 2nd Basement Plan', tag:'2D Basement Plan', desc:'Basement parking level plan with 200+ car bays, structural column grid, lift/stair cores, store, panel room, UGWT and transformer room — key component of multi-level town centre development.' },
        { img:'/uploads/4a635676-4848-4bfa-ae79-4e41c1f9ce07.webp', title:'Villa Estate — Colored Site Plan', tag:'Colored Site Plan', desc:'Colored site and ground floor plan for villa estate: building footprint with landscape context, paved entry, parking bays, sunken lawn, kitchen garden and perimeter tree planting.' },
        { img:'/uploads/1bdf3c81-26bc-4b74-8bd4-5459c189643c.webp', title:'Residential Development — 3D Site View', tag:'3D Exterior Render', desc:'Multi-block residential development from site level showing symmetrical block arrangement, courtyard layout and full-width access road.' },
        { img:'/uploads/1bbfe6c5-83a9-481c-a371-9f6adafadcee.webp', title:'Commercial Boulevard Facade Design', tag:'3D Exterior Render', desc:'Street-level commercial building facade: parametric screen, planted green walls and distinctive architectural identity suitable for town centre boulevard.' },
        { img:'/uploads/1ddf15ff-bb44-4cdc-8949-1701cfbfbdb8.webp', title:'Al-Rafay Commercial — Site Entrance Feature', tag:'Branding & Landscaping', desc:'Branded site entrance wall setting the identity of the development: granite cladding, sculptural bird motifs, backlit logo signage and landscaped planting strip.' },
      ]}
    />
  );
}
