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

export const experiences = [
  { organization: 'Business intelligence leadership', role: 'BI team lead', period: 'Current focus', description: 'Leading a BI team and developing enterprise analytics capabilities, data platforms, governance and more effective ways for business users to work with data.', tools: ['Microsoft Fabric', 'Power BI', 'Data architecture', 'Team leadership'] },
  { organization: 'DCI Donor Services', role: 'Database Report Writer', period: 'Started July 2020', description: 'Designed end-to-end BI solutions, developed paginated reports and authored T-SQL ETL procedures to integrate external and internal data sources.', tools: ['SQL Server', 'SSRS', 'ETL', 'BI'] },
  { organization: 'Fifth Sun', role: 'IT Analyst', period: 'July 2019 – July 2020', description: 'Optimized SQL-driven automation, developed reporting and supported retail electronic data exchange and integration.', tools: ['SQL', 'PowerShell', 'EDI', 'SSIS'] },
  { organization: 'Sun Valley Rice Company', role: 'Business Systems Analyst', period: 'October 2018 – July 2019', description: 'Developed reporting for business users, supported ERP integrations, wrote technical requirements and delivered analytical work with Power BI.', tools: ['Power BI', 'Dynamics NAV', 'SQL', 'Requirements'] },
  { organization: 'Mary Ann’s Baking Company', role: 'Systems Manager', period: 'March 2018 – October 2018', description: 'Led an ERP upgrade project, managed system implementation and supported manufacturing and business process improvements.', tools: ['ERP', 'Tableau', 'Project management'] },
  { organization: 'Rumiano Cheese Company', role: 'ERP Project Manager', period: 'March 2017 – January 2018', description: 'Coordinated ERP implementation, user testing and training across warehouse, manufacturing and inventory workflows.', tools: ['ERP', 'UAT', 'Training'] },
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
