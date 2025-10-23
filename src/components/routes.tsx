// src/routes.ts
export const profileRoutes = [
  { name: "Overview", path: "/profile/overview", component: () => import("../components/sidemnu/sidebaritems/Overview") },
  { name: "Personal", path: "/profile/personal", component: () => import("../components/sidemnu/sidebaritems/Personal") },
  // { name: "Professional", path: "/profile/professional", component: () => import("../components/sidemnu/sidebaritems/Professional") },
  // { name: "Qualification", path: "/profile/qualification", component: () => import("../components/sidemnu/sidebaritems/Qualification") },
  // { name: "Skill Set", path: "/profile/skillset", component: () => import("../components/sidemnu/sidebaritems/SkillSet") },
  // { name: "Communication", path: "/profile/communication", component: () => import("../components/sidemnu/sidebaritems/Communication") },
  // { name: "Documents", path: "/profile/documents", component: () => import("../components/sidemnu/sidebaritems/Documents") },
  // { name: "Reference", path: "/profile/reference", component: () => import("../components/sidemnu/sidebaritems/Reference") },
  // { name: "Language Skill", path: "/profile/languageskill", component: () => import("../components/sidemnu/sidebaritems/LanguageSkill") },
  // { name: "Letters", path: "/profile/letters", component: () => import("../components/sidemnu/sidebaritems/Letters") },
  // { name: "Bank Details", path: "/profile/bankdetails", component: () => import("../components/sidemnu/sidebaritems/BankDetails") },
  // { name: "Asset Details", path: "/profile/assetdetails", component: () => import("../components/sidemnu/sidebaritems/AssetDetails") },
  // { name: "Audit Information", path: "/profile/auditinformation", component: () => import("../components/sidemnu/sidebaritems/AuditInformation") },
  // { name: "Certifications", path: "/profile/certifications", component: () => import("../components/sidemnu/sidebaritems/Certifications") },
  // { name: "Dependent", path: "/profile/dependent", component: () => import("../components/sidemnu/sidebaritems/Dependent") },
];

// Fallback component for routes not yet implemented
export const NotFound = () => <div className="p-4">Page Not Found</div>;