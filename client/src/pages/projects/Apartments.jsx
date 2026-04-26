import ProjectGallery from '../../components/ui/ProjectGallery.jsx';

export default function ApartmentsPage() {
  return (
    <ProjectGallery
      title="Apartment Projects"
      subtitle="Multi-Storey Residential"
      description="Multi-storey residential apartment building designs — from parametric concept models to classical facades, complete with basement parking plans, living room and bedroom interior renders."
      metaDesc="Apartment project portfolio by Nadeem Architect Abdullahkeem. Multi-storey residential buildings, 3D renders and apartment design Punjab Pakistan."
      items={[
        { img:'/uploads/14cc4f1f-5f3c-43b1-8c2f-8e9ac5c80c55.webp', title:'Multi-Block Apartment Complex — Concept Model', tag:'3D Concept Model', desc:'Large-scale SketchUp massing model for a curved multi-block apartment complex with angled towers, vertical fins, balcony bands, V-shaped entrance feature and tree-lined boulevard.' },
        { img:'/uploads/7bf362c9-64c1-4680-8f3b-9b5b5dd5f3ef.webp', title:'Twin Tower Apartment Facade', tag:'3D Exterior Render', desc:'Contemporary twin apartment towers: timber cladding panels, white horizontal fins, balcony planters and retail ground floor.' },
        { img:'/uploads/4be5729e-a300-4e3c-9d93-e4a3db52d060.webp', title:'Nova 37 — Classical Apartment Tower', tag:'3D Exterior Render', desc:'Six-storey luxury block: Haussmann-inspired white facade, mansard glass penthouse, black window shutters, wall sconces and front-lit retail podium at dusk.' },
        { img:'/uploads/3e5fb579-a6af-4610-8fb4-216a59f86687.webp', title:'High-Rise Residential Concept', tag:'3D Concept Model', desc:'Twin high-rise massing model with interlocking volumes, full-width balconies and glazed curtain wall sections.' },
        { img:'/uploads/1bdf3c81-26bc-4b74-8bd4-5459c189643c.webp', title:'Symmetrical Residential Block', tag:'3D Exterior Render', desc:'Multi-storey complex with symmetrical U-shaped courtyard, terracotta brick panels, climbing green walls and parking forecourt.' },
        { img:'/uploads/4fad156e-b73d-4f92-bda0-3a609740851a.webp', title:'2nd Basement Parking Plan', tag:'2D Basement Plan', desc:'200+ bay basement layout with two lift/stair cores, store, panel room, UGWT and transformer room — full column grid.' },
        { img:'/uploads/9f667077-0160-4b62-9cf9-6223189884c8.webp', title:'Apartment Living & Dining Room', tag:'3D Interior Render', desc:'Open-plan living/dining: white fluted wall, walnut table, green velvet chairs, globe pendants, grey sofa and indoor plants.' },
        { img:'/uploads/8a861f04-a984-4a2e-8f49-6a3c59c9776d.webp', title:'Apartment Bedroom — Dark Feature Wall', tag:'3D Interior Render', desc:'Dark anthracite panel TV wall with LED strip, copper pendants, grey platform bed and blue ottoman.' },
        { img:'/uploads/7f7af89d-a048-4048-a405-e7f4ba07810c.webp', title:'Apartment TV Feature Wall', tag:'3D Interior Render', desc:'Full-height dark grey cabinet TV wall with LED skirting strip, round blue ottoman and oak door.' },
        { img:'/uploads/8fbf9453-e545-49c1-a72c-23f9ea4fcddf.webp', title:'Apartment Kitchen — Appliance Wall', tag:'3D Interior Render', desc:'Two integrated Bosch double-door fridges in walnut tower, black marble backsplash, walnut island and marble flooring.' },
        { img:'/uploads/26f9cc31-3ca0-4a1f-8461-d673dd5d57a9.webp', title:'Multi-Storey Apartment Block — Street Elevation', tag:'3D Exterior Render', desc:'Contemporary 6-storey residential block: white horizontal panel facade, full-width glazed balconies, canopy entrance with inverted-V column feature, tree-lined frontage and street-level parking.' },
        { img:'/uploads/26fcd24c-bb45-442a-92a6-c44c296be2fe.webp', title:'Institutional Residential Block — Green Facade', tag:'3D Exterior Render', desc:'Five-storey residential/institutional complex: board-formed concrete fins with climbing green plants, brick parapet highlights, surface parking forecourt and open courtyard between two flanking wings.' },
        { img:'/uploads/91ed207c-3359-481c-8877-c30ffe8813f7.webp', title:'Multi-Block Apartment Complex — SketchUp Massing (View 2)', tag:'3D Concept Model', desc:'SketchUp massing model corner perspective: twin residential towers with staggered setbacks, vertical curtain-wall fins, cantilevered balcony slabs, V-shaped ground-level column feature at entrance forecourt and tree-lined boulevard.' },
        { img:'/uploads/585ed394-d13f-4347-8600-a11438ce89d4.webp', title:'Apartment Complex — Ground Floor Plan', tag:'2D Architectural Floor Plan', desc:'Site plan and ground floor layout: angled plot boundary with landscaped green buffer, left-side open parking grid (15+ bays), central entrance lobby with feature water element, right-side residential unit cluster with 6+ apartment units per floor, stair/lift cores, structural column grid and north arrow.' },
      ]}
    />
  );
}
