import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function Planning() {
  return (
    <ServicePageLayout
      title="Planning Services"
      subtitle="Urban & Site Planning"
      description="Expert planning services for site development, land subdivision, and urban design. We prepare planning applications, feasibility studies, and master plans that comply with local regulations across Punjab."
      metaDesc="Planning services by Nadeem Architect Abdullahkeem. Site planning, master planning, land subdivision, feasibility studies near Multan Road, Punjab Pakistan."
      features={[
        {icon:'🗺️',title:'Site Planning',desc:"Optimal layout of buildings, roads, utilities, and green spaces on your site."}
        {icon:'📏',title:'Land Subdivision',desc:"Subdivision schemes and plot development plans for residential estates."}
        {icon:'🏙️',title:'Master Planning',desc:"Long-term development plans for large-scale projects and communities."}
        {icon:'📋',title:'Feasibility Studies',desc:"Site suitability, zoning compliance, and development potential assessment."}
        {icon:'🌳',title:'Landscape Planning',desc:"Integration of open spaces, parks, and green corridors into developments."}
        {icon:'🚗',title:'Circulation Planning',desc:"Road networks, parking, and pedestrian movement design."}
      ]}
      process={[
        {title:'Site Survey & Analysis',desc:"Assessment of topography, access, utilities, and planning constraints."}
        {title:'Concept Plan',desc:"Initial planning concept showing development zones and circulation."}
        {title:'Detailed Plan',desc:"Fully dimensioned site plan with all infrastructure elements."}
        {title:'Authority Submission',desc:"Preparation and submission of planning applications to authorities."}
        {title:'Approval Coordination',desc:"Liaison with planning departments until approval is obtained."}
      ]}
    />
  );
}
