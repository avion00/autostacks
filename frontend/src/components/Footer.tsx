import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { MapPinned, PhoneCall, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full py-16 px-6 md:px-12 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Company Info */}
          <div className="md:col-span-2 space-y-6">
            <Logo />
            <p className="text-muted-foreground max-w-xs">
              Transform your business with cutting-edge AI solutions and premium digital services.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <MapPinned size={16} className="inline-block mr-1.5" />
                Biratnagar, Nepal
              </p>
              <p>
                <PhoneCall size={16} className="inline-block mr-1.5" />
                +977 9824360882 | +977 9819362457
              </p>
              <p>
                <Mail size={16} className="inline-block mr-1.5" />
                support@autostacks.com
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M23 3.01s-2.018 1.192-3.14 1.53a4.48 4.48 0 00-7.86 3v1a10.66 10.66 0 01-9-4.53s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5 0-.278-.028-.556-.08-.83C21.94 5.674 23 3.01 23 3.01z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 9h4v12H2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="4"
                    cy="4"
                    r="2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2c.313-1.732.467-3.482.46-5.33a29.005 29.005 0 00-.46-5.33z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Industries */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Industries</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/industries/healthcare"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Healthcare
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/manufacturing"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/insurance"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Insurance
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/real-estate"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Real Estate
                </Link>
              </li>
            </ul>
          </div>

          {/* Build AI */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Build AI</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/build/ai-consulting"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  AI Consulting
                </Link>
              </li>
              <li>
                <Link
                  to="/build/agentic-ai"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Agentic AI
                </Link>
              </li>
              <li>
                <Link
                  to="/build/generative-ai"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Generative AI
                </Link>
              </li>
              <li>
                <Link
                  to="/build/chatbots"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  AI Chatbots
                </Link>
              </li>
              <li>
                <Link
                  to="/build/machine-learning"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Machine Learning
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services/ui-ux"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/app-development"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  App Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-development"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/branding"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Branding
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/company"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="text-center md:text-left">
              © 2025 <span className="font-medium text-foreground">AutoStacks</span>. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="hover:text-foreground transition-colors">
                Cookie Policy
              </Link>
              <Link to="/sitemap" className="hover:text-foreground transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
