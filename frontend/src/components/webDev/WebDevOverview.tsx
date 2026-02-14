import React from "react";
import { Code2, Globe, Zap, Shield } from "lucide-react";

const WebDevOverview = () => (
  <section className="py-20 px-6 md:px-12 bg-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Comprehensive Web Development Services
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          We deliver end-to-end web solutions that are fast, secure, and built to scale
          with your business needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Code2 className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Custom Development</h3>
          <p className="text-muted-foreground">
            Tailored web solutions built with modern frameworks like React, Next.js, and Node.js
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Globe className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Responsive Design</h3>
          <p className="text-muted-foreground">
            Mobile-first approach ensuring perfect experiences across all devices and screen sizes
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Zap className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Performance Optimization</h3>
          <p className="text-muted-foreground">
            Lightning-fast load times and optimized performance for better user engagement
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Shield className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Security First</h3>
          <p className="text-muted-foreground">
            Enterprise-grade security measures to protect your data and users
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default WebDevOverview;
