import type { Metadata } from 'next';
import EnterpriseServicePage, { type EnterpriseServiceContent } from '@/components/EnterpriseServicePage';

const title = 'Custom CRM Development | DezignLoop';
const description =
  'Custom CRM development for growing companies and enterprise teams in the US and UK: pipelines, contacts, tasks, dashboards, permissions and integrations built around your sales process. Custom quote after discovery.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://www.dezignloop.com/services/custom-crm-development' },
  openGraph: {
    title,
    description,
    url: 'https://www.dezignloop.com/services/custom-crm-development',
  },
};

const faqs = [
  {
    q: 'Why build a custom CRM instead of buying one?',
    a: 'A custom CRM fits when your sales process, approval steps, data or integrations do not match off-the-shelf tools, or when per-seat licensing and workarounds cost more than the system itself. If an off-the-shelf CRM genuinely fits, we will say so during discovery.',
  },
  {
    q: 'How is a custom CRM priced?',
    a: 'By custom quote after discovery. We scope your pipelines, user roles, data migration and integrations first, then quote that scope in writing. Builds can be phased, starting with the core pipeline your team needs most.',
  },
  {
    q: 'Can you migrate our existing contacts and deals?',
    a: 'Yes. Data import and migration are planned during discovery, including cleaning duplicates, mapping fields and checking totals before the new CRM goes live.',
  },
  {
    q: 'Can the CRM connect to our website and other tools?',
    a: 'Yes. Website enquiry forms, email, calendar, payments, accounting and support tools can be integrated where your process needs them, so leads and customer history land in one place.',
  },
  {
    q: 'Who owns the CRM and the data?',
    a: 'Your data is yours, and code ownership, documentation and handover are agreed in writing before the build starts.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/custom-crm-development/#webpage',
      url: 'https://www.dezignloop.com/services/custom-crm-development',
      name: title,
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description,
    },
    {
      '@type': 'Service',
      serviceType: 'Custom CRM Development',
      provider: { '@id': 'https://www.dezignloop.com/#organization' },
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      description,
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ],
};

const content: EnterpriseServiceContent = {
  slug: 'custom-crm-development',
  eyebrow: 'Custom CRM Development',
  heading: 'A CRM built around your sales process, not the other way round',
  intro:
    'For growing companies and enterprise teams whose pipeline, approvals and customer data have outgrown spreadsheets and generic CRM tools, we build a custom CRM around your exact sales and service process: contacts, companies, deals, tasks, reporting and integrations in one system your team will actually use.',
  buildTitle: 'What your custom CRM can include',
  buildItems: [
    'Contacts, companies and full customer history in one record',
    'Sales pipelines and stages matched to how your team really sells',
    'Tasks, follow-ups, reminders and activity timelines',
    'Quotes, proposals and handover to invoicing or operations',
    'Role-based permissions for sales, management and support teams',
    'Dashboards and reports for pipeline, activity and performance',
    'Automations for lead assignment, follow-up and status updates',
    'Integrations with your website forms, email, calendar and other tools',
  ],
  included: [
    'Discovery: your sales process, roles, data and reporting needs mapped first',
    'Architecture covering permissions, audit trails, environments and backups',
    'Data import and migration planning for existing contacts and deals',
    'Build in reviewable milestones with your team testing real workflows',
    'Quality assurance and user acceptance testing before launch',
    'Deployment, documentation and training notes for your team',
    'Code ownership and data ownership agreed in writing before the build',
    'Agreed support route after launch for fixes and new phases',
  ],
  process: [
    {
      title: 'Discovery',
      text: 'We map how leads arrive, how deals move, who approves what and which reports management needs, then agree the first-release scope.',
    },
    {
      title: 'Architecture and quote',
      text: 'We design the data model, permissions, automations and integrations, then give you a written custom quote for that scope.',
    },
    {
      title: 'Design and prototype',
      text: 'Pipeline, contact and dashboard screens are designed and reviewed with the people who will use them every day.',
    },
    {
      title: 'Build and migration',
      text: 'Development runs in milestones while we prepare your existing data for import, with field mapping and duplicate checks.',
    },
    {
      title: 'QA and acceptance testing',
      text: 'We test permissions, automations and reports, then your team validates real sales workflows on a test environment.',
    },
    {
      title: 'Deployment, training and support',
      text: 'We deploy, import your data, hand over documentation and training notes, and support the CRM under the agreed arrangement.',
    },
  ],
  roles: [
    { title: 'Project lead', text: 'Owns scope, timeline and communication, and keeps decisions moving with your team.' },
    { title: 'Solution architect', text: 'Designs the data model, permissions, automations and integration approach.' },
    { title: 'UI/UX designer', text: 'Makes daily pipeline and contact screens fast and clear for busy sales teams.' },
    { title: 'Frontend and backend developers', text: 'Build the CRM interface, business logic, APIs and integrations in stages.' },
    { title: 'QA tester', text: 'Tests workflows, permissions, automations and migrated data before launch.' },
    { title: 'DevOps support', text: 'Handles environments, deployment, backups and monitoring for a controlled release.' },
  ],
  faqs,
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <EnterpriseServicePage content={content} />
    </>
  );
}
