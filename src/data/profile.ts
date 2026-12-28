// Single source of truth for site content. Edit this file to update the site.

export const profile = {
  name: 'Sakshi Puria',
  title: 'Cloud & DevOps Engineer',
  tagline: 'I build secure, automated Azure and AWS infrastructure: landing zones, networking, and Infrastructure-as-Code.',
  location: 'Jaipur, India',
  email: 'beansproutping@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sakshi-p-858562289',
  github: 'https://github.com/SakshiPuria',
  about: [
    'I am a Cloud Engineer at Xebia, working with global customers on Azure Landing Zones, AWS-to-Azure migrations, and security hardening of enterprise cloud environments.',
    'My day-to-day is Terraform, OpenTofu, and GitHub Actions; hub-and-spoke networking with Private Endpoints and FortiGate; and identity, policy, and CIS-aligned security baselines. I enjoy turning manual infrastructure work into repeatable, reviewed code.',
    'Right now I am deepening my container and platform skills: Docker, Kubernetes on AKS, and GitOps. This site is built and deployed with that same pipeline.',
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

export const skills: { group: string; items: string[] }[] = [
  { group: 'Cloud & Landing Zones', items: ['Azure', 'AWS', 'GCP (working knowledge)', 'Azure Landing Zones (CAF)', 'Management Groups', 'Azure Policy', 'Azure Migrate', 'Azure Site Recovery', 'Azure Backup', 'Key Vault'] },
  { group: 'Infrastructure as Code & CI/CD', items: ['Terraform', 'OpenTofu', 'Bicep', 'ARM', 'Ansible', 'GitHub Actions', 'Azure DevOps', 'PowerShell', 'Azure CLI'] },
  { group: 'Networking', items: ['TCP/IP & Subnetting', 'Hub-and-Spoke', 'Private Endpoints', 'Private DNS', 'VPN Gateway', 'Azure Firewall', 'FortiGate', 'Application Gateway', 'Front Door'] },
  { group: 'Security & Identity', items: ['Microsoft Entra ID', 'RBAC', 'Defender for Cloud', 'CIS Baselines', 'Zero Trust', 'Trivy'] },
  { group: 'Containers & Platforms', items: ['Docker', 'Kubernetes (AKS)', 'App Services', 'Azure Functions', 'Azure AI Foundry', 'Databricks', 'Microsoft Fabric'] },
  { group: 'Programming & Scripting', items: ['Java', 'Python', 'Bash', 'PowerShell', 'Git'] },
  { group: 'Operations', items: ['Linux (RHEL 9)', 'Windows Server', 'Azure Monitor', 'Log Analytics', 'Application Insights'] },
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
