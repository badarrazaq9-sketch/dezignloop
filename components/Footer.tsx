'use client';

import Link from 'next/link';
import { Linkedin, Facebook, Instagram } from 'lucide-react';
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 pt-32 pb-12 border-t border-slate-200 dark:border-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-8 group cursor-pointer">
              {/* Light mode logo */}
              <Image
                src="/assets/logob.png"
                alt="DezignLoop Logo"
                width={200}
                height={36}
                className="block dark:hidden"
                priority
              />
              {/* Dark mode logo */}
              <Image
                src="/assets/logow.png"
                alt="DezignLoop Logo"
                width={200}
                height={36}
                className="hidden dark:block"
                priority
              />
            </div>

            <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8 max-w-sm">
              High-end design agency helping brands scale with speed, style, and precision. We specialize in web design, branding, and growth systems that transform ideas into powerful digital products and measurable results.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="https://www.facebook.com/profile.php?id=61580891606731#"
                className="w-12 h-12 rounded-2xl text-black bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:text-primary dark:text-white hover:border-primary dark:hover:border-primary hover:-translate-y-1 transition-all shadow-sm"
              >
                <Facebook size={20} />
              </a>

              <a
                href="https://www.instagram.com/dezignloop_/"
                className="w-12 h-12 rounded-2xl text-black bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:text-primary dark:text-white hover:border-primary dark:hover:border-primary hover:-translate-y-1 transition-all shadow-sm"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/dezignloop"
                className="w-12 h-12 rounded-2xl text-black bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:text-primary dark:text-white hover:border-primary dark:hover:border-primary hover:-translate-y-1 transition-all shadow-sm"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-slate-400 dark:text-slate-500">
              Services
            </h4>
            <ul className="space-y-4 font-bold text-slate-600 dark:text-slate-300">
              <li>
                <Link
                  href="/services/web-design"
                  className="hover:text-primary transition-colors"
                >
                  Web Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/branding"
                  className="hover:text-primary transition-colors"
                >
                  Branding
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="hover:text-primary transition-colors"
                >
                  Mobile App
                </Link>
              </li>
              <li>
                <Link
                  href="/services/lead-generation"
                  className="hover:text-primary transition-colors"
                >
                  Lead Generation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/social-media-marketing-smm"
                  className="hover:text-primary transition-colors"
                >
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/search-engine-optimization-seo"
                  className="hover:text-primary transition-colors"
                >
                  SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/services/answer-engine-optimization-aeo-geo"
                  className="hover:text-primary transition-colors"
                >
                  AEO / GEO
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-chatbot-development"
                  className="hover:text-primary transition-colors"
                >
                  AI Chatbots
                </Link>
              </li>
              <li>
                <Link
                  href="/services/shopify-conversion-rate-optimization"
                  className="hover:text-primary transition-colors"
                >
                  Shopify CRO
                </Link>
              </li>
              <li>
                <Link
                  href="/services/landing-page-design"
                  className="hover:text-primary transition-colors"
                >
                  Landing Page Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-redesign"
                  className="hover:text-primary transition-colors"
                >
                  Website Redesign
                </Link>
              </li>
              <li>
                <Link
                  href="/services/logo-design"
                  className="hover:text-primary transition-colors"
                >
                  Logo Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-web-development"
                  className="hover:text-primary transition-colors"
                >
                  E-commerce Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-development"
                  className="hover:text-primary transition-colors"
                >
                  Custom Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/enterprise-software-development"
                  className="hover:text-primary transition-colors"
                >
                  Enterprise Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-crm-development"
                  className="hover:text-primary transition-colors"
                >
                  Custom CRM Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mascot-logo"
                  className="hover:text-primary transition-colors"
                >
                  Mascot Logo Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ThreeDlogo"
                  className="hover:text-primary transition-colors"
                >
                  3D Logo Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/video-editing"
                  className="hover:text-primary transition-colors"
                >
                  Video Editing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ebook-services"
                  className="hover:text-primary transition-colors"
                >
                  eBook Services
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-slate-400 dark:text-slate-500">
              Company
            </h4>
            <ul className="space-y-4 font-bold text-slate-600 dark:text-slate-300">
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-primary transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-primary transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/stories"
                  className="hover:text-primary transition-colors"
                >
                  Client Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-primary transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/questionnaire"
                  className="hover:text-primary transition-colors"
                >
                  Project Questionnaire
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-slate-400 dark:text-slate-500">
              Contact
            </h4>

            <ul className="space-y-4 font-bold text-slate-600 dark:text-slate-300">
              {/* USA Office */}
              <li>
                <span className="block text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider mb-1">
                  USA Office
                </span>
                Address: 4th St N #2239, Saint Petersburg, FL, United States, 33712
              </li>

              <li>
                <a
                  href="tel:+18432843078"
                  className="hover:text-primary transition-colors"
                >
                  Phone: +1 (843) 284 3078
                </a>
              </li>

              {/* UK Office */}
              <li>
                <span className="block text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider mb-1">
                  UK Office
                </span>
                Address: 167–169 Great Portland Street, 5th Floor, London, W1W 5PF, United Kingdom
              </li>

              <li>
                <a
                  href="tel:+447828704078"
                  className="hover:text-primary transition-colors"
                >
                  Phone: +44 7828 704078
                </a>{" "}
                (call or{" "}
                <a
                  href="https://wa.me/447828704078"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  WhatsApp
                </a>
                )
              </li>

              <li>
                <a
                  href="mailto:support@dezignloop.com"
                  className="hover:text-primary transition-colors"
                >
                  Email: support@dezignloop.com
                </a>
              </li>

              <li>
                <a
                  href="#booking-form"
                  className="hover:text-primary transition-colors"
                >
                  Book a Discovery Call
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-widest">
            © 2019-2026 DezignLoop. All rights reserved.
            <span className="block mt-2 normal-case tracking-normal font-medium">DezignLoop is a brand of CORETECH SOLUTIONS LTD (company number 17242506), the company behind this website. Payments may appear as CORETECH SOLUTIONS LTD on your statement.</span>
          </p>

          <div className="flex gap-8 text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            <Link
              href="/privacy-policy"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-of-services"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Terms And Condtions
            </Link>

            <Link
              href="/refund-policy"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Refund Policy
            </Link>

            <a
              href="https://www.google.com/maps/place/DezignLoop/@46.423669,-129.9427085,3z/data=!4m10!1m2!2m1!1sDezignLoop+St.+Petersburg+FL!3m6!1s0x49daa1addf075a13:0x4c4e4bd1b697b245!8m2!3d46.423669!4d-129.9427086!15sChxEZXppZ25Mb29wIFN0LiBQZXRlcnNidXJnIEZMkgEQc29mdHdhcmVfY29tcGFueeABAA!16s%2Fg%2F11ykvdj7pk"
              target="_blank"
              rel="noopener"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Find us on Google
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}