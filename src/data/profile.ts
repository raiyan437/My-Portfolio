export const currentExperience = {
  organization: "PEN Global",
  role: "QA Analyst",
  dates: "December 2026 – Present",
  website: "https://www.penglobalbd.com/",
  logo: "images/organizations/pen-global.webp",
  scope: "I design and run manual tests, automate regression checks, and document defects.",
};

export const biography = {
  introduction: `I’m a ${currentExperience.role} at ${currentExperience.organization}, focused on manual testing and automation.`,
  interests: "I’m interested in how artificial intelligence and machine learning can support software testing, from test design to analysis and reporting.",
};

export const experience = [
  currentExperience,
  {
    organization: "BJIT",
    role: "Software QA Engineer",
    dates: "October 2025 – November 2026",
    website: "https://bjitgroup.com/",
    logo: "images/organizations/bjit.webp",
    scope: "I ran functional, regression, and integration tests and documented reproducible defects in Jira.",
  },
  {
    organization: "Tappware Solutions Limited",
    role: "Jr. Software QA Engineer",
    dates: "October 2023 – September 2025",
    website: "https://tappware.com/",
    logo: "images/organizations/tappware.webp",
    scope: "I designed test scenarios, ran end-to-end web tests, and reported defects before release.",
  },
  {
    organization: "bKash",
    role: "Client Relationship Officer",
    dates: "January 2022 – October 2022",
    website: "https://www.bkash.com/en",
    logo: "images/organizations/bkash.webp",
    scope: "I handled client inquiries and helped resolve service issues.",
  },
];

export const education = [
  {
    organization: "BRAC University",
    role: "Bachelor of Computer Science and Engineering",
    dates: "2019 – 2023",
    website: "https://www.bracu.ac.bd/",
    logo: "images/organizations/brac-university.webp",
  },
  {
    organization: "Chittagong College",
    role: "Science",
    dates: "2016 – 2018",
    website: "https://ctgcollege.gov.bd/",
    logo: "images/organizations/chittagong-college.webp",
  },
  {
    organization: "Nasirabad Govt. High School",
    role: "Science",
    dates: "2010 – 2016",
    website: "https://www.nghsctg.edu.bd/",
    logo: "images/organizations/nasirabad-school.webp",
  },
];

export const expertise = [
  {
    title: "Test automation",
    description: "I build browser automation suites with Playwright and structure end-to-end regression tests with the Page Object Model.",
    tools: ["Playwright", "Java", "TypeScript", "Page Object Model"],
  },
  {
    title: "API & performance testing",
    description: "I validate REST APIs and use load, stress, and endurance tests to understand how systems behave under traffic.",
    tools: ["Postman", "REST Assured", "Apache JMeter"],
  },
  {
    title: "Continuous testing",
    description: "I run automated tests in GitHub Actions and use execution reports to make regressions easier to investigate.",
    tools: ["GitHub Actions", "GitHub", "Allure"],
  },
  {
    title: "QA strategy & test management",
    description: "I plan test coverage, carry out exploratory testing, and document reproducible defects across Agile sprints.",
    tools: ["Manual testing", "STLC", "Jira", "Confluence"],
  },
];
