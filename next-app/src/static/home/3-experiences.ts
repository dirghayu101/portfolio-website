type IndividualExperience = {
  title: string;
  job: string;
  date: string;
  contents: string[];
};

export type Experience = {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionDescription: string;
  experienceBody: IndividualExperience[];
}

export const EXPERIENCES: Experience = {
  sectionEyebrow: "Real-world Engagements",
  sectionTitle: "My Experiences",
  sectionDescription: "My journey so far in the tech field.",
  experienceBody: [
    {
      title: "Software Developer",
      job: "Merit Group of Companies",
      date: "January 2026 - Present",
      contents: [
        "Independently architected, developed, and deployed Mashric, a revenue-generating restaurant ordering and operations platform: a production React Native iOS/Android app, Next.js operations dashboard, Capacitor-based iPad terminal, and Supabase/PostgreSQL backend.",
        "Designed and implemented AI-assisted software development factories using custom agent skills, MCP integrations, automated testing, execution guardrails, and sandboxed environments, increasing feature release velocity by over 200%.",
        "Built a reusable evaluation framework to rapidly prototype, benchmark, and assess emerging agentic development tools and workflows.",
        "Engineered dependency management and CI/CD automation with Dependabot and GitHub Actions across mobile, dashboard, backend, and terminal applications, automating database migrations, environment validation, code quality checks, and deployments.",
        "Implemented secure development practices including server-side input validation, granular access controls, AI-assisted OWASP security audits, and restrictions on dynamic code execution.",
        "Designed a multi-store menu architecture with shared product catalogs, store-specific pricing and availability, configurable product options, and dynamic cart reconciliation.",
        "Developed integrated inventory management, employee scheduling, and operational checklist systems to streamline day-to-day operations and staff coordination.",
        "Collaborated directly with business stakeholders to turn operational challenges into technical specifications, and mentored and onboarded software development interns.",
      ],
    },
    {
      title: "Graduate Certificates",
      job: "Seneca Polytechnic: Cloud Architecture & Administration; Database Application Developer",
      date: "2024 - 2025",
      contents: [
        "Graduated with a 4.0/4.0 GPA and earned a place on the President's Honour List for all four terms.",
        "Completed advanced coursework in cloud computing, covering architecture, administration, and database systems.",
        "Achieved the AWS Certified Developer - Associate certification, proving ability to design, develop, and maintain applications on AWS.",
        "Applied tools such as Docker, Kubernetes, Hadoop, Spark, SQL, and NoSQL databases to hands-on labs and projects.",
        "Explored cloud security, scalability, and cost optimization, producing solutions that balanced performance and efficiency.",
      ],
    },
    {
      title: "University Degree",
      job: "Bengaluru City University: Bachelor of Computer Applications",
      date: "2020 - 2023",
      contents: [
        "Graduated with a GPA of 8.0/10.",
        "Studied and applied programming languages including C, C++, Java, and Python to solve coursework and project challenges.",
        "Built a strong foundation in algorithms, data structures, computer networks, and operating systems through academic projects and research.",
        "Developed web apps, managed databases, and applied software engineering practices in course projects.",
        "Worked on team assignments, improving collaboration, problem-solving, and communication skills.",
      ],
    },
  ],
}