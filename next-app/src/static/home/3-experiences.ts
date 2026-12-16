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
        "Took Mashric from idea to a live, revenue-generating restaurant platform on my own: a React Native app on the App Store and Google Play, a Next.js dashboard for operations, an iPad terminal built with Capacitor, and a Supabase/PostgreSQL backend.",
        "Set up an AI-assisted way of building software, with custom agent skills, MCP integrations, automated tests, execution guardrails, and sandboxed environments. Features now ship more than 200% faster without a drop in code quality.",
        "Created a reusable evaluation framework so new agentic development tools and workflows can be prototyped, benchmarked, and compared quickly.",
        "Wired up Dependabot and GitHub Actions so newly disclosed vulnerabilities are caught and patched fast, with pipelines for the mobile, dashboard, backend, and terminal apps that handle database migrations, environment validation, code quality checks, and deployments.",
        "Kept security part of everyday development: server-side input validation, fine-grained access controls, AI-assisted OWASP audits, and limits on dynamic code execution.",
        "Modelled a multi-store menu where stores share one product catalog but set their own prices, availability, and product options, with carts that reconcile themselves when the menu changes.",
        "Built the tools staff rely on every day: inventory management, employee scheduling, and operational checklists.",
        "Worked directly with business stakeholders to turn operational problems into technical specifications and working software, and mentored and onboarded software development interns.",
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