import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function GraphicDesign() {
  return (
    <ServicePageLayout
      title="Graphic Designing"
      subtitle="Visual Communication"
      description="Creative graphic design services that communicate your brand identity with impact. From logo design to marketing materials — we craft visual solutions that make your business stand out in the market."
      metaDesc="Graphic design services by Nadeem Digital Abdullahkeem. Logo design, branding, social media graphics, printing design near Multan Road, Punjab Pakistan."
      features={[
        {icon:'✏️',title:'Logo & Brand Identity',desc:'Memorable logos and complete brand identity systems for new and existing businesses.'},
        {icon:'📱',title:'Social Media Graphics',desc:'Eye-catching posts, stories, banners, and profile designs for all platforms.'},
        {icon:'🖨️',title:'Print Design',desc:'Business cards, flyers, brochures, banners, and packaging design.'},
        {icon:'📊',title:'Presentation Design',desc:'Professional PowerPoint and pitch deck design that impresses clients.'},
        {icon:'🎯',title:'Marketing Materials',desc:'Posters, catalogs, advertisements, and promotional materials.'},
        {icon:'🌐',title:'Web Graphics',desc:'Icons, illustrations, infographics, and website imagery.'},
      ]}
      process={[
        {title:'Brief & Research',desc:'Understanding your brand, audience, competitors, and design goals.'},
        {title:'Concept Development',desc:'2-3 initial concepts presented for feedback and direction.'},
        {title:'Refinement',desc:'Selected concept refined based on your feedback.'},
        {title:'Final Artwork',desc:'Production of final files in all required formats.'},
        {title:'Brand Guidelines',desc:'Brand guide documenting logo usage, colors, and typography rules.'},
      ]}
    />
  );
}
