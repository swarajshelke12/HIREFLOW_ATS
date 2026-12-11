import { HiringStage, IntakeDatasetMode, PortalDataset } from "./types";

const STUDIO_STAGES: HiringStage[] = [
  {
    step: "01",
    title: "Direct Intake",
    sla: "< 02 MIN",
    summary: "Resume payload and contact fields are validated and routed straight to the studio review queue.",
  },
  {
    step: "02",
    title: "Signal Extraction",
    sla: "24 HRS",
    summary: "Document parsing structures technical depth, craft execution, and systems ownership without keyword gaming.",
  },
  {
    step: "03",
    title: "Studio Review",
    sla: "48 HRS",
    summary: "Hiring leads inspect real portfolio artifacts and engineering decisions directly against team needs.",
  },
  {
    step: "04",
    title: "Final Decision",
    sla: "SAME DAY",
    summary: "Shortlisted candidates receive direct calendar slots; every applicant receives a clear, timely response.",
  },
];

const DEMO_AVATAR_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="40" fill="#111111"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="26" font-weight="600">AM</text></svg>`,
  );

export const PORTAL_DATASETS: Record<IntakeDatasetMode, PortalDataset> = {
  demo: {
    mode: "demo",
    stages: STUDIO_STAGES,
    roles: [
      {
        id: "role-ai-automation",
        code: "01",
        title: "AI & Automation Specialist",
        department: "Automation",
        location: "Remote · Global",
        compensation: "$140k – $175k",
        status: "Open",
        applicantCount: 42,
        openSeats: 2,
        postedAt: "2026-12-04T10:00:00Z",
        lead: {
          name: "Ananya Menon",
          email: "ananya.menon@hireflow.example.com",
          title: "Head of Systems",
          avatarUrl: DEMO_AVATAR_SVG,
        },
      },
      {
        id: "role-design-eng",
        code: "02",
        title: "Staff Design Engineer",
        department: "Design",
        location: "Bengaluru / London",
        compensation: "$160k – $205k",
        status: "Urgent",
        applicantCount: 19,
        openSeats: 1,
        postedAt: "2026-12-08T14:30:00Z",
        lead: {
          name: "Lucas Lindqvist",
          email: "lucas@hireflow.example.com",
          title: "Design Principal",
        },
      },
      {
        id: "role-platform-infra",
        code: "03",
        title: "Platform Reliability Lead",
        department: "Engineering",
        location: "Singapore · Hybrid",
        compensation: "$155k – $190k",
        status: "Open",
        applicantCount: 108,
        openSeats: 3,
        postedAt: "2026-11-28T09:15:00Z",
        lead: {
          name: "Mei-Ling Chen",
          email: "meiling.chen@hireflow.example.com",
          title: "VP Engineering",
        },
      },
    ],
    draft: {
      name: "",
      countryCode: "+91",
      phone: "",
      email: "",
    },
  },
  worst: {
    mode: "worst",
    stages: STUDIO_STAGES,
    roles: [
      {
        id: "role-worst-1",
        code: "01",
        title: "Senior Principal AI & Autonomous Workflow Systems Architect, Core Platform Infrastructure",
        department: "Platform Infrastructure & Developer Experience",
        location: "San Francisco / Zürich / Distributed Across EMEA & APAC",
        compensation: "$240,000 – $310,000 + Equity",
        status: "Closing Soon",
        applicantCount: 1284,
        openSeats: 1,
        postedAt: "2026-12-10T23:45:00Z",
        lead: {
          name: "Aleksandra Wiśniewska-Kowalczyk",
          email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
          title: "Distinguished Principal Engineering Director, Global Talent Operations",
          avatarUrl: "https://example.invalid/404-broken-avatar.png",
        },
      },
      {
        id: "role-worst-2",
        code: "02",
        title: "Staff Product Designer",
        // Missing optional fields intentionally to test layout resilience
        department: undefined,
        location: undefined,
        compensation: undefined,
        status: "Urgent",
        applicantCount: 1,
        openSeats: 1,
        postedAt: "2026-01-01T00:00:00Z",
        lead: {
          name: "J",
          email: "a@b.co",
          title: undefined,
          avatarUrl: "",
        },
      },
      {
        id: "role-worst-3",
        code: "03",
        title: "Benachrichtigungseinstellungen & Internationalisierung Lead (DE/FR/VI/AR)",
        department: "Localization",
        location: "Remote",
        compensation: "$135k",
        status: "Open",
        applicantCount: 0,
        openSeats: 4,
        postedAt: "2026-11-12T16:20:00Z",
        lead: {
          name: "👩🏽‍💻 Priya Đặng Thị Ngọc Hân",
          email: "first.last+billing-notifications@sub.department.region.example.co.uk",
          title: "Christopher Alexander Montgomery III — Staff Reviewer",
        },
      },
      {
        id: "role-worst-4",
        code: "04",
        title: "نور الهدى عبد الرحمن — Arabic & RTL Design Systems Specialist",
        department: "Systems",
        location: "Dubai · UAE",
        compensation: "AED 420,000",
        status: "Open",
        applicantCount: 999999,
        openSeats: 2,
        postedAt: "2025-12-31T23:30:00-08:00",
        lead: {
          name: "نور الهدى عبد الرحمن",
          email: "ops@example.com",
          title: "RTL Architecture Lead",
        },
      },
    ],
    draft: {
      name: "Aleksandra Wiśniewska-Kowalczyk",
      countryCode: "+49",
      phone: "15123456789",
      email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      sampleResumeName: "Q3 Board Deck — FINAL (revised) v12 [approved by legal] curriculum-vitae-2026.pdf",
      sampleResumeSizeBytes: 4_820_000,
    },
  },
  empty: {
    mode: "empty",
    stages: STUDIO_STAGES,
    roles: [],
    draft: {
      name: "",
      countryCode: "+91",
      phone: "",
      email: "",
    },
  },
};

