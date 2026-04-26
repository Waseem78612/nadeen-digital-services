import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function TechnicalDrawing() {
  return (
    <ServicePageLayout
      title="Technical Drawing & Blueprint Services"
      subtitle="Engineering Documentation"
      description="Precision technical drawings and blueprints for construction, engineering, and manufacturing. Our AutoCAD experts produce accurate, code-compliant documentation for every project type."
      metaDesc="Technical drawing and blueprint services by Nadeem Architect Abdullahkeem. AutoCAD drafting, construction drawings, floor plans, elevations, sections near Multan Road."
      features={[
        {icon:'📐',title:'AutoCAD Drafting',desc:"2D and 3D technical drawings using industry-standard AutoCAD software."}
        {icon:'📄',title:'Floor Plans',desc:"Accurate dimensioned floor plans with room labels and area calculations."}
        {icon:'🏗️',title:'Structural Drawings',desc:"Foundation plans, column layouts, beam schedules, and structural details."}
        {icon:'⚡',title:'MEP Drawings',desc:"Mechanical, electrical, and plumbing layouts for coordination."}
        {icon:'🔍',title:'Detail Drawings',desc:"Large-scale construction details for complex junctions and assemblies."}
        {icon:'📊',title:'As-Built Drawings',desc:"Documentation of completed construction for records and future modifications."}
      ]}
      process={[
        {title:'Requirement Analysis',desc:"Review of existing documents, site measurements, or design briefs."}
        {title:'Base Drawing Preparation',desc:"Setting up drawing sheets with correct scales, title blocks, and standards."}
        {title:'Drafting & Detailing',desc:"Accurate production of all required drawings to specification."}
        {title:'Review & Revision',desc:"Client review with up to 3 revision rounds included."}
        {title:'Final Delivery',desc:"DWG, PDF, and print-ready formats delivered."}
      ]}
    />
  );
}
