export type Category = 'Analytics' | 'Data engineering' | 'Business systems';

export type CaseStudy = {
  slug: string;
  title: string;
  category: Category;
  summary: string;
  result: string;
  context: string;
  challenge: string;
  approach: string[];
  outcomes: string[];
  tools: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'fuzzy-matching',
    title: 'Matching customers across systems',
    category: 'Data engineering',
    summary: 'Finding overlap between separate banking and auto insurance systems using approximate string matching.',
    result: 'Levenshtein distance',
    context: 'Redwood Credit Union · BI Developer · 2022',
    challenge: 'The credit union needed to identify which banking customers also obtained auto insurance through the credit union. Customer information existed in unrelated systems, with names and addresses that could be represented differently.',
    approach: ['Implemented fuzzy matching logic in SQL using the Levenshtein edit-distance algorithm.', 'Compared names and addresses to identify likely overlap between the two customer populations.'],
    outcomes: ['Implemented a SQL-based method to compare customer information across disparate systems.', 'The interactive lab illustrates the concept with entirely fictional data. Its scores, thresholds and evaluation metrics are demonstration results, not measured outcomes from the original project.'],
    tools: ['SQL Server', 'Levenshtein distance', 'Entity resolution', 'Data integration'],
  },
  {
    slug: 'sql-performance',
    title: 'A faster reporting process',
    category: 'Data engineering',
    summary: 'Optimizing a SQL-driven automated process under load.',
    result: '15 min → 45 sec',
    context: 'Fifth Sun · IT Analyst · 2019–2020',
    challenge: 'An automated PowerShell process depended on SQL queries that became slow under load.',
    approach: ['Identify the SQL portion of the workflow as the performance bottleneck.', 'Optimize the queries supporting the automation.', 'Compare processing time under load before and after changes.'],
    outcomes: ['Reduced runtime from 15 minutes to 45 seconds under load.', 'A 95% reduction in elapsed processing time.'],
    tools: ['SQL', 'PowerShell', 'Performance tuning'],
  },
  {
    slug: 'retail-integration',
    title: 'Making retail sales data accessible',
    category: 'Data engineering',
    summary: 'Bringing electronic retail selling data into an internal database for analytics.',
    result: 'Retail EDI 852',
    context: 'Fifth Sun · IT Analyst · 2019–2020',
    challenge: 'Retail partners supplied selling data in EDI formats, requiring an integration process to make the data usable internally.',
    approach: ['Develop a proof of concept for ingesting EDI 852 selling data.', 'Explore ETL implementations using SSIS and Java.', 'Transform external records into an internal database structure suited to reporting.'],
    outcomes: ['Demonstrated an internal alternative to a third-party data processing workflow.'],
    tools: ['SSIS', 'Java', 'EDI', 'SQL'],
  },
  {
    slug: 'tariff-analysis',
    title: 'Turning market change into measurable impact',
    category: 'Analytics',
    summary: 'Using operational data to analyze the impact of retaliatory tariffs on rice exports.',
    result: 'Power BI analysis',
    context: 'Sun Valley Rice Company · Business Systems Analyst · 2018–2019',
    challenge: 'A change in tariffs on exports to the EU created a business question about the impact on sales.',
    approach: ['Build an ad hoc Power BI report to identify and quantify the impact.', 'Translate reporting findings into a business-facing analysis.', 'Present the development process and findings to a NAV user group.'],
    outcomes: ['Delivered a focused analysis of the impact of a changing trade environment.'],
    tools: ['Power BI', 'SQL', 'Dynamics NAV'],
  },
  {
    slug: 'erp-implementation',
    title: 'Connecting the warehouse to the ERP',
    category: 'Business systems',
    summary: 'Planning, testing and rolling out business-critical manufacturing and inventory workflows.',
    result: '133 test scenarios',
    context: 'Rumiano Cheese Company · ERP Project Manager · 2017–2018',
    challenge: 'An ERP implementation needed to integrate receiving, shipping, production and inventory in a working manufacturing environment.',
    approach: ['Coordinate testing with key users and develop 133 test scenarios.', 'Run soft rollouts of receiving, shipping and production workflows.', 'Configure integrations with packaging lines and support inventory-control training.'],
    outcomes: ['Supported the implementation of Navision 2015 ERP.', 'Coordinated development of over 700 production bills of material.'],
    tools: ['ERP', 'Dynamics NAV', 'Project management', 'UAT'],
  },
];

export type Experience = {
  organization: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  tools: string[];
  relatedStudies?: string[];
};

export const experiences: Experience[] = [
  {
    organization: 'MAD Engine Global',
    role: 'Sr. Power BI Developer',
    period: 'January 2023 – Present',
    description: 'Lead a business intelligence team in the apparel industry, developing enterprise analytics capabilities, data platforms, governance and more effective ways for business users to work with data.',
    highlights: [
      'Joined as a Power BI Developer and advanced to Sr. Power BI Developer approximately 18 months later as the BI team expanded.',
      'Lead a three-person BI team and develop its reporting and data engineering capabilities.',
      'Work across Microsoft Fabric, Power BI, data architecture, and BI governance to support enterprise analytics.',
    ],
    tools: ['Microsoft Fabric', 'Power BI', 'SQL', 'Data architecture', 'Team leadership'],
  },
  {
    organization: 'Redwood Credit Union',
    role: 'BI Developer',
    period: 'January – December 2022',
    description: 'Worked on the data and BI team, supporting reporting, SQL development, legacy platform consolidation, and customer data integration across disparate financial systems.',
    highlights: [
      'Supported migration of SSIS packages from SQL Server 2008 R2 and 2012 environments into a consolidated environment.',
      'Implemented SQL-based fuzzy matching using Levenshtein distance to compare names and addresses across unrelated banking and auto insurance systems and identify overlapping customers.',
      'Created ad hoc SQL reports and Power BI reports, and modified SQL supporting features of the online banking system.',
    ],
    tools: ['SQL Server', 'SSIS', 'Power BI', 'Fuzzy matching', 'Data integration'],
    relatedStudies: ['fuzzy-matching'],
  },
  {
    organization: 'Varis LLC',
    role: 'Database Programmer',
    period: '2021 · approximately 6 months',
    location: 'Roseville, CA',
    description: 'Developed PowerShell automation to consolidate two legacy SQL Server Reporting Services environments, migrating approximately 300 reports.',
    highlights: [
      'Scripted the migration of SSRS reports from 2008 and 2012 environments into a consolidated environment.',
      'Automated migration of report definitions, data sources, subscriptions, folder structures, and security settings.',
    ],
    tools: ['PowerShell', 'SSRS', 'SQL Server', 'Migration automation'],
  },
  {
    organization: 'DCI Donor Services',
    role: 'Database Report Writer',
    period: 'July 2020 – 2021',
    location: 'Sacramento, CA',
    description: 'Developed business intelligence solutions on a new team focused on organizational change and process improvement, including executive-facing reporting and T-SQL ETL.',
    highlights: [
      'Created SQL ad hoc reports, SSRS paginated reports, and Power BI dashboards from multiple internal and external data sources.',
      'Developed a full-stack PowerShell prototype to automate a highly manual medical record review process, including SQL data access, processing, and a user interface.',
      'The prototype was adopted as the design for an in-house C# implementation.',
    ],
    tools: ['T-SQL', 'SSRS', 'Power BI', 'PowerShell', 'ETL'],
  },
  {
    organization: 'Fifth Sun',
    role: 'IT Analyst',
    period: 'July 2019 – July 2020',
    location: 'Chico, CA',
    description: 'Optimized SQL-driven automation, developed reporting and supported retail electronic data exchange and integration in an office and manufacturing environment.',
    highlights: [
      'Reduced the runtime of an automated SQL and PowerShell process from 15 minutes to 45 seconds.',
      'Developed and optimized SSRS reports and managed high-volume retail EDI integrations under customer service-level agreements.',
      'Prototyped internal ingestion of retail EDI 852 selling data using SSIS and Java.',
      'Used Exchange Online PowerShell to remediate a phishing incident across more than 600 mailboxes.',
    ],
    tools: ['SQL', 'PowerShell', 'SSRS', 'EDI', 'SSIS', 'Java'],
    relatedStudies: ['sql-performance', 'retail-integration'],
  },
  {
    organization: 'Sun Valley Rice Company',
    role: 'Business Systems Analyst',
    period: 'October 2018 – July 2019',
    location: 'Arbuckle, CA',
    description: 'Developed reporting for business users, supported ERP integrations, wrote technical requirements and delivered analytical work with Power BI.',
    highlights: [
      'Designed over 40 ad hoc SQL reports for executives, managers and end users; resolved issues in existing SSRS reports.',
      'Defined requirements and tested a truck-scale integration with Dynamics NAV, helping resolve 18 critical defects before deployment.',
      'Developed a Power BI analysis to identify and quantify the impact of retaliatory tariffs on rice exports to the EU.',
      'Configured EDI integrations and documented business and ERP process improvements.',
    ],
    tools: ['Power BI', 'Dynamics NAV', 'SQL', 'SSRS', 'EDI', 'UAT'],
    relatedStudies: ['tariff-analysis'],
  },
  {
    organization: 'Mary Ann’s Baking Company',
    role: 'Systems Manager',
    period: 'March – October 2018',
    location: 'Sacramento, CA',
    description: 'Led an ERP upgrade project, managed system implementation and supported manufacturing and business process improvements.',
    highlights: [
      'Drove the Dynamics NAV upgrade from 2009 R2 to 2017, managing project planning, testing, budgets and coordination with the ERP partner.',
      'Managed implementation of the RedZone production system and developed a SQL stored procedure to automatically export the daily production schedule from Dynamics NAV.',
      'Developed Tableau manufacturing reports and coordinated IT infrastructure priorities with the managed services provider.',
      'Mapped the production material requisition process through discovery sessions with key staff.',
    ],
    tools: ['Dynamics NAV', 'SQL Server', 'RedZone', 'Tableau', 'Project management'],
  },
  {
    organization: 'Rumiano Cheese Company',
    role: 'ERP Project Manager',
    period: 'March 2017 – January 2018',
    location: 'Willows, CA',
    description: 'Coordinated ERP implementation, user testing and training across warehouse, manufacturing and inventory workflows.',
    highlights: [
      'Developed 133 test scenarios and facilitated user testing and phased rollouts of receiving, shipping and production functions.',
      'Trained 9 warehouse employees and more than 30 production warehouse employees on shipping, receiving and inventory transactions.',
      'Configured ERP integrations for 6 packaging lines and coordinated development of more than 700 production bills of material.',
      'Coordinated the initial inventory count of 1,500 pallets and approximately 600 SKUs, and refined BarTender labeling integrations.',
    ],
    tools: ['Dynamics NAV', 'ERP integration', 'UAT', 'Inventory', 'BarTender'],
    relatedStudies: ['erp-implementation'],
  },
];

export const workshop = [
  { slug: 'suzy-q', title: 'Suzy Q', kind: 'Wooden boat restoration', description: 'Preserving and restoring my grandfather’s approximately 16-foot, cold-molded wooden boat. An ongoing lesson in materials, craftsmanship and caring for the things we inherit.', detail: 'The restoration combines woodworking, careful hull repair and protective finishes. Future entries will document the construction, previous repairs, and restoration decisions.' },
  { slug: 'ford-f100', title: '1965 Ford F-100', kind: 'Vintage 4×4', description: 'A long-term mechanical restoration of a classic Ford pickup, with attention to period-correct engineering, reliability and serviceability.', detail: 'A place to record work on cooling, brakes, fuel delivery, and other systems. The goal is understanding the machine as a whole, not simply replacing components.' },
  { slug: 'bmw-k75', title: '1986 BMW K75', kind: 'Motorcycle mechanics', description: 'Bringing an older touring motorcycle back into regular service, one system at a time.', detail: 'The project explores fuel injection, electrical troubleshooting, steering and suspension, and the satisfaction of maintaining an older machine.' },
  { slug: 'bmw-z3', title: 'BMW Z3', kind: 'Roadster maintenance', description: 'A small manual roadster and an opportunity to explore older automotive engineering, maintenance and handling.', detail: 'A log for diagnostics, preventive maintenance and thoughtful improvements.' },
];

export const fieldNotes = [
  { slug: 'sailing', title: 'Learning to sail', category: 'On the water', description: 'Building practical seamanship, exploring the San Francisco Bay and working toward longer passages.', detail: 'A notebook for sailing experience, route planning, boat systems, weather awareness and lessons learned along the way.' },
  { slug: 'exploration', title: 'Going somewhere new', category: 'On the road', description: 'Travel, the outdoors, and the people and places encountered along the way.', detail: 'Future logs will collect routes, photographs and reflections without turning every outing into a formal trip report.' },
  { slug: 'making', title: 'Learning through doing', category: 'In the workshop', description: 'A personal collection of things built, fixed, investigated and learned.', detail: 'From tools and material choices to mistakes and practical solutions, this is a place to keep a record of learning by working with my hands.' },
];

export const siteLinks = {
  github: 'https://github.com/PaulTheRobert/',
  linkedin: 'https://www.linkedin.com/in/paulrobertdavis/',
  legacy: '../dist/index.html',
};
