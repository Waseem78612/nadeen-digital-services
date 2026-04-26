import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainLayout from './components/layout/MainLayout.jsx';

import Home           from './pages/Home.jsx';
import ServicesPage   from './pages/Services.jsx';
import AboutPage      from './pages/About.jsx';
import ContactPage    from './pages/Contact.jsx';
import NotFound       from './pages/NotFound.jsx';

// Architecture service pages
import ArchitecturePage      from './pages/architecture/Architecture.jsx';
import InteriorDesignPage    from './pages/architecture/InteriorDesign.jsx';
import TechnicalDrawingPage  from './pages/architecture/TechnicalDrawing.jsx';
import PlanningPage          from './pages/architecture/Planning.jsx';
import RenovationPage        from './pages/architecture/Renovation.jsx';
import BOQPage               from './pages/architecture/BOQ.jsx';
import TownPlanningPage      from './pages/architecture/TownPlanning.jsx';
import GPSSurveyPage         from './pages/architecture/GPSSurvey.jsx';

// Digital service pages
import WebDevPage            from './pages/digital/WebDev.jsx';
import GraphicDesignPage     from './pages/digital/GraphicDesign.jsx';

// Portfolio / Case Studies
import ProjectsPage          from './pages/projects/Projects.jsx';
import HouseProjectsPage     from './pages/projects/HouseProjects.jsx';
import ApartmentsPage        from './pages/projects/Apartments.jsx';
import VillasPage            from './pages/projects/Villas.jsx';
import TownPlanProjectsPage  from './pages/projects/TownPlanProjects.jsx';
import OfficeBuildingsPage   from './pages/projects/OfficeBuildings.jsx';
import HospitalProjectsPage  from './pages/projects/HospitalProjects.jsx';
import SchoolProjectsPage    from './pages/projects/SchoolProjects.jsx';
import MallPlazaPage         from './pages/projects/MallPlaza.jsx';
import BOQProjectsPage       from './pages/projects/BOQProjects.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Core pages */}
          <Route path="/"          element={<Home />} />
          <Route path="/services"  element={<ServicesPage />} />
          <Route path="/about"     element={<AboutPage />} />
          <Route path="/contact"   element={<ContactPage />} />

          {/* Architecture services */}
          <Route path="/services/architecture"       element={<ArchitecturePage />} />
          <Route path="/services/interior-design"    element={<InteriorDesignPage />} />
          <Route path="/services/technical-drawing"  element={<TechnicalDrawingPage />} />
          <Route path="/services/planning"           element={<PlanningPage />} />
          <Route path="/services/renovation"         element={<RenovationPage />} />
          <Route path="/services/boq"                element={<BOQPage />} />
          <Route path="/services/town-planning"      element={<TownPlanningPage />} />
          <Route path="/services/gps-survey"         element={<GPSSurveyPage />} />

          {/* Digital services */}
          <Route path="/services/web-development"    element={<WebDevPage />} />
          <Route path="/services/graphic-design"     element={<GraphicDesignPage />} />

          {/* Case Studies / Portfolio */}
          <Route path="/projects"                    element={<ProjectsPage />} />
          <Route path="/projects/houses"             element={<HouseProjectsPage />} />
          <Route path="/projects/apartments"         element={<ApartmentsPage />} />
          <Route path="/projects/villas"             element={<VillasPage />} />
          <Route path="/projects/town-planning"      element={<TownPlanProjectsPage />} />
          <Route path="/projects/office-buildings"   element={<OfficeBuildingsPage />} />
          <Route path="/projects/hospitals"          element={<HospitalProjectsPage />} />
          <Route path="/projects/schools"            element={<SchoolProjectsPage />} />
          <Route path="/projects/mall-plaza"         element={<MallPlazaPage />} />
          <Route path="/projects/boq"                element={<BOQProjectsPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster position="bottom-right" toastOptions={{ style: { fontFamily: '"DM Sans",sans-serif', fontSize: '14px', borderRadius: '12px', border: '1px solid #1e293b', background: '#0f172a', color: '#f1f5f9' } }} />
    </BrowserRouter>
  );
}
