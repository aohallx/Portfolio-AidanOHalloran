export type HighlightTone = 'chrome'

export type ExperienceSegment =
  | string
  | { text: string; tone: HighlightTone }

export type ExperienceParagraph = ExperienceSegment[]

export type ExperienceRole = {
  org: string
  title: string
  location: string
  summary: ExperienceParagraph
  details?: ExperienceParagraph
  logo: string
  logoAlt: string
  logoTone?: 'light' | 'dark' | 'embedded' | 'seal' | 'badge'
  logoScale?: number
  mobileLogoScale?: number
}

export type ExperiencePhase = {
  id: string
  year: string
  simultaneous?: boolean
  roles: ExperienceRole[]
}

/** Career phases for the home timeline, newest first. */
export const experiencePhases: ExperiencePhase[] = [
  {
    id: 'deloitte',
    year: '2026',
    roles: [
      {
        org: 'Deloitte Consulting LLP',
        title: 'Data Engineer, AI & Data Engineering Solutions',
        location: 'Orlando, FL',
        summary: [
          'Develop ETL/ELT pipelines with Python, PySpark, SQL, Databricks, Delta Lake, and Medallion architecture for Deloitte GPS.',
        ],
        details: [
          'Built JDBC ingestion with schema evolution and automated validation, fixed Lakeflow/DLT failures and schema drift, and shipped nonproduction releases with Databricks Asset Bundles, pytest, and GitLab CI/CD.',
        ],
        logo: '/employers/deloitte.svg?v=2',
        logoAlt: 'Deloitte logo',
        logoTone: 'embedded',
      },
    ],
  },
  {
    id: 'long-island',
    year: '2025',
    simultaneous: true,
    roles: [
      {
        org: 'Homeland Security Investigations',
        title: 'Volunteer Program Manager, HSI Explorer Post 601',
        location: 'New York, NY',
        summary: [
          'Partnered with federal agents at HSI Explorer Post 601 to demo technical work, mentor recruits, and ship a website that grew engagement 85%.',
        ],
        details: [
          'Delivered technical demonstrations on generative AI, Python, and SQL, and coordinated 100+ law-enforcement training sessions.',
        ],
        logo: '/employers/hsi.png?v=3',
        logoAlt: 'HSI Explorer Post 601 New York seal',
        logoTone: 'badge',
        mobileLogoScale: 1.39,
      },
      {
        org: 'Power Device Corporation',
        title: 'Data Analyst',
        location: 'Bohemia, NY',
        summary: [
          'Built C++ and Python workflows to analyze thermal and electrical test data from 200+ semiconductor devices daily.',
        ],
        details: [
          'Designed SQL schemas for 1,000+ test metrics and led briefings for 3+ engineering teams on failure trends and design optimization.',
        ],
        logo: '/employers/power-device.png?v=4',
        logoAlt: 'Power Device Corporation logo',
        logoTone: 'embedded',
        logoScale: 1.09,
        mobileLogoScale: 1.27,
      },
    ],
  },
  {
    id: 'intern',
    year: '2024',
    roles: [
      {
        org: 'LANRover Network Services',
        title: 'Data Science Intern',
        location: 'Wantagh, NY',
        summary: [
          'Wrote Python ETL to clean hardware inventory data and stand up SQL reporting across districts.',
        ],
        details: [
          'Automated ingestion, validation, and normalization for more than 100 daily data events.',
        ],
        logo: '/employers/lanrover.png',
        logoAlt: 'LANRover Network Services logo',
        logoTone: 'light',
        mobileLogoScale: 1.36,
      },
    ],
  },
]
