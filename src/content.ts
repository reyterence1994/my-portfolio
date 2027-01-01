// All the words on the site live in this file.

export type Color = 'blue' | 'rust' | 'green';

export interface Job {
  id: string;
  company: string;
  role: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null for a current job */
  end: string | null;
  color: Color;
  barTitle: string;
  barText: string;
  points: string[];
}

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Story {
  slug: string;
  name: string;
  summary: string;
  liveUrl: string;
  /** Set to true only when the app's owner has agreed to be featured. */
  published: boolean;
  shots: Shot[];
  sections: { heading: string; paragraphs: string[] }[];
}

export interface SmallApp {
  name: string;
  summary: string;
  url: string | null;
}

export const profile = {
  name: 'Rey Terence Egoc',
  headline: 'I lead QA and delivery, and I ship on schedule.',
  intro:
    'I have led seven projects at Accenture and We Serv, with teams of up to 10. At We Serv we delivered on time two years in a row.',
  location: 'Lapu-Lapu City, Cebu, Philippines',
  email: 'reyterence.a.egoc@gmail.com',
  linkedin: 'https://www.linkedin.com/in/reyterenceegoc',
  resume: '/Rey-Terence-Egoc-Resume.pdf',
};

/** Newest first. */
export const jobs: Job[] = [
  {
    id: 'qa-specialist',
    company: 'Freelance',
    role: 'QA Specialist',
    start: '2026-05',
    end: null,
    color: 'green',
    barTitle: 'QA Specialist',
    barText: '220+ test cases',
    points: [
      'Designed the master test matrix, with more than 220 test cases across 19 modules, and am now automating it in Playwright.',
      'Compared six end-to-end testing tools for management and recommended Playwright.',
      'Set up test runs in GitHub Actions that a manager can start without an engineer.',
      'Joined in March 2026 to set up accounts and master data, then was promoted to QA Specialist.',
    ],
  },
  {
    id: 'we-serv',
    company: 'We Serv Systems International',
    role: 'Application Systems Engineer and Quality Validation Lead',
    start: '2022-07',
    end: '2026-02',
    color: 'rust',
    barTitle: 'We Serv Systems',
    barText: 'Led 2 projects, 92% AI migration accuracy',
    points: [
      'Main lead on two projects with a team of four, and a team member on two others.',
      'Led an AI-assisted migration from VBA to Java Spring Boot. It reached 92% accuracy against a 90% target and earned a Bronze Productivity Trophy.',
      'Led the team that checked automotive design documents against live source code.',
      'Planned scope, people and hours, and reported progress to senior stakeholders. Delivered on time two years in a row.',
    ],
  },
  {
    id: 'accenture',
    company: 'Accenture',
    role: 'Application Development Senior Analyst',
    start: '2015-12',
    end: '2022-07',
    color: 'blue',
    barTitle: 'Accenture',
    barText: 'Led 5 projects, team of up to 10',
    points: [
      'Main lead on five projects with a team of up to 10, after one as assistant lead.',
      'Ran each project from agreeing scope and schedule with the client through to client acceptance.',
      'Managed service requests and compliance logging in ServiceNow, cutting processing time by 93% and ticket backlog delays by 90%.',
      'Built an Excel reporting dashboard used by several pilot groups, which won the Gantimpala Innovation Award. Also received the Best in Productivity award.',
    ],
  },
];

export const testing: { title: string; text: string }[] = [
  { title: 'Plan', text: 'I start with a test matrix, so everyone can see what is covered and what is not.' },
  { title: 'Automate', text: 'I write browser tests in Playwright and run them on demand from GitHub Actions.' },
  { title: 'Track', text: 'I confirm each bug with the developers and keep the defect records up to date.' },
  { title: 'Choose tools', text: 'I compare options before recommending one. For my current work that meant six tools: Playwright, Momentic, Mabl, Leapwork, Katalon and testRigor.' },
];

export const stories: Story[] = [
  {
    slug: 'timeoff',
    name: 'Timeoff',
    summary: 'Leave requests and approvals for teams',
    liveUrl: 'https://time-off-lemon.vercel.app',
    published: true,
    shots: [
      { src: '/shots/timeoff/dashboard.webp', alt: 'The Timeoff dashboard with requests to approve, who is out today and leave balances, using sample data', width: 1600, height: 1000 },
      { src: '/shots/timeoff/approvals.webp', alt: 'The approvals screen with two leave requests, each showing the balance that would remain', width: 1600, height: 825 },
      { src: '/shots/timeoff/calendar.webp', alt: 'The team calendar for June 2026 showing approved, pending and holiday dates', width: 1600, height: 1000 },
    ],
    sections: [
      { heading: 'The problem', paragraphs: [
        'Small teams need a fair way to ask for leave, approve it and see who is away. Leave also involves private information. Colleagues may need to know that someone is out, but not why.',
        'The rules are easy to describe and easy to get wrong. People should not approve their own leave, balances have to cover the days requested, and removing the last administrator would lock everyone out.',
      ] },
      { heading: 'What I decided', paragraphs: [
        'The app is checked against 21 written requirements, each with its own reference. An audit document links every one to the place in the code that meets it and to the evidence. This makes it possible to ask whether a requirement is met and get an answer that can be checked.',
        'The important rules are enforced in the database, not only on the screen. Requests can change only through approved steps, and nobody can approve their own request while someone else is able to. The team calendar shows teammates that a person is away without showing the type of leave or any notes.',
      ] },
      { heading: 'How it was tested', paragraphs: [
        'More than 130 automated tests cover the leave rules, the server and the screens. A separate set of checks builds the whole database from nothing, then tries to break the access rules. For example, it signs in as an employee and tries to become an administrator.',
        'All of this runs automatically on every proposed change, so a broken rule shows up early.',
      ] },
      { heading: 'The result', paragraphs: [
        'Of the 21 requirements, 20 are met. One is partly met, because it depends on a setting outside the code that the code cannot prove. I recorded it as partial instead of calling it done.',
        'The app is live. Its public address opens at the sign-in page because an administrator creates every account. The screenshots here use sample data.',
      ] },
      { heading: 'What I would improve', paragraphs: [
        'The audit document also lists the gaps I know about. The first I would close is the balance check: it happens when leave is requested, but not again when it is approved. If someone\'s allowance is lowered in between, the request can still go through.',
        'I would also require backups to be encrypted. At the moment the app gives a warning and continues without it.',
      ] },
    ],
  },
];

export const smallApps: SmallApp[] = [
  { name: 'PulseBoard', summary: 'Task boards and timelines for teams, with a demo to try', url: 'https://pulseboard-ashen.vercel.app' },
  { name: 'JobTrail', summary: 'Job application tracker, with a demo to try', url: 'https://jobtrail-liard.vercel.app' },
  { name: 'The Silent Ledger', summary: 'Private tracker for investments and dividends', url: 'https://the-silent-ledger.vercel.app' },
  { name: 'Anchor', summary: 'Habit tracker that plays like a role-playing game (code on GitHub)', url: 'https://github.com/reyterence1994/Anchor-RPG' },
];

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'University of San Carlos, Cebu',
  years: '2010 to 2015',
};

export const certifications: { name: string; detail: string }[] = [
  { name: 'Google Project Management Professional Certificate', detail: 'In progress, two courses completed' },
  { name: 'Google AI Professional Certificate and Google AI Essentials', detail: 'March 2026' },
  { name: 'AWS AI Fundamentals and the Cloud', detail: 'March 2026' },
  { name: 'Power BI for Beginners Bootcamp, Informatics', detail: 'February 2026' },
  { name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', detail: 'August 2025' },
  { name: 'Microsoft Azure Fundamentals, AZ-900', detail: 'August 2020' },
];

export function visibleStories(showAll: boolean): Story[] {
  return stories.filter((story) => showAll || story.published);
}
