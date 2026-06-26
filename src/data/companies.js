/**
 * Company / partner logos data.
 * Used in the Partners section and Case Studies.
 */
export const PARTNER_LOGOS = [
  { id: 'google', name: 'Google', abbr: 'G' },
  { id: 'microsoft', name: 'Microsoft', abbr: 'MS' },
  { id: 'amazon', name: 'Amazon', abbr: 'AWS' },
  { id: 'meta', name: 'Meta', abbr: 'M' },
  { id: 'salesforce', name: 'Salesforce', abbr: 'SF' },
  { id: 'stripe', name: 'Stripe', abbr: 'S' },
];

export const CASE_STUDIES = [
  {
    id: 'cs-1',
    company: 'TechCorp Global',
    industry: 'Financial Services',
    abbr: 'TC',
    accentColor: '#FFC801',
    stat: '340%',
    statLabel: 'ROI in 6 months',
    description:
      'Deployed 120 AI agents to automate compliance workflows, reducing manual review time by 87% and eliminating $2.4M in annual overhead.',
    tags: ['Compliance', 'Automation', 'Analytics'],
  },
  {
    id: 'cs-2',
    company: 'Meridian Health',
    industry: 'Healthcare',
    abbr: 'MH',
    accentColor: '#FF9932',
    stat: '4.2M',
    statLabel: 'Records processed daily',
    description:
      'Integrated AI-powered data pipelines across 14 hospitals, cutting patient record processing from 48 hours to under 90 seconds.',
    tags: ['Healthcare', 'Data Pipelines', 'HIPAA'],
  },
  {
    id: 'cs-3',
    company: 'Apex Logistics',
    industry: 'Supply Chain',
    abbr: 'AL',
    accentColor: '#114C5A',
    stat: '99.98%',
    statLabel: 'Uptime SLA achieved',
    description:
      'Built a real-time shipment intelligence platform on NextGen AI, enabling predictive rerouting and reducing delivery delays by 62%.',
    tags: ['Logistics', 'Real-time', 'Predictive AI'],
  },
];
