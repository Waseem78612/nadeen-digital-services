import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function GPSSurvey() {
  return (
    <ServicePageLayout
      title="GPS Survey Services"
      subtitle="Land Surveying"
      description="Precise GPS and land survey services for construction projects, boundary determination, and topographic mapping. Our survey team uses modern equipment to provide accurate data for your design and planning needs."
      metaDesc="GPS survey services by Nadeem Architect Abdullahkeem. Land surveying, topographic survey, boundary survey, site mapping near Multan Road, Punjab Pakistan."
      features={[
        {icon:'🛰️',title:'GPS Surveying',desc:"High-precision GPS surveys for site positioning and boundary determination."}
        {icon:'⛰️',title:'Topographic Survey',desc:"Contour maps showing ground levels and terrain features."}
        {icon:'📏',title:'Boundary Survey',desc:"Accurate demarcation of property boundaries with legal coordinates."}
        {icon:'🏗️',title:'Setting Out',desc:"Transferring design coordinates to the site for construction guidance."}
        {icon:'📊',title:'Volume Calculations',desc:"Cut and fill volume calculations for earthwork planning."}
        {icon:'🗺️',title:'Site Mapping',desc:"Detailed site maps showing existing features, trees, and structures."}
      ]}
      process={[
        {title:'Site Reconnaissance',desc:"Preliminary visit to understand terrain, access, and survey requirements."}
        {title:'Control Network',desc:"Establishing survey control points with known coordinates."}
        {title:'Data Collection',desc:"GPS and total station measurements across the site."}
        {title:'Data Processing',desc:"Office processing of survey data to produce drawings and reports."}
        {title:'Report Delivery',desc:"Survey report with plans, coordinates table, and area calculations."}
      ]}
    />
  );
}
