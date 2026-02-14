import {
  Bot,
  Stethoscope,
  HeartPulse,
  FileText,
  Activity,
  Brain,
  ShieldCheck,
  Users2,
  Database,
  Microscope,
  ClipboardCheck,
  Syringe,
  Cpu,
  Building,
  LineChart,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "AI Clinical Assistants",
    desc: "Virtual AI copilots for clinicians — supporting documentation, note summarization, coding, and medical decision support directly within EHRs.",
    icon: Bot,
  },
  {
    title: "Predictive Patient Analytics",
    desc: "Machine learning models forecast patient risk, readmission probability, and chronic condition progression for proactive intervention.",
    icon: Activity,
  },
  {
    title: "Automated Medical Coding & Billing",
    desc: "NLP-powered systems for ICD/CPT coding and claims summarization, improving compliance and reimbursement speed.",
    icon: FileText,
  },
  {
    title: "AI Radiology & Imaging Analysis",
    desc: "Computer vision tools for anomaly detection in X-rays, MRIs, and CT scans — assisting radiologists in diagnosis and prioritization.",
    icon: Microscope,
  },
  {
    title: "Patient Engagement & Virtual Care",
    desc: "AI chatbots and voice assistants handle intake, scheduling, triage, and follow-up, improving satisfaction while reducing administrative load.",
    icon: Users2,
  },
  {
    title: "Clinical Decision Support Systems",
    desc: "AI models recommend optimal treatments and medication pathways using patient history and real-time vitals.",
    icon: Brain,
  },
  {
    title: "Operational Intelligence",
    desc: "AI dashboards for hospital resource allocation, bed management, and real-time performance analytics across departments.",
    icon: LineChart,
  },
  {
    title: "Pharma & Research Automation",
    desc: "Data-driven tools for molecule screening, trial management, and bioinformatics — accelerating research and reducing costs.",
    icon: Syringe,
  },
  {
    title: "EHR & Data Interoperability",
    desc: "Secure integrations with Epic, Cerner, and FHIR-based APIs to unify patient data and enable longitudinal insights.",
    icon: Database,
  },
  {
    title: "Clinical Quality & Compliance",
    desc: "Automated compliance tracking, audit reporting, and HIPAA/GDPR-aligned privacy controls for sensitive patient data.",
    icon: ShieldCheck,
  },
  {
    title: "Hospital Workflow Automation",
    desc: "AI-driven task routing for labs, pharmacy, and nursing staff — reducing administrative friction and enhancing care coordination.",
    icon: ClipboardCheck,
  },
  {
    title: "IoMT & Smart Device Integration",
    desc: "Real-time patient monitoring from connected medical devices, with alerts for anomalies and trend deviations.",
    icon: Cpu,
  },
];

const HealthcareExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Expertise in <span className="text-primary">Healthcare AI</span>{" "}
            Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From AI-driven triage and patient analytics to radiology
            interpretation and EHR automation — we design{" "}
            <strong>trusted, compliant, and clinically validated</strong> AI
            solutions that optimize workflows, elevate patient outcomes, and
            empower healthcare providers.
          </p>
        </div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Icon + Title */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold leading-snug">{title}</h3>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>

              {/* Subtle footer chip */}
              <div className="mt-5">
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-full px-3 py-1 bg-background/60">
                  <Stethoscope className="h-3.5 w-3.5" />
                  Built for clinical environments
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Small closing note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need something not listed? We tailor HIPAA-compliant AI models for
          your specific care workflow, patient population, and EHR ecosystem.
        </div>
      </div>
    </section>
  );
};

export default HealthcareExpertise;
