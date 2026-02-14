import {
  Bot,
  Factory,
  Camera,
  Cpu,
  CircuitBoard,
  Boxes,
  Cog,
  Activity,
  Database,
  Layers,
  LineChart,
  Wrench,
  ShieldCheck,
  Gauge,
  Truck,
  Package,
  TimerReset,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Smart Factory AI Agents",
    desc: "Autonomous copilots for ops: dispatch, escalation, SOP retrieval, line changeovers, and automated reporting.",
    icon: Bot,
  },
  {
    title: "Computer Vision QA",
    desc: "Real-time defect detection, surface inspection, part presence, OCR for labels & lot numbers on the edge.",
    icon: Camera,
  },
  {
    title: "Predictive Maintenance",
    desc: "Failure prediction from vibration, temperature, and PLC tags; alerting and maintenance window optimization.",
    icon: TimerReset,
  },
  {
    title: "Digital Twins & Simulation",
    desc: "Process twins for what-if analysis, layout optimization, throughput modeling, and cycle-time reduction.",
    icon: Layers,
  },
  {
    title: "CAD → BOM Automation",
    desc: "Blueprint parsing, GD&T checks, auto-BOM generation, and ERP/PLM sync to cut engineering handoff time.",
    icon: CircuitBoard,
  },
  {
    title: "Robotics & Assembly",
    desc: "Vision-guided picking, path planning, auto-calibration, and robot cell performance analytics.",
    icon: Wrench,
  },
  {
    title: "Supply Chain Optimization",
    desc: "Demand forecasting, dynamic safety stock, supplier risk signals, and inbound/outbound flow optimization.",
    icon: Truck,
  },
  {
    title: "Inventory & Warehouse",
    desc: "Slotting, cycle counting with vision, misplacement detection, and real-time stock accuracy dashboards.",
    icon: Package,
  },
  {
    title: "Quality Control & SPC",
    desc: "Automated SPC alarms, traceability, genealogy, and first-pass yield optimization across lines and shifts.",
    icon: ShieldCheck,
  },
  {
    title: "MES/ERP/PLC Integration",
    desc: "Bidirectional connectors to SAP/Oracle, MES, and PLC/SCADA for live tags, orders, and downtime codes.",
    icon: Database,
  },
  {
    title: "OEE & Performance Analytics",
    desc: "Unified OEE with loss tree drill-downs, bottleneck detection, and shift/line benchmarking.",
    icon: Gauge,
  },
  {
    title: "Process & Cost Intelligence",
    desc: "Margin and cost-to-serve analytics, recipe conformance, scrap root-cause, and continuous improvement loops.",
    icon: LineChart,
  },
];

const ManufacturingExpertise = () => {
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
            Expertise in <span className="text-primary">Manufacturing AI</span>{" "}
            Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From vision-powered quality to predictive maintenance, digital
            twins, and ERP/MES/PLC integration — we build **production-grade**
            AI systems that reduce downtime, increase throughput, and improve
            yield.
          </p>
        </div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Top accent line */}
              {/* <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/70 via-primary/40 to-transparent rounded-t-2xl" /> */}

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
                  <Factory className="h-3.5 w-3.5" />
                  Built for real factory environments
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Small closing note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need something not listed? We tailor models and connectors for your
          equipment, data stack, and compliance requirements.
        </div>
      </div>
    </section>
  );
};

export default ManufacturingExpertise;
