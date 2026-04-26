import ServicePageLayout from '../../components/ui/ServicePageLayout.jsx';

export default function WebDev() {
  return (
    <ServicePageLayout
      title="Web Development"
      subtitle="Digital Solutions"
      description="Professional web development services for businesses of all sizes. From corporate websites to e-commerce stores and custom web applications — we build fast, secure, and SEO-optimized websites that generate results."
      metaDesc="Web development services by Nadeem Digital Abdullahkeem. Custom websites, e-commerce, corporate sites, SEO optimization near Multan Road, Punjab Pakistan."
      features={[
        {icon:'🌐',title:'Corporate Websites',desc:'Professional company websites that establish your online presence and credibility.'},
        {icon:'🛒',title:'E-Commerce Stores',desc:'WooCommerce and custom online stores with payment gateway integration.'},
        {icon:'📱',title:'Mobile-Responsive',desc:'All websites are fully responsive and optimized for mobile devices.'},
        {icon:'🔍',title:'SEO Optimized',desc:'Built with search engine optimization best practices from day one.'},
        {icon:'⚡',title:'Fast Performance',desc:'Optimized for Core Web Vitals and page speed scores above 90.'},
        {icon:'🔒',title:'Secure & Maintained',desc:'SSL, backups, and ongoing maintenance packages available.'},
      ]}
      process={[
        {title:'Discovery & Planning',desc:'Requirements gathering, sitemap design, and technology selection.'},
        {title:'UI/UX Design',desc:'Wireframes and visual design mockups for client approval.'},
        {title:'Development',desc:'Front-end and back-end development with regular progress demos.'},
        {title:'Testing & Launch',desc:'Cross-browser testing, performance optimization, and go-live.'},
        {title:'Training & Support',desc:'CMS training and ongoing technical support.'},
      ]}
    />
  );
}
