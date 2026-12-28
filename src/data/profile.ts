// Single source of truth for site content. Edit this file to update the site.

export const profile = {
  name: 'Sakshi Puria',
  title: 'Cloud & DevSecOps Engineer',
  tagline: 'I design, harden and automate Azure & AWS platforms, with security built into every layer: landing zones, networks, identity and the pipelines that ship them.',
  location: 'Jaipur, India',
  email: 'beansproutping@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sakshi-p-858562289',
  github: 'https://github.com/SakshiPuria',
  about: [
    'I am a Cloud Engineer at Xebia, working with global customers on Azure Landing Zones, AWS-to-Azure migrations, and security hardening of enterprise cloud environments.',
    'My day-to-day is Terraform, OpenTofu, and GitHub Actions; hub-and-spoke networking with Private Endpoints and FortiGate; and identity, policy, and CIS-aligned security baselines. I enjoy turning manual infrastructure work into repeatable, reviewed code.',
    'Right now I am deepening my container and platform skills: Docker, Kubernetes on AKS, and GitOps. This site ships through a CI/CD pipeline I built and keep hardening.',
  ],
};

export type Job = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: 'Xebia',
    role: 'Cloud Infrastructure / Associate Consultant',
    period: 'May 2025 – Present',
    highlights: [
      'Implemented organization-wide Azure and AWS Landing Zones with security, identity, networking, and governance controls aligned with Zero Trust principles.',
      'Built security-hardened Azure Landing Zones and an AWS-to-Azure migration for Alef Education using Terraform, OpenTofu, and GitHub Actions.',
      'Contributed to cloud transformation programs for global customers including MOHESR, covering security architecture, governance, migration, and multi-cloud risk reduction.',
      'Integrated Trivy security scanning into CloudOps360, Xebia’s internal cloud operations product.',
      'Implemented CIS-aligned security baselines across production and non-production Azure environments, reaching 100% compliance on assessed CIS controls.',
      'Configured Private Endpoints, Private DNS, VNet peering, VPN, and hub-and-spoke routing; supported FortiGate firewall deployment and policies.',
      'Ran cross-region disaster recovery drills, updated DR runbooks, and delivered knowledge-transfer sessions on IaC and DR procedures.',
      'Contributing to subscription-level CI/CD workflows and Bicep-based IaC for an Azure landing zone and data platform; planning CI/CD for Azure Databricks, Microsoft Fabric, and Azure AI Foundry.',
      'Deployed and configured Azure AI Foundry models for AI workloads.',
      'Monitored and investigated issues with Azure Monitor, Log Analytics, and Application Insights; wrote SOPs, runbooks, and architecture notes.',
      'Mentored four interns in cloud infrastructure, networking, and security through their transition into full-time roles.',
    ],
  },
  {
    company: 'RCAT',
    role: 'System Administration Intern',
    period: 'Apr 2024 – Oct 2024',
    highlights: [
      'Earned RHCSA and RHCE certifications on the first attempt after full-time, hands-on RHEL 9 lab training with Red Hat instructors.',
      'Practised Linux administration: storage and LVM, networking, users, permissions and SELinux, systemd services, boot process, and troubleshooting.',
      'Built and managed lab environments with Hyper-V virtualization.',
      'Awarded a 100% merit scholarship (INR 59,000) covering training and certification fees.',
    ],
  },
];

export type Project = {
  name: string;
  status: 'live' | 'in progress';
  summary: string;
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    name: 'Portfolio platform (this site)',
    status: 'live',
    summary: 'Static Astro site with a CI/CD pipeline: GitHub Actions build checks with SHA-pinned actions and least-privilege tokens, automatic Vercel deploys with per-PR preview URLs, and hardened security headers. Next: a multi-stage non-root Docker image scanned with Trivy, then AKS with Helm and Argo CD.',
    stack: ['Astro', 'GitHub Actions', 'Vercel', 'Docker', 'AKS'],
    link: 'https://github.com/SakshiPuria/portfolio',
  },
  {
    name: 'TaskFlow',
    status: 'in progress',
    summary: 'Task API (FastAPI + PostgreSQL) used as a hands-on DevOps lab: containerized with multi-stage, non-root images, health and readiness endpoints, and Docker networks and volumes. Heading to AKS with Ingress, probes, autoscaling, and GitOps.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AKS'],
  },
];

// Skills index: proficiency on a 1–5 scale (shown as charts on the site).
// 1 Aware · 2 Learning · 3 Working · 4 Strong · 5 Expert. These are starting
// estimates from the resume: change any number and the charts update.
export type Level = 1 | 2 | 3 | 4 | 5;
export const levelNames = ['', 'Aware', 'Learning', 'Working', 'Strong', 'Expert'] as const;
export const skills: { group: string; short: string; items: { name: string; level: Level }[] }[] = [
  { group: 'Cloud Platforms', short: 'Cloud', items: [
    { name: 'Microsoft Azure', level: 5 }, { name: 'Azure Landing Zones (CAF)', level: 5 }, { name: 'AWS', level: 3 }, { name: 'GCP', level: 2 },
  ] },
  { group: 'Network Security', short: 'Network', items: [
    { name: 'Hub-and-Spoke & VNets', level: 5 }, { name: 'Private Endpoints & DNS', level: 5 }, { name: 'FortiGate', level: 4 }, { name: 'Azure Firewall · App Gateway · Front Door', level: 4 },
  ] },
  { group: 'Identity & Hardening', short: 'Identity', items: [
    { name: 'CIS Baselines & Hardening', level: 5 }, { name: 'Entra ID & RBAC', level: 4 }, { name: 'Key Vault & Secrets', level: 4 }, { name: 'Defender for Cloud', level: 3 },
  ] },
  { group: 'Infrastructure as Code', short: 'IaC', items: [
    { name: 'Terraform', level: 4 }, { name: 'OpenTofu', level: 4 }, { name: 'Bicep & ARM', level: 4 }, { name: 'Ansible', level: 3 },
  ] },
  { group: 'CI/CD & DevSecOps', short: 'DevSecOps', items: [
    { name: 'GitHub Actions', level: 4 }, { name: 'Trivy Scanning', level: 4 }, { name: 'Azure DevOps', level: 3 }, { name: 'Policy-as-Code', level: 3 },
  ] },
  { group: 'Containers', short: 'Containers', items: [
    { name: 'Docker', level: 3 }, { name: 'Kubernetes (AKS)', level: 3 }, { name: 'App Services & Functions', level: 3 },
  ] },
  { group: 'Linux & Scripting', short: 'Linux', items: [
    { name: 'RHEL 9 Administration', level: 5 }, { name: 'Bash', level: 4 }, { name: 'PowerShell', level: 3 }, { name: 'Java', level: 3 }, { name: 'Python', level: 2 },
  ] },
  { group: 'Operations & DR', short: 'Ops & DR', items: [
    { name: 'Azure Monitor & Log Analytics', level: 4 }, { name: 'Site Recovery & DR Drills', level: 4 }, { name: 'Azure Migrate', level: 4 },
  ] },
];

export const certifications = [
  'Red Hat Certified Engineer (RHCE)',
  'Red Hat Certified System Administrator (RHCSA)',
  'Microsoft Azure Fundamentals (AZ-900)',
  'Fortinet NSE 3',
];

export const extras = {
  education: { degree: 'B.Tech, Computer Science and Engineering', period: '2022 – 2026', detail: 'CGPA 8.96 / 10' },
  achievements: ['GEM Award Winner, Xebia', '5-star in Java and Data Structures & Algorithms on HackerRank', '100% merit scholarship, RCAT Red Hat programme'],
  languages: ['English (advanced)', 'Hindi (native)', 'Spanish (basic)'],
};

// ---- Design sections ----

export const stats = [
  { value: 100, suffix: '%', label: 'CIS controls compliant across assessed Azure environments' },
  { value: 4, suffix: '', label: 'Industry certifications: RHCE, RHCSA, AZ-900, NSE 3' },
  { value: 4, suffix: '', label: 'Interns mentored into full-time engineering roles' },
  { value: 2, suffix: '', label: 'Clouds secured at enterprise scale: Azure & AWS' },
];

export type Expertise = { title: string; blurb: string; tools: string[]; icon: 'cloud' | 'shield' | 'code' | 'network' | 'key' | 'pulse' };

export const expertise: Expertise[] = [
  {
    title: 'Cloud Landing Zones',
    blurb: 'Enterprise Azure & AWS foundations: management groups, policy guardrails and subscription design, aligned to CAF and Zero Trust.',
    tools: ['Azure', 'AWS', 'CAF', 'Azure Policy', 'Management Groups'],
    icon: 'cloud',
  },
  {
    title: 'DevSecOps & CI/CD',
    blurb: 'Security shifted left: Trivy scanning in pipelines, SHA-pinned actions, least-privilege tokens and policy-as-code gates.',
    tools: ['GitHub Actions', 'Azure DevOps', 'Trivy', 'Policy-as-Code'],
    icon: 'shield',
  },
  {
    title: 'Infrastructure as Code',
    blurb: 'Repeatable, reviewed infrastructure, from Terraform and OpenTofu modules to Bicep deployments and Ansible configuration.',
    tools: ['Terraform', 'OpenTofu', 'Bicep', 'ARM', 'Ansible'],
    icon: 'code',
  },
  {
    title: 'Network Security',
    blurb: 'Hub-and-spoke segmentation, private endpoints and DNS, firewalls that inspect traffic, and hybrid VPN connectivity.',
    tools: ['Hub-and-Spoke', 'Private Endpoints', 'FortiGate', 'Azure Firewall', 'Front Door'],
    icon: 'network',
  },
  {
    title: 'Identity & Zero Trust',
    blurb: 'Entra ID, RBAC and least privilege, plus CIS-aligned hardening that reached 100% compliance on assessed controls.',
    tools: ['Entra ID', 'RBAC', 'Defender for Cloud', 'CIS Benchmarks', 'Key Vault'],
    icon: 'key',
  },
  {
    title: 'Resilience & Operations',
    blurb: 'Cross-region DR drills, Site Recovery and Backup, observability with Azure Monitor, and runbooks teams can trust.',
    tools: ['Site Recovery', 'Azure Monitor', 'Log Analytics', 'RHEL 9', 'Runbooks'],
    icon: 'pulse',
  },
];

// The stages a change travels through, shown as an animated pipeline.
export const pipeline = [
  { stage: 'Commit', detail: 'Signed, reviewed change in Git' },
  { stage: 'Build', detail: 'Reproducible build on a clean runner' },
  { stage: 'Scan', detail: 'Trivy: image, dependency & IaC scans' },
  { stage: 'Policy', detail: 'Guardrails & CIS baselines enforced' },
  { stage: 'Deploy', detail: 'Same artifact, promoted per environment' },
  { stage: 'Observe', detail: 'Monitor, alert, recover, improve' },
];

export const marquee = ['Azure', 'AWS', 'Terraform', 'OpenTofu', 'Bicep', 'Ansible', 'GitHub Actions', 'Trivy', 'Kubernetes', 'Docker', 'Entra ID', 'FortiGate', 'Zero Trust', 'RHEL 9', 'Azure Monitor', 'Defender for Cloud'];