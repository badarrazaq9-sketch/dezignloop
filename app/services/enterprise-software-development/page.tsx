import type { Metadata } from 'next';
import EnterpriseServicePage, { type EnterpriseServiceContent } from '@/components/EnterpriseServicePage';

const title = 'Enterprise Software Development | DezignLoop';
const description =
  'Enterprise software development for growing companies and enterprise teams in the US and UK: custom software, CRM and ERP systems, SaaS, portals, dashboards and integrations. Custom quote after discovery.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://www.dezignloop.com/services/enterprise-software-development' },
  openGraph: {
    title,
    description,
    url: 'https://www.dezignloop.com/services/enterprise-software-development',
  },
};

const faqs = [
  {
    q: 'How is enterprise software priced?',
    a: 'By custom quote, not by a fixed package. After a discovery call we scope the system, the integrations and the team needed, then give you a written quote for that scope. Larger builds can be phased so the first release covers the highest-value workflows.',
  },
  {
    q: 'Can you integrate with the systems we already use?',
    a: 'Yes. Integration is part of discovery: we map your current tools, data and access rules first, then design the connections so the new system fits your operation instead of forcing your team around it.',
  },
  {
    q: 'Who owns the code?',
    a: 'Code ownership, documentation and handover are agreed in writing before the build starts, so there is no lock-in surprise at the end of the project.',
  },
  {
    q: 'How do you handle security and access control?',
    a: 'Security is designed in from the architecture stage: role-based permissions, least-privilege access, separate test and live environments, audit trails where your operation needs them, and backups agreed before deployment.',
  },
  {
    q: 'What happens after launch?',
    a: 'You receive deployment documentation and training notes for your team, plus an agreed support route for fixes, monitoring and further development phases.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/enterprise-software-development/#webpage',
      url: 'https://www.dezignloop.com/services/enterprise-software-development',
      name: title,
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description,
    },
    {
      '@type': 'Service',
      serviceType: 'Enterprise Software Development',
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
  slug: 'enterprise-software-development',
  eyebrow: 'Enterprise Software Development',
  heading: 'Custom software for growing companies and enterprise teams',
  intro:
    'When spreadsheets, disconnected tools and off-the-shelf software start slowing the business down, we design and build the system around how your team actually works: custom software, CRM and ERP workflows, SaaS products, customer portals, dashboards and the integrations that connect them.',
  buildTitle: 'What we build',
  buildItems: [
    'Custom business software and internal operations systems',
    'CRM and ERP workflows matched to your sales and operations process',
    'SaaS products and multi-user platforms with roles and permissions',
    'Customer, partner and staff portals',
    'Dashboards and reporting your managers can trust',
    'Integrations between your website, payments, accounting, support and internal tools',
    'Workflow automation that removes repeated manual steps',
  ],
  included: [
    'Discovery: workflows, users, data and integration mapping before any quote',
    'Solution architecture covering security, permissions, environments and backups',
    'UX design for the screens your team uses every day',
    'Build in reviewable milestones, not one big reveal at the end',
    'Quality assurance and user acceptance testing with your team',
    'Deployment, documentation and training notes at handover',
    'Code ownership and handover terms agreed in writing before the build',
    'Agreed support route after launch for fixes and next phases',
  ],
  process: [
    {
      title: 'Discovery',
      text: 'We map your current process, users, pain points and existing systems, then agree what the first release must do and what can wait for a later phase.',
    },
    {
      title: 'Architecture and quote',
      text: 'We design the technical architecture, data model, permissions and integrations, then give you a written custom quote for that agreed scope.',
    },
    {
      title: 'Design and prototype',
      text: 'Key screens and workflows are designed and reviewed with your team before heavy development, so expensive misunderstandings are caught early.',
    },
    {
      title: 'Build in milestones',
      text: 'Development runs in staged milestones you can review, with regular progress updates from one accountable project lead.',
    },
    {
      title: 'QA and acceptance testing',
      text: 'We test functionality, permissions and edge cases, then your team runs user acceptance testing on a test environment before anything goes live.',
    },
    {
      title: 'Deployment, documentation and support',
      text: 'We deploy to the live environment, hand over documentation and training notes, and support the system under the arrangement agreed with you.',
    },
  ],
  roles: [
    { title: 'Project lead', text: 'Owns scope, timeline, communication and decisions, so you always know where the build stands.' },
    { title: 'Solution architect', text: 'Designs the system structure, data model, integrations and security approach before development.' },
    { title: 'UI/UX designer', text: 'Designs clear, fast screens for daily operational use, not just marketing pages.' },
    { title: 'Frontend and backend developers', text: 'Build the interface, business logic, APIs and integrations in reviewable stages.' },
    { title: 'QA tester', text: 'Tests workflows, permissions and edge cases, and supports your acceptance testing.' },
    { title: 'DevOps support', text: 'Sets up environments, deployment, backups and monitoring so releases are controlled.' },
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
