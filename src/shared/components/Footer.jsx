import { Link } from "react-router-dom";
import {
  GlobeAltIcon,
  BuildingOfficeIcon,
  NewspaperIcon,
  CurrencyEuroIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import CountrySwitcher from "./CountrySwitcher";
import { FaXTwitter } from "react-icons/fa6";
import GoogleTranslate from "./GoogleTranslate";
import useContactInfo from "../hooks/useContactInfo";
import { Button, Skeleton } from "antd";
import useSiteConfiguration from "../hooks/useSiteConfiguration";
import { FaWhatsapp } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { FiYoutube } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import useSocialNetwork from "../hooks/useSocialNetwork";

const Footer = () => {
  const { contactInfo, isLoading, refetch } = useContactInfo();
  const { config } = useSiteConfiguration();
  const { socialLinks } = useSocialNetwork();

  const sitemapLinks = [
    {
      title: "Buy & Rent",
      links: [
        { name: "Search Properties", href: "/buy" },
        { name: "Rental Listings", href: "/rent" },
        { name: "Mortgage Calculator", href: "/home-loans" },
        { name: "Find Agent", href: "/find-agent" },
      ],
    },
    {
      title: "Sell",
      links: [
        { name: "List Property", href: "/sell" },
        { name: "Property Valuation", href: "/sell#valuation" },
        { name: "Agent Directory", href: "/find-agent" },
        { name: "Market Analysis", href: "/market-analysis" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blog", href: "/blog" },
        { name: "Buying Guides", href: "/guides" },
        { name: "Selling Tips", href: "/tips" },
        { name: "Market Insights", href: "/insights" },
      ],
    },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Use", href: "/terms" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact Us", href: "/contact-us" },
    { name: "About Us", href: "/about-us" },
  ];

  return (
    <footer className="bg-[#2e261d] text-white border-t border-[#c99133]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Value Proposition Banner */}
        <div className="bg-[#1e498c] rounded-lg p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <CurrencyEuroIcon className="h-8 w-8 text-[#c99133]" />
            <div>
              <h3 className="text-lg font-bold">Premium Services</h3>
              <p className="text-white/90 text-sm">
                Competitive prices for premium features
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ChartBarIcon className="h-8 w-8 text-[#c99133]" />
            <div>
              <h3 className="text-lg font-bold">Market Leader</h3>
              <p className="text-white/90 text-sm">Growing across Europe</p>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-2">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BuildingOfficeIcon className="h-6 w-6 text-[#c99133]" />
              <span className="text-2xl font-bold tracking-tight">
                {config?.name}
              </span>
            </div>
            <p className="text-white/80 text-base">
              {config?.shortDescription || config?.longDescription}
            </p>
            {isLoading ? (
              <Skeleton active paragraph={{ rows: 3 }} className="mt-4" />
            ) : (
              <div className="space-y-1 text-white/70 text-sm">
                <p>{contactInfo?.address || "Address not available"}</p>
                <p>{contactInfo?.phone || "Phone not available"}</p>
                <p>
                  <a
                    href={`mailto:${contactInfo?.email}`}
                    className="hover:text-[#c99133] underline"
                  >
                    {contactInfo?.email || "Email not available"}
                  </a>
                </p>
              </div>
            )}
            <div className="mt-2">
              <Link
                to="/press"
                className="flex items-center text-white/80 hover:text-[#c99133] text-sm"
              >
                <NewspaperIcon className="h-5 w-5 mr-2" />
                Press
              </Link>
            </div>
          </div>

          {/* Sitemap Links */}
          {sitemapLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-3 text-[#c99133] tracking-wide">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-white/80 hover:text-[#c99133] text-base transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 justify-end ">
          <Button
            type="text"
            shape="circle"
            icon={<CiFacebook size={22} />}
            href={socialLinks?.facebookLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            icon={<FiYoutube size={18} />}
            href={socialLinks?.youtubeLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            icon={<FaInstagram size={18} />}
            href={socialLinks?.instagramLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            icon={<FaXTwitter size={18} />}
            href={socialLinks?.twitterLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            icon={<FaWhatsapp size={18} />}
            href={`https://wa.me/${socialLinks?.whatsappNumber}`}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-4"></div>

        {/* Language/Country & Legal Links */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <GlobeAltIcon className="h-5 w-5 text-[#c99133]" />
              <GoogleTranslate />
            </div>
            <CountrySwitcher />
          </div>
          <div className="flex flex-wrap gap-4 justify-center md:justify-end">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-white/70 hover:text-[#c99133] text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-white/60 text-xs tracking-wide">
          {config?.copyRights}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
