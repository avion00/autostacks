import { Toaster } from "@/components/ui/sonner";
import ChatWidget from "@/components/ChatWidget";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FeaturesPage from "./pages/Features";
import Portfolio from "./pages/Portfolio";
import CheckPy from "./pages/CheckPy";
import NotFound from "./pages/NotFound";
import ManufacturingPage from "@/pages/ManufacturingPage";
import HealthcarePage from "@/pages/HealthcarePage";


import InsurancePage from "@/pages/InsurancePage";

import RealEstatePage from "@/pages/RealEstatePage";
import AgenticAiPage from "@/pages/AgenticAiPage";
import GenerativeAiPage from "@/pages/GenerativeAiPage";
import AiChatbotPage from "@/pages/AiChatbotPage";
import MachineLearningPage from "./pages/MachineLearningPage";
import UiUxPage from "./pages/UiUxPage";
import AppDevPage from "./pages/AppDevPage";
import WebDevelopmentPage from "./pages/WebDevelopmentPage";
import BrandingPage from "./pages/BrandingPage";
import CompanyPage from "./pages/CompanyPage";
import BlogPage from "./pages/BlogPage";
import BlogListingPage from "./pages/BlogListingPage";
import BlogPostPageNew from "./pages/BlogPostPageNew";
import AiConsultingPage from "./pages/AiConsultingPage";
import WorkPage from "./pages/WorkPage";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import Sitemap from "./pages/Sitemap";
import AllServices from "./pages/AllServices";

// Manufacturing Solutions
import CadToBomExtraction from "./pages/solutions/manufacturing/CadToBomExtraction";
import VisualInspection from "./pages/solutions/manufacturing/VisualInspection";
import InventoryManagement from "./pages/solutions/manufacturing/InventoryManagement";
import AiQuoting from "./pages/solutions/manufacturing/AiQuoting";
import PidDigitization from "./pages/solutions/manufacturing/PidDigitization";
import AiCustomerSupport from "./pages/solutions/manufacturing/AiCustomerSupport";
import DocumentSearch from "./pages/solutions/manufacturing/DocumentSearch";
import QualityControl from "./pages/solutions/manufacturing/QualityControl";

// Healthcare Solutions
import MedicalCoding from "./pages/solutions/healthcare/MedicalCoding";
import ClaimsTriage from "./pages/solutions/healthcare/ClaimsTriage";
import PatientFaq from "./pages/solutions/healthcare/PatientFaq";
import CareNavigation from "./pages/solutions/healthcare/CareNavigation";
import DocumentSearchHealthcare from "./pages/solutions/healthcare/DocumentSearchHealthcare";
import RpaIntake from "./pages/solutions/healthcare/RpaIntake";

// Insurance Solutions
import FnolIntake from "./pages/solutions/insurance/FnolIntake";
import ClaimsSummaries from "./pages/solutions/insurance/ClaimsSummaries";
import PolicyQa from "./pages/solutions/insurance/PolicyQa";
import AgentAssist from "./pages/solutions/insurance/AgentAssist";
import DocumentAi from "./pages/solutions/insurance/DocumentAi";

// Real Estate Solutions
import LeadQualification from "./pages/solutions/realestate/LeadQualification";
import PropertyDocSearch from "./pages/solutions/realestate/PropertyDocSearch";
import CompsExtractor from "./pages/solutions/realestate/CompsExtractor";
import SchedulingAgent from "./pages/solutions/realestate/SchedulingAgent";

// UI/UX Workflow Pages
import UserResearch from "./pages/services/uiux/UserResearch";
import Wireframing from "./pages/services/uiux/Wireframing";
import HighFidelity from "./pages/services/uiux/HighFidelity";
import UsabilityTesting from "./pages/services/uiux/UsabilityTesting";
import DesignSystem from "./pages/services/uiux/DesignSystem";

// App Development Workflow Pages
import RequirementAnalysis from "./pages/services/appdev/RequirementAnalysis";
import Architecture from "./pages/services/appdev/Architecture";
import ApiDevelopment from "./pages/services/appdev/ApiDevelopment";
import TestingDebugging from "./pages/services/appdev/TestingDebugging";
import StoreDeployment from "./pages/services/appdev/StoreDeployment";

// Web Development Workflow Pages
import UiIntegration from "./pages/services/webdev/UiIntegration";
import BackendSetup from "./pages/services/webdev/BackendSetup";
import CmsCreation from "./pages/services/webdev/CmsCreation";
import SeoOptimization from "./pages/services/webdev/SeoOptimization";
import DeploymentMaintenance from "./pages/services/webdev/DeploymentMaintenance";

// Branding Workflow Pages
import LogoDesign from "./pages/services/branding/LogoDesign";
import Typography from "./pages/services/branding/Typography";
import BrandVoice from "./pages/services/branding/BrandVoice";
import MarketingCollateral from "./pages/services/branding/MarketingCollateral";
import SocialMediaIdentity from "./pages/services/branding/SocialMediaIdentity";

import { ScrollToTop } from "@/components/ScrollToTop";
import { AuthProvider } from "@/contexts/AuthContext";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminBlogs from "@/pages/admin/AdminBlogs";
import AdminBlogEditor from "@/pages/admin/AdminBlogEditor";
import AdminCategories from "@/pages/admin/AdminCategories";
import AdminTags from "@/pages/admin/AdminTags";
import AdminContacts from "@/pages/admin/AdminContacts";
import AdminKnowledgeBase from "@/pages/admin/AdminKnowledgeBase";
import AdminChatHistory from "@/pages/admin/AdminChatHistory";


const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
      <TooltipProvider>
        <Toaster position="top-center" richColors closeButton />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/check-py" element={<CheckPy />} />
          <Route path="/services" element={<AllServices />} />
          
          {/* Industry Pages */}
          <Route path="/industries/manufacturing" element={<ManufacturingPage />} />
          <Route path="/industries/healthcare" element={<HealthcarePage />} />
          <Route path="/industries/insurance" element={<InsurancePage />} />
          <Route path="/industries/real-estate" element={<RealEstatePage />} />
          
          {/* Build/AI Pages */}
          <Route path="/build/agentic-ai" element={<AgenticAiPage />} />
          <Route path="/build/generative-ai" element={<GenerativeAiPage />} />
          <Route path="/build/ai-chatbot" element={<AiChatbotPage />} />
          <Route path="/build/ai-consulting" element={<AiConsultingPage />} />
          <Route path="/build/ml-development" element={<MachineLearningPage />} />
          
          {/* Service Pages */}
          <Route path="/services/ui-ux" element={<UiUxPage />} />
          <Route path="/services/app-development" element={<AppDevPage />} />
          <Route path="/services/web-development" element={<WebDevelopmentPage />} />
          <Route path="/services/branding" element={<BrandingPage />} />
          
          {/* Company & Blog */}
          <Route path="/company" element={<CompanyPage />} />
                    <Route path="/blog1" element={<BlogPage />} />
          <Route path="/blog" element={<BlogListingPage />} />
          <Route path="/blog/:slug" element={<BlogPostPageNew />} />
          <Route path="/work" element={<WorkPage />} />
          
          {/* Legal Pages */}
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/sitemap" element={<Sitemap />} />
          
          {/* Manufacturing Solutions */}
          <Route path="/industries/manufacturing/cad-to-bom-extraction" element={<CadToBomExtraction />} />
          <Route path="/industries/manufacturing/visual-inspection" element={<VisualInspection />} />
          <Route path="/industries/manufacturing/inventory-management" element={<InventoryManagement />} />
          <Route path="/industries/manufacturing/ai-quoting-&-estimation" element={<AiQuoting />} />
          <Route path="/industries/manufacturing/p&id-digitization" element={<PidDigitization />} />
          <Route path="/industries/manufacturing/ai-customer-support" element={<AiCustomerSupport />} />
          <Route path="/industries/manufacturing/document-search" element={<DocumentSearch />} />
          <Route path="/industries/manufacturing/quality-control" element={<QualityControl />} />
          
          {/* Healthcare Solutions */}
          <Route path="/industries/healthcare/medical-coding-assistant" element={<MedicalCoding />} />
          <Route path="/industries/healthcare/claims-triage" element={<ClaimsTriage />} />
          <Route path="/industries/healthcare/patient-faq-agent" element={<PatientFaq />} />
          <Route path="/industries/healthcare/care-navigation" element={<CareNavigation />} />
          <Route path="/industries/healthcare/document-search" element={<DocumentSearchHealthcare />} />
          <Route path="/industries/healthcare/rpa-for-intake" element={<RpaIntake />} />
          
          {/* Insurance Solutions */}
          <Route path="/industries/insurance/fnol-intake" element={<FnolIntake />} />
          <Route path="/industries/insurance/claims-summaries" element={<ClaimsSummaries />} />
          <Route path="/industries/insurance/policy-qa" element={<PolicyQa />} />
          <Route path="/industries/insurance/agent-assist" element={<AgentAssist />} />
          <Route path="/industries/insurance/document-ai" element={<DocumentAi />} />
          
          {/* Real Estate Solutions */}
          <Route path="/industries/real-estate/lead-qualification" element={<LeadQualification />} />
          <Route path="/industries/real-estate/property-doc-search" element={<PropertyDocSearch />} />
          <Route path="/industries/real-estate/comps-extractor" element={<CompsExtractor />} />
          <Route path="/industries/real-estate/scheduling-agent" element={<SchedulingAgent />} />
          
          {/* UI/UX Workflow Pages */}
          <Route path="/services/ui-ux/user-research-&-personas" element={<UserResearch />} />
          <Route path="/services/ui-ux/wireframing-&-low-fidelity-mockups" element={<Wireframing />} />
          <Route path="/services/ui-ux/high-fidelity-prototypes-(figma)" element={<HighFidelity />} />
          <Route path="/services/ui-ux/usability-testing" element={<UsabilityTesting />} />
          <Route path="/services/ui-ux/design-system-&-handoff" element={<DesignSystem />} />
          
          {/* App Development Workflow Pages */}
          <Route path="/services/app-development/requirement-analysis" element={<RequirementAnalysis />} />
          <Route path="/services/app-development/architecture-&-ui-integration" element={<Architecture />} />
          <Route path="/services/app-development/api-development" element={<ApiDevelopment />} />
          <Route path="/services/app-development/testing-&-debugging" element={<TestingDebugging />} />
          <Route path="/services/app-development/play-store-/-app-store-deployment" element={<StoreDeployment />} />
          
          {/* Web Development Workflow Pages */}
          <Route path="/services/web-development/ui-integration-&-responsiveness" element={<UiIntegration />} />
          <Route path="/services/web-development/backend-&-database-setup" element={<BackendSetup />} />
          <Route path="/services/web-development/cms-/-admin-panel-creation" element={<CmsCreation />} />
          <Route path="/services/web-development/seo-&-performance-optimization" element={<SeoOptimization />} />
          <Route path="/services/web-development/deployment-&-maintenance" element={<DeploymentMaintenance />} />
          
          {/* Branding Workflow Pages */}
          <Route path="/services/branding/logo-design" element={<LogoDesign />} />
          <Route path="/services/branding/typography-&-color-guidelines" element={<Typography />} />
          <Route path="/services/branding/brand-voice-development" element={<BrandVoice />} />
          <Route path="/services/branding/marketing-collateral-design" element={<MarketingCollateral />} />
          <Route path="/services/branding/social-media-identity" element={<SocialMediaIdentity />} />
          
          {/* Admin Dashboard */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="blogs" element={<AdminBlogs />} />
            <Route path="blogs/new" element={<AdminBlogEditor />} />
            <Route path="blogs/:id/edit" element={<AdminBlogEditor />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="tags" element={<AdminTags />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="knowledge-base" element={<AdminKnowledgeBase />} />
            <Route path="chats" element={<AdminChatHistory />} />
          </Route>

          {/* 404 - ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <ChatWidget />
    </TooltipProvider>
      </AuthProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
