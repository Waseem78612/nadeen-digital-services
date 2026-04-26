import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function BOQ() {
  return (
    <ServicePageLayout
      title="Bill of Quantities (BOQ) Services"
      subtitle="Quantity Surveying"
      description="Accurate Bill of Quantities preparation for construction projects. Our BOQ services help clients, contractors, and project managers budget accurately, tender competitively, and control project costs effectively."
      metaDesc="Bill of Quantities (BOQ) services by Nadeem Architect Abdullahkeem. Construction cost estimation, quantity surveying, tender documents near Multan Road, Punjab."
      features={[
        {icon:'📊',title:'Detailed BOQ',desc:"Item-by-item measurement and description of all construction works."}
        {icon:'💰',title:'Cost Estimation',desc:"Accurate project cost forecasting at design and construction stages."}
        {icon:'📄',title:'Tender Documents',desc:"Complete tender packages including BOQ, specifications, and conditions."}
        {icon:'🔢',title:'Rate Analysis',desc:"Detailed breakdown of unit rates for all trade items."}
        {icon:'📈',title:'Variation Orders',desc:"Pricing of contract variations and change orders during construction."}
        {icon:'✅',title:'Final Account',desc:"Preparation of final account documents at project completion."}
      ]}
      process={[
        {title:'Drawing Review',desc:"Study of all architectural and engineering drawings to understand scope."}
        {title:'Measurement Taking',desc:"Systematic measurement of all construction items from drawings."}
        {title:'BOQ Compilation',desc:"Preparation of the BOQ in standard format with clear descriptions."}
        {title:'Rate Insertion',desc:"Current market rates applied to all measured items."}
        {title:'Final Document',desc:"BOQ document delivered in Excel and PDF formats."}
      ]}
    />
  );
}
