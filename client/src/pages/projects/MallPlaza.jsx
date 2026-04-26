import ProjectGallery from '../../components/ui/ProjectGallery.jsx';

export default function MallPlazaPage() {
  return (
    <ProjectGallery
      title="Mall & Plaza Projects"
      subtitle="Commercial Plaza Architecture"
      description="Shopping plaza and commercial complex architectural designs — complete with detailed 2D site plans, ground floor layouts, basement parking, branding design and photorealistic 3D exterior visualisations."
      metaDesc="Mall and plaza project portfolio by Nadeem Architect. Commercial plaza design, shopping complex floor plans, 3D renders Abdullahkeem Punjab Pakistan."
      items={[
        { img:'/uploads/00a293ae-a232-4aef-bfaa-1a91148a9867.webp', title:'Commercial Plaza — Ground Floor Plan', tag:'2D Floor Plan', desc:'Complete ground floor plan for 20-unit commercial plaza: shops numbered 1–20, halls (595–1162 Sft), 6-ft arcade, 42-ft central driveway, 30-ft parking and staircase cores on Northern Bypass Road.' },
        { img:'/uploads/4e9b3da6-dfd5-49f8-b26b-379730df4b95.webp', title:'Sufi City — Site Plan', tag:'2D Site Plan', desc:'Full site plan at 1/10"=1\'-0" scale: 223\'×245\' plot on 55\'-0" carriageway, 10\' green belt shoulders, two playgrounds (53\'×66\' and 56\'×90\'), paved areas, parking bays, schedule of reinforcement and statement of area.' },
        { img:'/uploads/4fad156e-b73d-4f92-bda0-3a609740851a.webp', title:'2nd Basement Parking Plan', tag:'2D Basement Plan', desc:'Large-scale 2nd basement parking layout with 200+ bays, two lift/stair cores, store room, panel room, UGWT and transformer room — fully dimensioned with structural column grid.' },
        { img:'/uploads/1ddf15ff-bb44-4cdc-8949-1701cfbfbdb8.webp', title:'Al-Rafay Commercial — Entry Branding Wall', tag:'Branding & Signage', desc:'Branded commercial entry wall: granite stone cladding with backlit brand logo, sculptural flying bird motifs, uplighting and landscaped planting strip.' },
        { img:'/uploads/1bbfe6c5-83a9-481c-a371-9f6adafadcee.webp', title:'Commercial Facade — Parametric Design', tag:'3D Exterior Render', desc:'Two-storey commercial building with bold parametric hexagonal decorative screen, lime-green vertical accent columns, exposed concrete texture and climbing planted green walls.' },
        { img:'/uploads/1bdf3c81-26bc-4b74-8bd4-5459c189643c.webp', title:'Commercial Complex — 3D Exterior View', tag:'3D Exterior Render', desc:'Large commercial complex rendered with symmetrical U-shaped layout, decorative facade panels, planted vertical gardens and full-width paved forecourt.' },
        { img:'/uploads/4be5729e-a300-4e3c-9d93-e4a3db52d060.webp', title:'Nova 37 — Mixed-Use Building', tag:'3D Exterior Render', desc:'Six-storey Haussmann-inspired white building with mansard glass penthouse, wall-mounted sconces and ground floor retail at dusk.' },
        { img:'/uploads/1405b280-171c-491b-b12d-f4390d29b193.webp', title:'Shopping Mall — Grand Atrium Interior', tag:'3D Interior Render', desc:'Dramatic shopping mall atrium interior: full-height glazed skylight ceiling with diagonal steel grid, V-shaped white structural fins lining both sides, large-format diamond-pattern terrazzo flooring, luxury car display (white sports car and black SUV), retail shopfronts on multiple levels and animated pedestrian figures.' },
      ]}
    />
  );
}
