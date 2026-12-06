// Tout le contenu du site, en français et en anglais.
// Pour modifier un texte : changer la valeur dans `fr` ET dans `en`.

export type Lang = 'fr' | 'en';

export const links = {
  linkedin: 'https://www.linkedin.com/in/paul-p28535',
  github: 'https://github.com/M50B20',
};

type Spec = { k: string; v: string };
type Project = {
  id: string;
  index: string;
  period: string;
  title: string;
  kicker: string;
  summary: string;
  specs: Spec[];
  points: string[];
  stack: string[];
};

const fr = {
  meta: {
    title: 'Paul PICHON — Administrateur systèmes & réseaux',
    description:
      "Administrateur systèmes & réseaux en alternance chez Alsatis Services. Proxmox, Ceph, Active Directory, Fortinet. Bachelor ASR au CESI.",
  },
  nav: {
    now: 'Aujourd’hui',
    projects: 'Projets',
    path: 'Parcours',
    skills: 'Compétences',
    contact: 'Contact',
    switchLabel: 'English',
    switchShort: 'EN',
  },
  hero: {
    eyebrow: 'Portfolio — 2026',
    role: 'Administrateur systèmes & réseaux',
    sub: 'En alternance chez Alsatis Services · Bachelor ASR au CESI',
    location: 'Foix, Ariège',
    scroll: 'Défiler',
  },
  statement: {
    lines: ['Virtualisation.', 'Réseau.', 'Sécurité.', 'Et du support, tous les jours.'],
    body: "Alternant chez Alsatis Services et en Bachelor ASR au CESI, en route vers le Mastère MICSI. J'administre des infrastructures de production, je dépanne les clients au quotidien et je teste tout le reste sur mes propres labs. Objectif : évoluer vers l'infrastructure et la cybersécurité.",
  },
  figures: {
    title: 'En chiffres',
    items: [
      { value: '16,07', unit: '/20', label: 'Moyenne au BTS CIEL — major de promotion' },
      { value: '8', unit: 'e', label: 'Sur 156 candidats de l’académie de Toulouse' },
      { value: '7', unit: 'nœuds', label: 'Cluster Proxmox monté pour le lab du lycée' },
      { value: '320', unit: 'Go', label: 'De RAM ECC dans ce même cluster' },
    ],
  },
  expand: {
    eyebrow: 'Alsatis Services · 2026',
    title: ['De la maquette', 'à la production.'],
    stack: ['Proxmox VE', 'Ceph', 'Baie SAN', 'ProxCenter', 'Veeam'],
  },
  now: {
    eyebrow: '01 — Aujourd’hui',
    title: 'Alsatis Services',
    lead: "Intégrateur IT et opérateur télécom en Ariège. J'y suis entré en CDD à l'été 2026, j'y suis aujourd'hui en alternance.",
    role: 'Alternant administrateur systèmes & réseaux',
    period: 'Oct. 2026 — aujourd’hui',
    cards: [
      {
        tag: 'Virtualisation',
        title: 'Cluster Proxmox VE en production',
        text: 'Mise en production d’un cluster Proxmox VE en haute disponibilité sur serveurs Dell PowerEdge.',
      },
      {
        tag: 'Stockage',
        title: 'Ceph et baie SAN',
        text: 'Stockage distribué Ceph et intégration d’une baie SAN pour les VM.',
      },
      {
        tag: 'Gestion',
        title: 'ProxCenter',
        text: 'Gestion centralisée des clusters et migration des VM depuis VMware avec l’assistant de ProxCenter.',
      },
      {
        tag: 'Sauvegarde',
        title: 'Veeam',
        text: 'Sauvegarde et restauration des VM migrées.',
      },
      {
        tag: 'Exploitation',
        title: 'Support N1 / N2 / N3',
        text: 'Gestion des incidents, configuration et déploiement de serveurs, interventions chez les clients.',
      },
      {
        tag: 'Automatisation',
        title: 'Outils maison',
        text: 'Petites applications et scripts avec interface graphique pour automatiser les tâches répétitives, surtout sur Active Directory.',
      },
    ],
  },
  projects: {
    eyebrow: '02 — Projets',
    title: 'Ce que j’ai construit',
    specsLabel: 'Données techniques',
    list: [
      {
        id: 'mirepoix',
        index: '01',
        period: 'Avr. — juin 2026',
        title: 'Cluster Proxmox HA',
        kicker: 'Lab du lycée de Mirepoix',
        summary:
          "Un cluster hyperconvergé monté de ma propre initiative, sur du matériel reconditionné, et documenté pour les promotions suivantes du BTS CIEL.",
        specs: [
          { k: 'Nœuds', v: '7' },
          { k: 'Cœurs', v: '128' },
          { k: 'RAM ECC', v: '320 Go' },
          { k: 'Hyperviseur', v: 'Proxmox VE HA' },
        ],
        points: [
          'Dell PowerEdge R610 et HP ProLiant DL380 G7 passés en bi-processeur, cluster parti de 4 nœuds puis étendu',
          'Haute disponibilité, réplication et interconnexion redondante des nœuds',
          'Switchs Allied Telesis stackés, flux isolés par VLAN (management / data)',
          'SSD dédiés à l’OS, RAID 5 matériel sur HDD SAS pour les données',
          'Daemon Python (systemd) qui pilote la ventilation des châssis via IPMI selon les températures',
        ],
        stack: ['Proxmox VE', 'IPMI', 'Python', 'VLAN', 'RAID'],
      },
      {
        id: 'ecomouv',
        index: '02',
        period: 'Févr. — juin 2026',
        title: 'Télémétrie temps réel',
        kicker: 'Projet de BTS · Ecomouv09',
        summary:
          "L'infrastructure d'un système de télémétrie pour un véhicule électrique de compétition : ingérer les données capteurs et les afficher en moins de 2 secondes, via un lien 4G instable.",
        specs: [
          { k: 'Latence cible', v: '< 2 s' },
          { k: 'Nœuds Proxmox', v: '3' },
          { k: 'Ports ouverts', v: '0' },
          { k: 'Rétablissement', v: '15 min' },
        ],
        points: [
          'Cluster Proxmox VE de 3 nœuds avec réplication ZFS et quorum',
          'Exposition via Cloudflare Tunnel, sans aucun port entrant ouvert',
          'Cisco Catalyst 2960-S et routeur RV320 en Dual WAN failover',
          'API FastAPI conteneurisée, cache Redis, écritures asynchrones vers MariaDB',
          'Supervision Zabbix avec alertes Telegram par hystérésis',
          'Le jour de la soutenance : panne du routeur 4G et coupure électrique, service rétabli en 15 minutes devant le jury',
        ],
        stack: ['Proxmox', 'ZFS', 'Cloudflare', 'Cisco', 'Docker', 'Zabbix'],
      },
      {
        id: 'zerotrust',
        index: '03',
        period: 'Oct. 2025 — avr. 2026',
        title: 'Infrastructure Zero Trust',
        kicker: 'Architecture système & sécurité',
        summary:
          "Une infrastructure d'entreprise virtualisée, pensée sécurité dès la conception : segmentation stricte, identité centralisée et défense active.",
        specs: [
          { k: 'Zones', v: 'LAN · DMZ ×2' },
          { k: 'Filtrage', v: 'Deny by default' },
          { k: 'Annuaire', v: 'AD · WS 2025' },
          { k: 'Accès distant', v: 'WireGuard' },
        ],
        points: [
          'Cloisonnement par VLAN (LAN, DMZ proxy, DMZ web) et filtrage pfSense',
          'Active Directory et GPO sur Windows Server 2025, LAPS pour les comptes admin locaux',
          'PKI d’entreprise AD CS : certificats wildcard, HTTPS sur tous les flux internes',
          'CrowdSec sur le reverse proxy pour bannir les IP malveillantes au niveau du pare-feu',
          'Services conteneurisés (Nginx, Vaultwarden) via Docker et Portainer, supervision Wazuh',
        ],
        stack: ['pfSense', 'Active Directory', 'AD CS', 'WireGuard', 'CrowdSec', 'Wazuh'],
      },
      {
        id: 'homelab',
        index: '04',
        period: 'Depuis mars 2025',
        title: 'Homelab',
        kicker: 'Virtualisation, auto-hébergement, labos',
        summary:
          "Mon infrastructure personnelle, pour éprouver en conditions réelles ce que j'utilise en cours et au travail.",
        specs: [
          { k: 'Serveur', v: 'PowerEdge R610' },
          { k: 'Hyperviseur', v: 'Proxmox VE' },
          { k: 'Sauvegarde', v: 'Proxmox Backup' },
          { k: 'Services h24', v: 'OptiPlex Micro' },
        ],
        points: [
          'Services en conteneurs LXC et Docker : Vaultwarden, Nginx Proxy Manager, Bookstack, Jellyfin, supervision Beszel',
          'Labos : architecture Zero Trust, SIEM/XDR Wazuh, Active Directory et PKI',
          'Routage MikroTik CHR et pfSense',
          'Tenant Entra ID de test pour les labos Microsoft',
        ],
        stack: ['Proxmox', 'PBS', 'LXC', 'Docker', 'MikroTik', 'Entra ID'],
      },
    ] as Project[],
  },
  path: {
    eyebrow: '03 — Parcours',
    title: 'Le chemin jusqu’ici',
    items: [
      {
        when: '2026 — 2027',
        what: 'Bachelor Administrateur Systèmes et Réseaux',
        where: 'CESI · Labège',
        note: 'En alternance, puis Mastère MICSI (Bac+5).',
        type: 'edu',
      },
      {
        when: 'Oct. 2026 — aujourd’hui',
        what: 'Alternant administrateur systèmes & réseaux',
        where: 'Alsatis Services · Verniolle',
        note: 'Cluster Proxmox / Ceph en production, support N1 à N3, automatisation Active Directory.',
        type: 'work',
      },
      {
        when: 'Juil. — sept. 2026',
        what: 'Technicien informatique (CDD)',
        where: 'Alsatis Services · Verniolle',
        note: 'Support N1 à N3, interventions sur site, HaloPSA et NinjaOne, FortiGate, relations avec les opérateurs d’infrastructure.',
        type: 'work',
      },
      {
        when: '2024 — 2026',
        what: 'BTS CIEL, option Informatique et réseaux',
        where: 'Lycée de Mirepoix',
        note: 'Major de promotion, 16,07/20 de moyenne, 18,5/20 au projet de fin d’études.',
        type: 'edu',
      },
      {
        when: 'Mai — juil. 2025',
        what: 'Stagiaire au service informatique',
        where: 'Ville de Foix',
        note: 'Outil d’administration Active Directory en PowerShell, maquette Zabbix, migration du parc vers Windows 11, notifications GLPI.',
        type: 'work',
      },
      {
        when: '2021 — 2024',
        what: 'Baccalauréat général, spécialités Maths et NSI',
        where: 'Lycée Gabriel Fauré · Foix',
        note: '',
        type: 'edu',
      },
    ],
  },
  skills: {
    eyebrow: '04 — Compétences',
    title: 'Socle technique',
    groups: [
      {
        name: 'Systèmes & virtualisation',
        items: ['Proxmox VE', 'Ceph', 'VMware vSphere', 'KVM', 'Windows Server', 'Active Directory', 'Linux Debian / Ubuntu', 'Docker / LXC'],
      },
      {
        name: 'Réseau & sécurité',
        items: ['VLAN & routage', 'Fortinet FortiGate', 'pfSense', 'Cisco', 'MikroTik', 'WireGuard', 'Cloudflare Zero Trust', 'AD CS / PKI'],
      },
      {
        name: 'Sauvegarde & supervision',
        items: ['Veeam', 'Proxmox Backup Server', 'Zabbix', 'Wazuh', 'Baie SAN'],
      },
      {
        name: 'Automatisation & outils',
        items: ['PowerShell', 'Bash', 'Python', 'NinjaOne', 'HaloPSA', 'GLPI', 'Microsoft 365'],
      },
    ],
    certsTitle: 'Certifications',
    certs: [
      { name: 'Fortinet Certified Associate Cybersecurity', org: 'Fortinet', year: '2026' },
      { name: 'Fortinet FortiGate 7.6 Operator', org: 'Fortinet', year: '2026' },
      { name: 'Fortinet Certified Fundamentals Cybersecurity', org: 'Fortinet', year: '2026' },
      { name: 'PCEP — Certified Entry-Level Python Programmer', org: 'Python Institute', year: '2025' },
      { name: 'Networking Basics · Operating Systems Basics · Linux Unhatched', org: 'Cisco NetAcad', year: '2025' },
      { name: 'Python Essentials 1 · Introduction to IoT · Hardware Basics', org: 'Cisco NetAcad', year: '2025' },
    ],
  },
  contact: {
    eyebrow: '05 — Contact',
    title: 'On en parle ?',
    text: 'Le plus simple pour me joindre, c’est LinkedIn. Mes projets et scripts sont sur GitHub.',
  },
  footer: {
    built: 'Site statique fait avec Astro et GSAP, hébergé sur GitHub Pages.',
    top: 'Haut de page',
  },
};

const en: typeof fr = {
  meta: {
    title: 'Paul PICHON — Systems & Network Administrator',
    description:
      'Work-study systems & network administrator at Alsatis Services. Proxmox, Ceph, Active Directory, Fortinet. Bachelor’s degree at CESI.',
  },
  nav: {
    now: 'Today',
    projects: 'Projects',
    path: 'Background',
    skills: 'Skills',
    contact: 'Contact',
    switchLabel: 'Français',
    switchShort: 'FR',
  },
  hero: {
    eyebrow: 'Portfolio — 2026',
    role: 'Systems & Network Administrator',
    sub: 'Work-study at Alsatis Services · Bachelor’s degree at CESI',
    location: 'Foix, France',
    scroll: 'Scroll',
  },
  statement: {
    lines: ['Virtualization.', 'Networking.', 'Security.', 'And support, every single day.'],
    body: "Work-study student at Alsatis Services and in a Systems & Network Administration bachelor's at CESI, heading for a master's in IT security. I run production infrastructure, help customers every day, and test everything else in my own labs. Goal: grow into infrastructure and cybersecurity.",
  },
  figures: {
    title: 'By the numbers',
    items: [
      { value: '16.07', unit: '/20', label: 'Final grade, IT & networks associate degree — top of class' },
      { value: '8', unit: 'th', label: 'Out of 156 candidates in the Toulouse region' },
      { value: '7', unit: 'nodes', label: 'Proxmox cluster built for my school’s lab' },
      { value: '320', unit: 'GB', label: 'Of ECC RAM in that same cluster' },
    ],
  },
  expand: {
    eyebrow: 'Alsatis Services · 2026',
    title: ['From the lab', 'to production.'],
    stack: ['Proxmox VE', 'Ceph', 'SAN array', 'ProxCenter', 'Veeam'],
  },
  now: {
    eyebrow: '01 — Today',
    title: 'Alsatis Services',
    lead: 'IT integrator and telecom operator in the Ariège region of France. I joined on a summer contract in 2026 and stayed on as a work-study administrator.',
    role: 'Work-study systems & network administrator',
    period: 'Oct. 2026 — present',
    cards: [
      {
        tag: 'Virtualization',
        title: 'Proxmox VE cluster in production',
        text: 'Brought a highly available Proxmox VE cluster on Dell PowerEdge servers into production.',
      },
      {
        tag: 'Storage',
        title: 'Ceph and SAN array',
        text: 'Ceph distributed storage and a SAN array integrated for the VMs.',
      },
      {
        tag: 'Management',
        title: 'ProxCenter',
        text: 'Centralized cluster management, and VM migration from VMware using the ProxCenter migration assistant.',
      },
      {
        tag: 'Backup',
        title: 'Veeam',
        text: 'Backup and restore of the migrated VMs.',
      },
      {
        tag: 'Operations',
        title: 'Tier 1 / 2 / 3 support',
        text: 'Incident management, server setup and deployment, on-site customer visits.',
      },
      {
        tag: 'Automation',
        title: 'In-house tools',
        text: 'Small GUI apps and scripts that automate repetitive tasks, mostly around Active Directory.',
      },
    ],
  },
  projects: {
    eyebrow: '02 — Projects',
    title: 'Things I built',
    specsLabel: 'Technical data',
    list: [
      {
        id: 'mirepoix',
        index: '01',
        period: 'Apr. — Jun. 2026',
        title: 'Proxmox HA cluster',
        kicker: 'Mirepoix high school lab',
        summary:
          'A hyperconverged cluster I built on my own initiative from refurbished hardware, documented for the next classes of students.',
        specs: [
          { k: 'Nodes', v: '7' },
          { k: 'Cores', v: '128' },
          { k: 'ECC RAM', v: '320 GB' },
          { k: 'Hypervisor', v: 'Proxmox VE HA' },
        ],
        points: [
          'Dell PowerEdge R610 and HP ProLiant DL380 G7 upgraded to dual CPU; started with 4 nodes, then extended',
          'High availability, replication and redundant node interconnects',
          'Stacked Allied Telesis switches, traffic isolated by VLAN (management / data)',
          'Dedicated SSDs for the OS, hardware RAID 5 on SAS drives for data',
          'Python daemon (systemd) driving chassis fans over IPMI based on temperatures',
        ],
        stack: ['Proxmox VE', 'IPMI', 'Python', 'VLAN', 'RAID'],
      },
      {
        id: 'ecomouv',
        index: '02',
        period: 'Feb. — Jun. 2026',
        title: 'Real-time telemetry',
        kicker: 'Final-year project · Ecomouv09',
        summary:
          'Infrastructure for a telemetry system on a competition electric vehicle: ingest sensor data and display it in under 2 seconds over an unstable 4G link.',
        specs: [
          { k: 'Target latency', v: '< 2 s' },
          { k: 'Proxmox nodes', v: '3' },
          { k: 'Open ports', v: '0' },
          { k: 'Recovery', v: '15 min' },
        ],
        points: [
          '3-node Proxmox VE cluster with ZFS replication and quorum',
          'Exposed through Cloudflare Tunnel, with no inbound port open',
          'Cisco Catalyst 2960-S and RV320 router with dual WAN failover',
          'Containerized FastAPI, Redis cache, asynchronous writes to MariaDB',
          'Zabbix monitoring with hysteresis-based Telegram alerts',
          'Exam day: the 4G router failed and the power went out; service restored in 15 minutes in front of the jury',
        ],
        stack: ['Proxmox', 'ZFS', 'Cloudflare', 'Cisco', 'Docker', 'Zabbix'],
      },
      {
        id: 'zerotrust',
        index: '03',
        period: 'Oct. 2025 — Apr. 2026',
        title: 'Zero Trust infrastructure',
        kicker: 'Systems & security architecture',
        summary:
          'A virtualized enterprise infrastructure designed with security first: strict segmentation, centralized identity and active defense.',
        specs: [
          { k: 'Zones', v: 'LAN · DMZ ×2' },
          { k: 'Filtering', v: 'Deny by default' },
          { k: 'Directory', v: 'AD · WS 2025' },
          { k: 'Remote access', v: 'WireGuard' },
        ],
        points: [
          'VLAN segmentation (LAN, proxy DMZ, web DMZ) and pfSense filtering',
          'Active Directory and GPOs on Windows Server 2025, LAPS for local admin accounts',
          'AD CS enterprise PKI: wildcard certificates, HTTPS on every internal flow',
          'CrowdSec on the reverse proxy to ban malicious IPs at the firewall',
          'Containerized services (Nginx, Vaultwarden) with Docker and Portainer, Wazuh monitoring',
        ],
        stack: ['pfSense', 'Active Directory', 'AD CS', 'WireGuard', 'CrowdSec', 'Wazuh'],
      },
      {
        id: 'homelab',
        index: '04',
        period: 'Since Mar. 2025',
        title: 'Homelab',
        kicker: 'Virtualization, self-hosting, labs',
        summary:
          'My personal infrastructure, to test for real what I use at school and at work.',
        specs: [
          { k: 'Server', v: 'PowerEdge R610' },
          { k: 'Hypervisor', v: 'Proxmox VE' },
          { k: 'Backup', v: 'Proxmox Backup' },
          { k: '24/7 services', v: 'OptiPlex Micro' },
        ],
        points: [
          'LXC and Docker services: Vaultwarden, Nginx Proxy Manager, Bookstack, Jellyfin, Beszel monitoring',
          'Labs: Zero Trust architecture, Wazuh SIEM/XDR, Active Directory and PKI',
          'MikroTik CHR and pfSense routing',
          'Test Entra ID tenant for Microsoft labs',
        ],
        stack: ['Proxmox', 'PBS', 'LXC', 'Docker', 'MikroTik', 'Entra ID'],
      },
    ],
  },
  path: {
    eyebrow: '03 — Background',
    title: 'How I got here',
    items: [
      {
        when: '2026 — 2027',
        what: 'Bachelor’s in Systems & Network Administration',
        where: 'CESI · Labège',
        note: 'Work-study, followed by a master’s in IT security (MICSI).',
        type: 'edu',
      },
      {
        when: 'Oct. 2026 — present',
        what: 'Work-study systems & network administrator',
        where: 'Alsatis Services · Verniolle',
        note: 'Proxmox / Ceph cluster in production, tier 1 to 3 support, Active Directory automation.',
        type: 'work',
      },
      {
        when: 'Jul. — Sep. 2026',
        what: 'IT technician (fixed-term)',
        where: 'Alsatis Services · Verniolle',
        note: 'Tier 1 to 3 support, on-site visits, HaloPSA and NinjaOne, FortiGate, relations with infrastructure operators.',
        type: 'work',
      },
      {
        when: '2024 — 2026',
        what: 'BTS CIEL — IT & networks associate degree',
        where: 'Mirepoix high school',
        note: 'Top of class, 16.07/20 average, 18.5/20 on the final project.',
        type: 'edu',
      },
      {
        when: 'May — Jul. 2025',
        what: 'IT department intern',
        where: 'City of Foix',
        note: 'PowerShell Active Directory admin tool, Zabbix test lab, Windows 11 rollout, GLPI notifications.',
        type: 'work',
      },
      {
        when: '2021 — 2024',
        what: 'French baccalaureate, Maths and Computer Science',
        where: 'Gabriel Fauré high school · Foix',
        note: '',
        type: 'edu',
      },
    ],
  },
  skills: {
    eyebrow: '04 — Skills',
    title: 'Technical foundation',
    groups: [
      {
        name: 'Systems & virtualization',
        items: ['Proxmox VE', 'Ceph', 'VMware vSphere', 'KVM', 'Windows Server', 'Active Directory', 'Linux Debian / Ubuntu', 'Docker / LXC'],
      },
      {
        name: 'Network & security',
        items: ['VLAN & routing', 'Fortinet FortiGate', 'pfSense', 'Cisco', 'MikroTik', 'WireGuard', 'Cloudflare Zero Trust', 'AD CS / PKI'],
      },
      {
        name: 'Backup & monitoring',
        items: ['Veeam', 'Proxmox Backup Server', 'Zabbix', 'Wazuh', 'SAN storage'],
      },
      {
        name: 'Automation & tools',
        items: ['PowerShell', 'Bash', 'Python', 'NinjaOne', 'HaloPSA', 'GLPI', 'Microsoft 365'],
      },
    ],
    certsTitle: 'Certifications',
    certs: fr.skills.certs,
  },
  contact: {
    eyebrow: '05 — Contact',
    title: 'Let’s talk.',
    text: 'The easiest way to reach me is LinkedIn. My projects and scripts live on GitHub.',
  },
  footer: {
    built: 'Static site built with Astro and GSAP, hosted on GitHub Pages.',
    top: 'Back to top',
  },
};

export const content = { fr, en };
export type Content = typeof fr;
