import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function Architecture() {
  return (
    <ServicePageLayout
      title="Architectural Design Services"
      subtitle="Architecture & Design"
      description="Complete architectural design services from concept to construction documentation. With 15+ years of experience, Nadeem Architect delivers innovative, functional, and cost-effective designs for houses, apartments, offices, schools, hospitals, and commercial buildings."
      metaDesc="Architectural design services by Nadeem Architect Abdullahkeem — 15+ years. Houses, apartments, offices, schools, hospitals. AutoCAD, 3D design near Multan Road, Punjab."
      features={[
        {icon:'🏠',title:'Residential Design',desc:"Custom house plans, bungalows, and residential buildings tailored to your needs."}
        {icon:'🏢',title:'Commercial Design',desc:"Office buildings, plazas, malls, and mixed-use developments."}
        {icon:'🏥',title:'Institutional Design',desc:"Schools, hospitals, mosques, and community buildings."}
        {icon:'🌿',title:'Sustainable Design',desc:"Energy-efficient and environmentally conscious architectural solutions."}
        {icon:'📐',title:'2D & 3D Design',desc:"Complete 2D drawings and 3D visualizations for client approval."}
        {icon:'📋',title:'Approval Drawings',desc:"Drawings prepared for government approvals and NOCs."}
      ]}
      process={[
        {title:'Site Analysis & Brief',desc:"Understanding the site, local bylaws, client requirements, and budget."}
        {title:'Concept Design',desc:"Initial design concepts showing massing, layout, and aesthetic direction."}
        {title:'Design Development',desc:"Refined design with detailed floor plans, elevations, and sections."}
        {title:'Working Drawings',desc:"Full construction documentation for tendering and building."}
        {title:'Approval Support',desc:"Assistance with building permit applications and authority submissions."}
      ]}
    />
  );
}
