import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function TownPlanning() {
  return (
    <ServicePageLayout
      title="Town Planning Services"
      subtitle="Urban Development"
      description="Professional town planning services for residential schemes, commercial zones, and mixed-use developments. We create livable, sustainable communities that comply with local development regulations in Punjab."
      metaDesc="Town planning services by Nadeem Architect Abdullahkeem. Housing schemes, residential layouts, commercial zones, LDA/TMA approvals near Multan Road, Punjab."
      features={[
        {icon:'🏘️',title:'Housing Scheme Design',desc:"Complete layout plans for residential housing schemes and colonies."}
        {icon:'🛣️',title:'Road & Infrastructure',desc:"Road networks, utility corridors, and public amenity planning."}
        {icon:'🌳',title:'Green Spaces',desc:"Parks, playgrounds, and open spaces integrated into town layouts."}
        {icon:'🏪',title:'Commercial Zones',desc:"Planned commercial areas, markets, and business districts."}
        {icon:'📋',title:'Authority Approvals',desc:"LDA, TMA, and other authority submission and approval management."}
        {icon:'📐',title:'Survey Integration',desc:"GPS and topographic survey data integrated into planning maps."}
      ]}
      process={[
        {title:'Site Assessment',desc:"GPS survey, topographic mapping, and existing constraint analysis."}
        {title:'Concept Layout',desc:"Initial town layout showing zones, roads, and amenities."}
        {title:'Detailed Design',desc:"Final layout with plot schedules, road dimensions, and utility corridors."}
        {title:'Authority Submission',desc:"Preparation of LDA/TMA submission package."}
        {title:'Approval & Handover',desc:"Following up with authorities until scheme approval is obtained."}
      ]}
    />
  );
}
