// =====================================================================
// THE ONLY PLACE TO EDIT CONTENT.
// Replace every value written in CAPS (YOUR_...) with your own data.
//
// Images live in /public/images. Write image paths WITHOUT the repo base,
// e.g. "images/photo.jpg" — the base path is added automatically.
// To change a picture, drop the new file into /public/images (use a square
// photo and ~16:10 project screenshots) and update the path below.
// =====================================================================

export type Profile = {
  name: string;
  roles: string[];
  description: string;
  photo: string;
  photoAlt: string;
};

export type Project = {
  title: string;
  category: string;
  tools: string[];
  description: string;
  image: string;
  imageAlt: string;
  // "cover" (default) fills the frame and may crop the edges;
  // "contain" shows the whole image (good for tall diagrams).
  imageFit?: "cover" | "contain";
  // Which part stays visible when cropped, e.g. "left top" (default "center top").
  imagePosition?: string;
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
};

export type ContactKind = "email" | "linkedin" | "instagram" | "github";

export type Contact = {
  kind: ContactKind;
  label: string;
  value: string;
  href: string;
};

export const siteMeta = {
  title: "Hasya Dafhin — Data Portfolio",
  description: "Data Analytics, Data Science, and Data Engineering portfolio of Hasya Dafhin.",
};

// Short interface labels (buttons, headings, navigation).
export const ui = {
  nav: { projects: "Projects", contact: "Contact" },
  hero: { primaryCta: "View Projects", secondaryCta: "Contact Me" },
  projects: { heading: "Projects", featured: "Featured", demo: "Live Demo", github: "GitHub" },
  contact: {
    heading: "Let's connect",
    intro: "I'm open to opportunities in Data Analytics, Data Science, Data Engineering, and dashboard/BI development, and I'd love to connect.",
  },
};

export const profile: Profile = {
  name: "Hasya Dafhin Naufal",
  roles: ["Data Analytics", "Data Science", "Data Engineering"],
  description: "Data enthusiast focused on Data Analytics, Data Science, and Data Engineering, with hands-on experience in data processing, analysis, and visualization using Python, SQL (MySQL and PostgreSQL), Excel, and Power BI. Turning complex, messy data into clear and meaningful insights is what I do best, from cleaning and modeling to building visualizations that support better decisions. Recently awarded 2nd Place in the FIK FAIR 2026 Data Science Competition for developing a machine learning solution to a predictive modeling challenge, and always expanding my technical and analytical skills.",
  photo: "images/photo.jpg",
  photoAlt: "Portrait of Hasya Dafhin Naufal",
};

export const projects: Project[] = [
  {
    title: "Olist Dashboard",
    category: "Dashboard",
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Chart.js","Python","Supabase"],
    description: "Olist Commerce Analytics is a live e-commerce analytics dashboard built on roughly 99,000 real orders from Brazil's Olist marketplace (2016–2018). It shows which product categories generate the most revenue and grow the fastest, and lets visitors filter by date range and region to compare sales performance. It also tracks delivery performance by region and reveals how late deliveries affect customer review scores, with every order searchable and exportable.",
    image: "images/projects/olist.jpg",
    imageAlt: "Olist Commerce Analytics overview page with revenue, orders, late-delivery rate, and review score KPIs",
    imagePosition: "left top",
    demoUrl: "https://dashboard-ollist.vercel.app",
    featured: true,
  },
  {
    title: "FIK FAIR 2026",
    category: "Data Science",
    tools: ["Python", "Jupyter Notebook"],
    description: "Built an end-to-end machine learning solution to predict the Anonymous Competition Score (ACS), a relative cost-of-living index, from 24 anonymized features using the full CRISP-DM workflow, where a final ensemble of SVR (40%) and the pretrained TabICL (60%) cut RMSE by around 41% versus a mean baseline (7.62 vs 12.94). The notebook is fully reproducible and documents every step with its interpretation, earning 2nd Place in the FIK FAIR 2026 Data Science Competition.",
    image: "images/projects/fikfair.jpg",
    imageAlt: "FIK FAIR 2026 slide summarizing the SVR and TabICL ensemble model and its business insights",
    githubUrl: "https://github.com/hasyadafhin/Fik-Fair-Competition",
  },
  {
    title: "Layoffs Analysis",
    category: "Data Analyst",
    tools: ["MySQL", "Power BI"],
    description: "An end-to-end data analytics project exploring global layoffs from 2020 to 2023, transforming raw data on companies, industries, countries, and funding into clear insights through data exploration and dashboard visualization. Key findings show layoffs peaking in 2022, the technology and startup sectors hit hardest, the United States recording the most layoffs, and that heavy funding did not always shield companies from workforce cuts.",
    image: "images/projects/layoffs.jpg",
    imageAlt: "Illustration of global layoffs trends with falling charts over a world map",
    githubUrl: "https://github.com/hasyadafhin/Project-End-to-End-Data-analyst-Global-Layoffs-2020-2023-Data-",
  },
  {
    title: "Retail Sales ETL & Business Insights",
    category: "Data Engineering", 
    tools: ["Python", "PostgreSQL", "SQL"],
    description: "An end-to-end data engineering and analytics project that extracts three raw retail CSVs (421,570 sales records across 45 stores), transforms them into a star-schema-inspired model, and loads them into PostgreSQL using Python, Pandas, and SQLAlchemy. SQL joins build a dedicated analytical table to explore sales concentration, store and department performance, holiday demand, and economic context, with a three-page Power BI dashboard surfacing the key findings. The project also includes a careful data-validation step that reconciles the analytical table against the source at the correct grain, reflecting a focus on trustworthy data preparation over headline numbers alone.",
    image: "images/projects/retail-etl.png",
    imageAlt: "ETL pipeline diagram: three CSVs extracted with Pandas, transformed into fact and dimension tables, loaded into PostgreSQL, joined into the retail_eda table",
    imageFit: "contain",
    githubUrl: "https://github.com/hasyadafhin/Retail-ETL-Project",
  },
];

export const contacts: Contact[] = [
  { kind: "email", label: "Email", value: "hasyadafhin@gmail.com", href: "mailto:hasyadafhin@gmail.com" },
  { kind: "linkedin", label: "LinkedIn", value: "Hasya Dafhin Naufal", href: "https://www.linkedin.com/in/hasya-dafhin-naufal-achmad-597b57252" },
  { kind: "instagram", label: "Instagram", value: "hasyadafhin", href: "https://www.instagram.com/hasyadafhin" },
  { kind: "github", label: "GitHub", value: "hasyadafhin", href: "https://github.com/hasyadafhin" },
];
