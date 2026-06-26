import React, { memo } from 'react';
import {
  CubeIcon, LinkSolidIcon, CogIcon, ServerIcon,
  ShieldIcon, GlobeAltIcon, SparklesIcon, ChartPieIcon,
  BuildingOfficeIcon,
} from '../../assets/icons/index.jsx';

const INTEGRATIONS = [
  { id: 'i1', name: 'AI Models',       desc: 'GPT-4, Claude, Gemini & custom models', icon: SparklesIcon,       accent: '#FFC801' },
  { id: 'i2', name: 'Data Warehouses', desc: 'Snowflake, BigQuery, Databricks, Redshift', icon: ServerIcon,     accent: '#FF9932' },
  { id: 'i3', name: 'Workflow Tools',  desc: 'Zapier, n8n, Make, custom webhooks',   icon: CogIcon,            accent: '#FFC801' },
  { id: 'i4', name: 'CRM & ERP',       desc: 'Salesforce, HubSpot, SAP, Oracle',     icon: BuildingOfficeIcon, accent: '#FF9932' },
  { id: 'i5', name: 'APIs & SDKs',     desc: 'REST, GraphQL, gRPC, WebSockets',      icon: LinkSolidIcon,      accent: '#FFC801' },
  { id: 'i6', name: 'Security',        desc: 'SSO, SAML, SCIM, zero-trust',          icon: ShieldIcon,         accent: '#114C5A' },
  { id: 'i7', name: 'Global CDN',      desc: '14 regions, edge inference',           icon: GlobeAltIcon,       accent: '#FF9932' },
  { id: 'i8', name: 'Analytics',       desc: 'Real-time metrics & custom dashboards', icon: ChartPieIcon,      accent: '#FFC801' },
];

const IntegrationCard = memo(({ name, desc, icon: Icon, accent }) => (
  <article
    className="card card-hover group p-5 flex flex-col gap-3 cursor-default border-gradient"
    aria-label={`${name} integration`}
  >
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                 transition-transform duration-300 group-hover:scale-110"
      style={{ background: `${accent}15`, border: `1px solid ${accent}22` }}
    >
      <Icon className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
    </div>
    <div>
      <h3 className="font-mono font-semibold text-sm text-light mb-1">{name}</h3>
      <p className="font-sans text-xs text-light/45 leading-relaxed">{desc}</p>
    </div>
    <div className="mt-auto pt-3 border-t border-light/6 flex items-center gap-1.5">
      <div className="w-1.5 h-1.5 rounded-full bg-green-400 opacity-70" aria-hidden="true" />
      <span className="font-sans text-2xs text-light/30 uppercase tracking-widest">Connected</span>
    </div>
  </article>
));
IntegrationCard.displayName = 'IntegrationCard';

const Integrations = memo(() => (
  <section
    id="integrations"
    aria-labelledby="integrations-heading"
    className="py-24 lg:py-32"
  >
    <div className="section-container">
      {/* Header */}
      <div className="reveal text-center mb-16">
        <span className="section-label mb-4 inline-flex">
          <CubeIcon className="w-3 h-3" aria-hidden="true" />
          Integrations
        </span>
        <h2
          id="integrations-heading"
          className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-4"
        >
          Connect Your Entire Stack
        </h2>
        <p className="font-sans text-light/50 max-w-xl mx-auto">
          200+ pre-built connectors. Bring your own models, data, and tools —
          NextGen AI orchestrates everything in one intelligent layer.
        </p>
      </div>

      {/* Grid */}
      <div
        role="list"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        aria-label="Integration categories"
      >
        {INTEGRATIONS.map((item, i) => (
          <div
            key={item.id}
            role="listitem"
            className={`reveal reveal-delay-${Math.min(i + 1, 5)}`}
          >
            <IntegrationCard {...item} />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="reveal mt-12 text-center">
        <p className="font-sans text-sm text-light/35 mb-5">
          Don't see your tool? We build custom connectors on request.
        </p>
        <a href="#" className="btn btn-outline text-sm px-6 py-2.5">
          View All 200+ Integrations
        </a>
      </div>
    </div>
  </section>
));

Integrations.displayName = 'Integrations';
export default Integrations;
