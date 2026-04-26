import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function Renovation() {
  return (
    <ServicePageLayout
      title="Renovation & Remodeling Design"
      subtitle="Renovation Architecture"
      description="Breathe new life into existing buildings with our renovation and remodeling design services. From full home renovations to commercial refurbishments — we design transformations that add value and functionality."
      metaDesc="Renovation and remodeling design services by Nadeem Architect Abdullahkeem. Home renovation, commercial refurbishment, addition design near Multan Road, Punjab."
      features={[
        {icon:'🔨',title:'Home Renovation',desc:"Complete redesign and refurbishment of existing houses and apartments."}
        {icon:'🏢',title:'Commercial Renovation',desc:"Office, retail, and hospitality space upgrades and modernization."}
        {icon:'➕',title:'Additions & Extensions',desc:"Adding extra rooms, floors, or wings to existing structures."}
        {icon:'🚿',title:'Kitchen & Bath Remodels',desc:"Specialized renovation design for kitchens and bathrooms."}
        {icon:'🧱',title:'Façade Renovation',desc:"Exterior face-lifts to improve building appearance and property value."}
        {icon:'♻️',title:'Adaptive Reuse',desc:"Converting old buildings to new uses — factories to offices, etc."}
      ]}
      process={[
        {title:'Existing Building Survey',desc:"Measured survey and documentation of the existing structure."}
        {title:'Renovation Concept',desc:"Design proposals showing the transformation with before/after visuals."}
        {title:'Detailed Design',desc:"Construction drawings for the renovation work."}
        {title:'Specification Writing',desc:"Material and workmanship specifications for contractors."}
        {title:'Site Supervision',desc:"Monitoring renovation work to ensure design standards are met."}
      ]}
    />
  );
}
