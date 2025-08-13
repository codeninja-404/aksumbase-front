import React from "react";
import AdminLayout from "../layouts/AdminLayout";

// Import admin components
import Advertising from "../features/admin/advertising/Advertising";
import Analytics from "../features/admin/analytics/Analytics";
import Country from "../features/admin/country/Country";
import Dashboard from "../features/admin/dashboard/Dashboard";
import Listings from "../features/admin/listings/Listings";
import Moderation from "../features/admin/moderation/Moderation";
import Newsletter from "../features/admin/newsletter/Newsletter";
import Security from "../features/admin/security/Security";
import Settings from "../features/admin/settings/Settings";
import Tools from "../features/admin/tools/Tools";
import ProtectedRoute from "./ProtectedRoute";

// Lazy load admin components
const ListingsAudit = React.lazy(() =>
  import("../features/admin/moderation/ListingsAudit")
);
const FlaggedContent = React.lazy(() =>
  import("../features/admin/moderation/FlaggedContent")
);
const ReviewManagement = React.lazy(() =>
  import("../features/admin/moderation/ReviewManagement")
);
const AuditLogs = React.lazy(() =>
  import("../features/admin/moderation/AuditLogs")
);

const UserAccounts = React.lazy(() =>
  import("../features/admin/users/UserAccounts")
);
const AgentDirectory = React.lazy(() =>
  import("../features/admin/users/AgentDirectory")
);
const FSBOListings = React.lazy(() =>
  import("../features/admin/users/FSBOListings")
);

const Campaigns = React.lazy(() =>
  import("../features/admin/advertising/Campaigns")
);
const BannerManager = React.lazy(() =>
  import("../features/admin/advertising/BannerManager")
);
const SponsoredListings = React.lazy(() =>
  import("../features/admin/advertising/SponsoredListings")
);
const Promotions = React.lazy(() =>
  import("../features/admin/advertising/Promotions")
);

const NewsletterBuilder = React.lazy(() =>
  import("../features/admin/newsletter/NewsletterBuilder")
);
const UserSegments = React.lazy(() =>
  import("../features/admin/newsletter/UserSegments")
);
const CampaignAnalytics = React.lazy(() =>
  import("../features/admin/newsletter/CampaignAnalytics")
);
const SystemNotifications = React.lazy(() =>
  import("../features/admin/newsletter/SystemNotifications")
);

const RealTimeStats = React.lazy(() =>
  import("../features/admin/analytics/RealTimeStats")
);
const Reports = React.lazy(() => import("../features/admin/analytics/Reports"));
const DataExport = React.lazy(() =>
  import("../features/admin/analytics/DataExport")
);
const UsageHeatmaps = React.lazy(() =>
  import("../features/admin/analytics/UsageHeatmaps")
);

const UserRoles = React.lazy(() =>
  import("../features/admin/settings/UserRoles")
);
const ComplianceLogs = React.lazy(() =>
  import("../features/admin/settings/ComplianceLogs")
);
const SystemConfig = React.lazy(() =>
  import("../features/admin/settings/SystemConfig")
);

const MessageCenter = React.lazy(() =>
  import("../features/admin/tools/MessageCenter")
);
const ThemeEditor = React.lazy(() =>
  import("../features/admin/tools/ThemeEditor")
);
const CMS = React.lazy(() => import("../features/admin/tools/CMS"));
const SupportTickets = React.lazy(() =>
  import("../features/admin/tools/SupportTickets")
);

// Admin Routes Configuration
export const adminRoutes = {
  path: "/admin",
  element: (
    <ProtectedRoute>
      <AdminLayout />
    </ProtectedRoute>
  ),
  children: [
    {
      index: true,
      element: <Dashboard />,
    },
    {
      path: "country",
      element: <Country />,
    },
    {
      path: "moderation",
      element: <Moderation />,
    },
    {
      path: "notifications-property",
      element: <Country />,
    },
    {
      path: "listings",
      element: <Listings />,
    },
    {
      path: "newsletter",
      element: <Newsletter />,
    },
    {
      path: "advertising",
      element: <Advertising />,
    },
    {
      path: "analytics",
      element: <Analytics />,
    },
    {
      path: "security",
      element: <Security />,
    },
    {
      path: "settings",
      element: <Settings />,
    },
    {
      path: "tools",
      element: <Tools />,
    },
    {
      path: "moderation",
      children: [
        { path: "listings", element: <ListingsAudit /> },
        { path: "flagged", element: <FlaggedContent /> },
        { path: "reviews", element: <ReviewManagement /> },
        { path: "logs", element: <AuditLogs /> },
      ],
    },
    {
      path: "users",
      children: [
        { path: "accounts", element: <UserAccounts /> },
        { path: "agents", element: <AgentDirectory /> },
        { path: "fsbo", element: <FSBOListings /> },
      ],
    },
    {
      path: "advertising",
      children: [
        { path: "campaigns", element: <Campaigns /> },
        { path: "banners", element: <BannerManager /> },
        { path: "sponsored", element: <SponsoredListings /> },
        { path: "promotions", element: <Promotions /> },
      ],
    },
    {
      path: "newsletter",
      children: [
        { path: "builder", element: <NewsletterBuilder /> },
        { path: "segments", element: <UserSegments /> },
        { path: "analytics", element: <CampaignAnalytics /> },
        { path: "notifications", element: <SystemNotifications /> },
      ],
    },
    {
      path: "analytics",
      children: [
        { path: "realtime", element: <RealTimeStats /> },
        { path: "reports", element: <Reports /> },
        { path: "export", element: <DataExport /> },
        { path: "heatmaps", element: <UsageHeatmaps /> },
      ],
    },
    {
      path: "security",
      children: [
        { path: "roles", element: <UserRoles /> },
        { path: "compliance", element: <ComplianceLogs /> },
        { path: "config", element: <SystemConfig /> },
      ],
    },
    {
      path: "settings",
      children: [
        { path: "roles", element: <UserRoles /> },
        { path: "compliance", element: <ComplianceLogs /> },
        { path: "config", element: <SystemConfig /> },
      ],
    },
    {
      path: "tools",
      children: [
        { path: "messages", element: <MessageCenter /> },
        { path: "theme", element: <ThemeEditor /> },
        { path: "cms", element: <CMS /> },
        { path: "support", element: <SupportTickets /> },
      ],
    },
  ],
};
