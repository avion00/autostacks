import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Package, TrendingUp, Brain, DollarSign } from "lucide-react";

const InventoryManagement = () => {
  return (
    <SolutionTemplate
      title="AI Inventory Management"
      subtitle="Manufacturing · Predictive AI"
      description="Smart inventory optimization using predictive AI. Reduce carrying costs, prevent stockouts, and optimize reorder points with machine learning."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: DollarSign,
          title: "Reduce Carrying Costs",
          description: "Optimize stock levels to minimize capital tied up in inventory by 30-40%"
        },
        {
          icon: TrendingUp,
          title: "Prevent Stockouts",
          description: "Predictive algorithms forecast demand to ensure critical parts are always available"
        },
        {
          icon: Brain,
          title: "Smart Reordering",
          description: "AI determines optimal reorder points based on lead times, seasonality, and trends"
        }
      ]}
      features={[
        "Demand forecasting with ML models",
        "Automated reorder point calculation",
        "Multi-location inventory optimization",
        "Supplier lead time prediction",
        "Seasonal trend analysis",
        "ABC analysis and classification",
        "Integration with ERP and procurement systems",
        "Real-time inventory visibility dashboard"
      ]}
      useCases={[
        {
          title: "Manufacturing Plants",
          description: "Optimize raw material inventory across multiple production facilities and warehouses"
        },
        {
          title: "Spare Parts Management",
          description: "Predict maintenance needs and optimize spare parts inventory to minimize downtime"
        }
      ]}
      stats={[
        { value: "35%", label: "Inventory Reduction" },
        { value: "95%", label: "Service Level" },
        { value: "50%", label: "Faster Turnover" },
        { value: "$2M+", label: "Annual Savings" }
      ]}
    />
  );
};

export default InventoryManagement;
