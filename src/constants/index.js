export const myProjects = [
  {
    id: 1,
    title: "JobJump – Full Stack Job Portal",
    description:
      "A modern job portal that streamlines job applications and postings with dual role support for candidates and recruiters.",
    subDescription: [
      "Engineered dual-role support (recruiter & candidate) with secure role-based authentication via Clerk, reducing unauthorized access to zero.",
      "Integrated Supabase for relational database management and cloud file storage, enabling seamless resume uploads and real-time application status tracking.",
      "Built validated, type-safe forms using React Hook Form + Zod, ensuring robust input validation and improving data integrity across all user interactions.",
      "Delivered a fully responsive UI using Shadcn UI and Tailwind CSS, achieving consistent cross-device usability across mobile, tablet, and desktop.",
    ],
    href: "https://jobjump.vercel.app",
    logo: "",
    image: "/assets/projects/jobjump.png",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "Supabase", path: "/assets/logos/supabase.svg" },
      { id: 4, name: "Clerk", path: "/assets/logos/clerk.svg" },
      { id: 5, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 2,
    title: "MediLink – Healthcare Appointment Platform",
    description:
      "A sleek, production-ready doctors appointment platform connecting patients and healthcare professionals — from booking to real-time video consultation.",
    subDescription: [
      "Developed a scalable healthcare platform on Next.js 15 with optimized server-side rendering, enabling fast page loads and improved SEO performance.",
      "Integrated the Vonage Video SDK to support real-time one-on-one video consultations between patients and doctors, enabling a fully remote care experience.",
      "Architected role-based dashboards for three distinct user types (patients, doctors, admins) with protected routes and granular access control.",
      "Implemented a credit-based subscription system, real-time slot availability, specialty-based doctor browsing, and an admin payout approval workflow.",
    ],
    href: "https://medi-link-live.vercel.app/",
    logo: "",
    image: "/assets/projects/medilink.png",
    tags: [
      { id: 1, name: "Next.js 15", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "Vonage SDK", path: "/assets/logos/vonage.svg" },
      { id: 3, name: "Clerk", path: "/assets/logos/clerk.svg" },
      { id: 4, name: "PostgreSQL", path: "/assets/logos/postgresql.svg" },
      { id: 5, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  /* The commented out code block you provided is defining two additional project objects for an
  E-commerce Platform and an Authentication & Authorization System. These objects contain details
  such as title, description, subDescription, href, logo, image, and tags for each project. */
  {
    id: 3,
    title: "E-commerce Platform",
    description:
      "Facilitates purchases from international websites like Amazon and eBay, allowing customers to shop from these sites and have products delivered domestically.",
    subDescription: [
      "Built a scalable application with ASP.NET Core MVC, integrating global platforms like Amazon for domestic delivery.",
      "Implemented secure authentication and database management using ASP.NET Core Identity and Entity Framework Core.",
      "Designed a responsive frontend with Tailwind CSS, enhancing user experience.",
      "Added payment systems, localization, and product filtering for functionality improvements.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/accessories.jpg",
    tags: [
      { id: 1, name: "C#", path: "/assets/logos/csharp.svg" },
      { id: 2, name: ".Net", path: "/assets/logos/dotnet.svg" },
      { id: 3, name: "Ef Core", path: "/assets/logos/efcore.png" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 4,
    title: "Authentication & Authorization System",
    description:
      "A secure authentication and authorization system using Auth0 for seamless user management.",
    subDescription: [
      "Integrated Auth0 for authentication, supporting OAuth, JWT, and multi-factor authentication.",
      "Implemented role-based access control (RBAC) for fine-grained user permissions.",
      "Developed a React-based frontend with Tailwind CSS for a sleek user experience.",
      "Connected to a secure SQLite database for user data storage.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/auth-system.jpg",
    tags: [
      { id: 1, name: "Auth0", path: "/assets/logos/auth0.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "SQLite", path: "/assets/logos/sqlite.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  // {
  //   id: 5,
  //   title: "Blazor Web App",
  //   description:
  //     "A modern, interactive web application built with Blazor WebAssembly and .NET Core.",
  //   subDescription: [
  //     "Developed a fully interactive Single Page Application (SPA) using Blazor WebAssembly.",
  //     "Implemented API interactions using .NET Core for a robust backend.",
  //     "Designed responsive UI components with Tailwind CSS for an enhanced UX.",
  //     "Integrated SQLite for efficient client-side database storage.",
  //   ],
  //   href: "",
  //   logo: "",
  //   image: "/assets/projects/blazor-app.jpg",
  //   tags: [
  //     { id: 1, name: "Blazor", path: "/assets/logos/blazor.svg" },
  //     { id: 2, name: ".NET Core", path: "/assets/logos/dotnetcore.svg" },
  //     { id: 3, name: "SQLite", path: "/assets/logos/sqlite.svg" },
  //     { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
  //   ],
  // },
];

export const mySocials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/917700057316",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/velson-gaurea10/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com/vel-gaurea",
    icon: "/assets/socials/github.svg",
  },
];

export const experiences = [
  {
    title: "Full Stack Developer",
    job: "Self-Initiated Projects",
    date: "2024–Present",
    contents: [
      "Built and deployed MediLink, a production-ready healthcare appointment platform with real-time video consultations, role-based dashboards, and a credit-based subscription system using Next.js 15, Vonage SDK, and Neon Postgres.",
      "Developed JobJump, a full-stack dual-role job portal supporting candidates and recruiters, with Supabase storage, Clerk auth, and validated form handling via React Hook Form + Zod.",
    ],
  },
  {
    title: "Web Development Intern",
    job: "Industry Certification – Practical Training",
    date: "Mar 2024–Apr 2024",
    contents: [
      "Got hands-on with web development — learned how to build user-friendly interfaces, worked with real codebases, and got a feel for how projects actually come together end to end.",
    ],
  },
  {
    title: "GenAI Study Jam",
    job: "Google Developer Groups – Xavier Institute of Engineering",
    date: "Oct 2024–Nov 2024",
    contents: [
      "Took part in a task-based GenAI program held at my college. Had to complete modules, earn points, and actually learn by doing — covered prompt engineering, AI tools, and how to use them in real dev workflows.",
    ],
  },
];

export const reviews = [
  {
    name: "Charlie Hudson",
    username: "@charlie_h",
    body: "Exceeded my expectations. Clean work, great eye for detail.",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Snedon Gomes",
    username: "@snedon_g",
    body: "Didn't expect this quality honestly. Fast, clean, and just works.",
    img: "https://robohash.org/snedon",
  },
  {
    name: "Shirley Methri",
    username: "@shirley_m",
    body: "Pretty rare to see work this polished this early. Genuinely impressed.",
    img: "https://robohash.org/shirley",
  },
  {
    name: "Nikhil Chiliveri",
    username: "@nikhil_c",
    body: "The attention to detail is something you rarely see. Really solid.",
    img: "https://robohash.org/nikhil",
  },
  {
    name: "Rahul Dunga",
    username: "@rahul_d",
    body: "Smooth all the way through. Feels natural to use and performs great.",
    img: "https://robohash.org/rahul",
  },
  {
    name: "Ishika Gadai",
    username: "@ishika_g",
    body: "Super clean and loads instantly. You can tell real thought went into this.",
    img: "https://robohash.org/ishika",
  },
  {
    name: "Piyush Pawar",
    username: "@piyush_p",
    body: "Smooth, responsive, and well built. Seriously impressive stuff.",
    img: "https://robohash.org/piyush",
  },
];
