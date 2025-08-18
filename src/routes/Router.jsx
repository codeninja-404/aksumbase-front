import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import AdminManagement from "../features/admin/admin-management/AdminManagement";
import BlogManagement from "../features/admin/blog/BlogManagement";
import BuyGuidesManagement from "../features/admin/BuyingGuideManage/BuyingGuideManage";
import CMSmenu from "../features/admin/CMSmenu/CMSmenu";
import UserContactData from "../features/admin/contact_user_management/UserContactData";
import Country from "../features/admin/country/Country";
import EstimateManagement from "../features/admin/estimateManagement/EstimateManagement";
import MarketAnalysisManage from "../features/admin/market-analysis/MarketAnalysisManage";
import MarketInsightsManagement from "../features/admin/MarketInsightsManagement/MarketInsightsManagement";
import NodeComponent from "../features/admin/NodeComponent/NodeComponent";
import NotificationsProperty from "../features/admin/notification/NotificationsProperty";
import PressManagement from "../features/admin/press/PressManagement";
import PrivacyPolicyPage from "../features/admin/privacy-policy/PrivacyPolicyPage";
import RolePackageTransaction from "../features/admin/role-package-transaction/RolePackageTransaction";
import SellTipsManagement from "../features/admin/SellTipsManagement/SellTipsManagement";
import SubscriptionPackages from "../features/admin/subscription_packages/SubscriptionPackages";
import TermsOfUse from "../features/admin/terms-of-use/TermsOfUse";
import ReviewManagement from "../features/admin/user-review-management/ReviewManagement";
import UserSessions from "../features/admin/usersSessions/UsersSessions";
import ForgetPassword from "../features/auth/ForgetPassword";
import TwoFactorForm from "../features/auth/pages/TwoFactorModal";
import UserEmailVerify from "../features/auth/pages/UserEmailVerify";
import ResetPassword from "../features/auth/ResetPassword";
import AboutUs from "../pages/about-us/AboutUs";
import Advertise from "../pages/advertise/Advertise";
import PackageDetails from "../pages/advertise/PackageDetails";
import AgentDetails from "../pages/AgentFinder/AgentDetails";
import Blog from "../pages/Blogpage/Blog";
import BlogDetails from "../pages/Blogpage/BlogDetails";
import BookmarkPage from "../pages/BookmarksPage/BookmarkPage";
import Contact from "../pages/Contact/Contact";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import FAQpage from "../pages/FaqPage/FAQpage";
import Guides from "../pages/Guides";
import Insights from "../pages/Insights";
import MarketAnalysis from "../pages/MarketAnalysis";
import Press from "../pages/Press";
import PrivacyPolicys from "../pages/PrivacyPolicys";
import HomeImprovement from "../pages/Sell/HomeImprovement";
import MarketTrends from "../pages/Sell/MarketTrends";
import SellerGuide from "../pages/Sell/SellerGuide";
import TermsOfUsePage from "../pages/TermsOfUsePage";
import Tips from "../pages/Tips";
import RolePaymentCancelled from "../payment/RolePaymentCancelled";
import RolePaymentSuccess from "../payment/RolePaymentSuccess";
import RoleRenewPaymentCancelled from "../payment/RoleRenewPaymentCancelled";
import RoleRenewPaymentSucces from "../payment/RoleRenewPaymentSucces";
import ErrorBoundary from "../shared/components/ErrorBoundary";
import ProtectedRoute from "./ProtectedRoute";

// Lazy load components
const MainLayout = lazy(() => import("../layouts/MainLayout"));
const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const Home = lazy(() => import("../pages/Home/Home"));
const Buy = lazy(() => import("../pages/Buy/Buy"));
const Rent = lazy(() => import("../pages/Rent/Rent"));
const Sell = lazy(() => import("../pages/Sell/Sell"));
const HomeLoans = lazy(() => import("../pages/HomeLoans/HomeLoans"));
const AgentFinder = lazy(() => import("../pages/AgentFinder/AgentFinder"));
const Login = lazy(() => import("../features/auth/pages/Login"));
const Register = lazy(() => import("../features/auth/pages/Register"));
const NewPropertyListing = lazy(() =>
  import("../pages/NewPropertyListing/NewPropertyListing")
);
const SinglePage = lazy(() => import("../pages/SinglePage/SinglePageDetails"));

// Admin components
const Dashboard = lazy(() => import("../features/admin/dashboard/Dashboard"));
const Moderation = lazy(() =>
  import("../features/admin/moderation/Moderation")
);
const Listings = lazy(() => import("../features/admin/listings/Listings"));
const Advertising = lazy(() =>
  import("../features/admin/advertising/Advertising")
);
const Newsletter = lazy(() =>
  import("../features/admin/newsletter/Newsletter")
);
const Analytics = lazy(() => import("../features/admin/analytics/Analytics"));
const Security = lazy(() => import("../features/admin/security/Security"));
const Tools = lazy(() => import("../features/admin/tools/Tools"));
const Settings = lazy(() => import("../features/admin/settings/Settings"));
const UserManagement = lazy(() =>
  import("../features/admin/users/UserManagement")
);

const Profile = lazy(() => import("../features/profile/pages/Profile"));
const UserSettings = lazy(() => import("../features/settings/pages/Settings"));

const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<LoadingSpinner />}>
    <ErrorBoundary>{children}</ErrorBoundary>
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <SuspenseWrapper>
        <MainLayout />
      </SuspenseWrapper>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <Home />
          </SuspenseWrapper>
        ),
      },

      {
        path: "buy",
        element: (
          <SuspenseWrapper>
            <Buy />
          </SuspenseWrapper>
        ),
      },
      {
        path: "property/:slug",
        element: (
          <SuspenseWrapper>
            <SinglePage />
          </SuspenseWrapper>
        ),
      },
      {
        path: "rent",
        element: (
          <SuspenseWrapper>
            <Rent />
          </SuspenseWrapper>
        ),
      },
      {
        path: "sell",
        element: (
          <SuspenseWrapper>
            <Sell />
          </SuspenseWrapper>
        ),
      },
      {
        path: "seller-guide",
        element: (
          <SuspenseWrapper>
            <SellerGuide />
          </SuspenseWrapper>
        ),
      },
      {
        path: "market-trends",
        element: (
          <SuspenseWrapper>
            <MarketTrends />
          </SuspenseWrapper>
        ),
      },
      {
        path: "home-improvement",
        element: (
          <SuspenseWrapper>
            <HomeImprovement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "home-loans",
        element: (
          <SuspenseWrapper>
            <HomeLoans />
          </SuspenseWrapper>
        ),
      },
      {
        path: "find-agent",
        element: (
          <SuspenseWrapper>
            <AgentFinder />
          </SuspenseWrapper>
        ),
      },
      {
        path: "find-agent/:id",
        element: (
          <SuspenseWrapper>
            <AgentDetails />
          </SuspenseWrapper>
        ),
      },
      {
        path: "advertise",
        element: (
          <SuspenseWrapper>
            <Advertise />
          </SuspenseWrapper>
        ),
      },
      {
        path: "package-details/:slug",
        element: (
          <SuspenseWrapper>
            <PackageDetails />
          </SuspenseWrapper>
        ),
      },
      {
        path: "bookmarks",
        element: (
          <SuspenseWrapper>
            <BookmarkPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: "profile",
        element: (
          <SuspenseWrapper>
            <Profile />
          </SuspenseWrapper>
        ),
      },

      {
        path: "settings",
        element: (
          <SuspenseWrapper>
            <UserSettings />
          </SuspenseWrapper>
        ),
      },
      {
        path: "list-property",
        element: (
          <SuspenseWrapper>
            <NewPropertyListing />
          </SuspenseWrapper>
        ),
      },
      {
        path: "terms",
        element: (
          <SuspenseWrapper>
            <TermsOfUsePage />
          </SuspenseWrapper>
        ),
      },
      {
        path: "privacy",
        element: (
          <SuspenseWrapper>
            <PrivacyPolicys />
          </SuspenseWrapper>
        ),
      },
      {
        path: "press",
        element: (
          <SuspenseWrapper>
            <Press />
          </SuspenseWrapper>
        ),
      },
      {
        path: "blog",
        element: (
          <SuspenseWrapper>
            <Blog />
          </SuspenseWrapper>
        ),
      },
      {
        path: "blog/:slug",
        element: (
          <SuspenseWrapper>
            <BlogDetails />
          </SuspenseWrapper>
        ),
      },
      {
        path: "guides",
        element: (
          <SuspenseWrapper>
            <Guides />
          </SuspenseWrapper>
        ),
      },
      {
        path: "tips",
        element: (
          <SuspenseWrapper>
            <Tips />
          </SuspenseWrapper>
        ),
      },
      {
        path: "insights",
        element: (
          <SuspenseWrapper>
            <Insights />
          </SuspenseWrapper>
        ),
      },
      {
        path: "market-analysis",
        element: (
          <SuspenseWrapper>
            <MarketAnalysis />
          </SuspenseWrapper>
        ),
      },
      {
        path: "/contact-us",
        element: (
          <SuspenseWrapper>
            <Contact />
          </SuspenseWrapper>
        ),
      },
      {
        path: "/about-us",
        element: (
          <SuspenseWrapper>
            <AboutUs />
          </SuspenseWrapper>
        ),
      },
      {
        path: "/faq",
        element: (
          <SuspenseWrapper>
            <FAQpage />
          </SuspenseWrapper>
        ),
      },
    ],
  },

  {
    path: "/login",
    element: (
      <SuspenseWrapper>
        <Login />
      </SuspenseWrapper>
    ),
  },

  {
    path: "/auth/google/callback",
    element: (
      <SuspenseWrapper>
        <Login />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/2fa-verify",
    element: (
      <SuspenseWrapper>
        <TwoFactorForm />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <SuspenseWrapper>
        <ForgetPassword />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/reset-password",
    element: (
      <SuspenseWrapper>
        <ResetPassword />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/register",
    element: (
      <SuspenseWrapper>
        <Register />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/verify-email",
    element: (
      <SuspenseWrapper>
        <UserEmailVerify />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/payment-success",
    element: (
      <SuspenseWrapper>
        <RolePaymentSuccess />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/renew-role-payment-success",
    element: (
      <SuspenseWrapper>
        <RoleRenewPaymentSucces />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/payment-cancelled",
    element: (
      <SuspenseWrapper>
        <RolePaymentCancelled />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/renew-role-payment-cancelled",
    element: (
      <SuspenseWrapper>
        <RoleRenewPaymentCancelled />
      </SuspenseWrapper>
    ),
  },

  {
    path: "/admin",
    element: (
      <SuspenseWrapper>
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      </SuspenseWrapper>
    ),
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <Dashboard />
          </SuspenseWrapper>
        ),
      },
      {
        path: "country",
        element: (
          <SuspenseWrapper>
            <Country />
          </SuspenseWrapper>
        ),
      },
      {
        path: "moderation",
        element: (
          <SuspenseWrapper>
            <Moderation />
          </SuspenseWrapper>
        ),
      },
      {
        path: "notifications-property",
        element: (
          <SuspenseWrapper>
            <NotificationsProperty />
          </SuspenseWrapper>
        ),
      },
      {
        path: "listings",
        element: (
          <SuspenseWrapper>
            <Listings />
          </SuspenseWrapper>
        ),
      },
      {
        path: "role-package-transaction",
        element: (
          <SuspenseWrapper>
            <RolePackageTransaction />
          </SuspenseWrapper>
        ),
      },
      {
        path: "users-contact-data",
        element: (
          <SuspenseWrapper>
            <UserContactData />,
          </SuspenseWrapper>
        ),
      },
      {
        path: "estimate-management",
        element: (
          <SuspenseWrapper>
            <EstimateManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "advertising",
        element: (
          <SuspenseWrapper>
            <Advertising />
          </SuspenseWrapper>
        ),
      },
      {
        path: "newsletter",
        element: (
          <SuspenseWrapper>
            <Newsletter />
          </SuspenseWrapper>
        ),
      },
      {
        path: "analytics",
        element: (
          <SuspenseWrapper>
            <Analytics />
          </SuspenseWrapper>
        ),
      },
      {
        path: "security",
        element: (
          <SuspenseWrapper>
            <Security />
          </SuspenseWrapper>
        ),
      },
      {
        path: "admin-management",
        element: (
          <SuspenseWrapper>
            <AdminManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "user-reviews",
        element: (
          <SuspenseWrapper>
            <ReviewManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "tools",
        element: (
          <SuspenseWrapper>
            <Tools />
          </SuspenseWrapper>
        ),
      },
      {
        path: "settings",
        element: (
          <SuspenseWrapper>
            <Settings />
          </SuspenseWrapper>
        ),
      },
      {
        path: "users",
        element: (
          <SuspenseWrapper>
            <UserManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "press",
        element: (
          <SuspenseWrapper>
            <PressManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "terms-of-use",
        element: (
          <SuspenseWrapper>
            <TermsOfUse />
          </SuspenseWrapper>
        ),
      },
      {
        path: "privacy-policy",
        element: (
          <SuspenseWrapper>
            <PrivacyPolicyPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: "marketanalysis",
        element: (
          <SuspenseWrapper>
            <MarketAnalysisManage />
          </SuspenseWrapper>
        ),
      },
      {
        path: "selltipsmanagement",
        element: (
          <SuspenseWrapper>
            <SellTipsManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "buyingguidemanagement",
        element: (
          <SuspenseWrapper>
            <BuyGuidesManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "marketinsightsmanagement",
        element: (
          <SuspenseWrapper>
            <MarketInsightsManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "blogmanagement",

        element: (
          <SuspenseWrapper>
            <BlogManagement />
          </SuspenseWrapper>
        ),
      },
      {
        path: "subscription_packages",

        element: (
          <SuspenseWrapper>
            <SubscriptionPackages />
          </SuspenseWrapper>
        ),
      },
      {
        path: "cmsmenu",

        element: (
          <SuspenseWrapper>
            <CMSmenu />
          </SuspenseWrapper>
        ),
      },
      {
        path: "configuration",

        element: (
          <SuspenseWrapper>
            <NodeComponent />
          </SuspenseWrapper>
        ),
      },
      {
        path: "users-sessions",

        element: (
          <SuspenseWrapper>
            <UserSessions />
          </SuspenseWrapper>
        ),
      },
    ],
  },
]);
