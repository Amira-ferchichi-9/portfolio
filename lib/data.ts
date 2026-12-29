export const PROJECTS = [
 {
  "id": "sdwan",
  "title": "Intelligent SD-WAN",
  "subtitle": "AI anomaly detection for multi-site networks",
  "description": "A multi-site SD-WAN lab in EVE-NG with GRE tunnels over two WAN paths and a Python controller. Path selection is currently reachability-based. Real-time integration of the AI detectors is the next objective.",
  "proofPoints": [
   "Three detection levels: thresholds, EWMA, Isolation Forest",
   "Latency and loss monitoring in InfluxDB and Grafana",
   "Reachability-based path selection"
  ],
  "tech": "Python, EVE-NG, VMware, Linux, GRE, InfluxDB, Grafana",
  "tags": [
   "SD-WAN",
   "Networking",
   "Anomaly Detection"
  ],
  "github": "https://github.com/Amira-ferchichi-9/Reseau-multi-sites-SD-WAN",
  "links": [
   {
    "label": "View Source",
    "href": "https://github.com/Amira-ferchichi-9/Reseau-multi-sites-SD-WAN"
   }
  ],
  "images": [
   "/assets/sdwan/topology.png",
   "/assets/sdwan/status.png",
   "/assets/sdwan/traffic.png"
  ],
  "imageAlts": [
   "SD-WAN topology in EVE-NG",
   "Grafana tunnel status, active path, latency and jitter",
   "Grafana packet loss and throughput"
  ],
  "metric": "3 anomaly detection levels"
 },
 {
  "id": "threatintel",
  "title": "ThreatIntel",
  "subtitle": "Multi-agent email threat detection",
  "description": "An engineering project that detects phishing and business email compromise. Five agents check authentication, URLs, language and attachments, then score each email as Safe, Suspicious or Dangerous.",
  "proofPoints": [
   "SPF, DKIM and DMARC analysis",
   "VirusTotal URL reputation",
   "DistilBERT and RoBERTa language analysis",
   "Random Forest and XGBoost scoring"
  ],
  "tech": "Python, PyTorch, RoBERTa, DistilBERT, XGBoost, Redis, Azure, GCP",
  "tags": [
   "Multi-Agent",
   "Email Security",
   "NLP"
  ],
  "github": "https://github.com/Amira-ferchichi-9/Threatintel-project",
  "links": [
   {
    "label": "View Source",
    "href": "https://github.com/Amira-ferchichi-9/Threatintel-project"
   }
  ],
  "images": [
   "/assets/threatintel/dashboard.png",
   "/assets/threatintel/pipeline.png",
   "/assets/threatintel/activity.png",
   "/assets/threatintel/fusion.png",
   "/assets/threatintel/auth.png",
   "/assets/threatintel/url.png",
   "/assets/threatintel/nlp.png"
  ],
  "imageAlts": [
   "ThreatIntel dashboard",
   "Multi-agent architecture",
   "Recent email verdicts",
   "Score fusion simulator",
   "Authentication agent scoring",
   "URL agent scoring",
   "NLP agent scoring"
  ],
  "metric": "Validated on 4 test scenarios · cached verdicts from 2.3 s to 15 ms"
 },
 {
  "id": "hids",
  "title": "HIDS / NIDS Monitoring",
  "subtitle": "Segmented security lab in GNS3, team project",
  "description": "A team project with Louay Hammoudi and Mariem Trigui: a segmented GNS3 network with a pfSense firewall, Suricata, Wazuh and Zabbix. Interfaces and external connectivity are documented. End-to-end alert correlation and monitoring are still being validated.",
  "proofPoints": [
   "pfSense zones for LAN, DMZ, management and transit",
   "Custom Suricata rules for ICMP and SYN scan detection",
   "Wazuh collection of Suricata logs (correlation to confirm)",
   "Zabbix and SNMP monitoring (measurements to collect)"
  ],
  "tech": "GNS3, VirtualBox, pfSense, Suricata, Wazuh, Zabbix, OSPF, Docker",
  "tags": [
   "HIDS",
   "NIDS",
   "Blue Team"
  ],
  "github": "https://github.com/Amira-ferchichi-9/hids-nids-project",
  "links": [
   {
    "label": "View Source",
    "href": "https://github.com/Amira-ferchichi-9/hids-nids-project"
   }
  ],
  "images": [
   "/assets/hids/design.png",
   "/assets/hids/zones.png",
   "/assets/hids/pfsense.png",
   "/assets/hids/ping.png"
  ],
  "imageAlts": [
   "Target HIDS/NIDS architecture (design)",
   "Network zones and security design",
   "pfSense interface assignment",
   "ICMP test from pfSense"
  ],
  "metric": "3 of 3 ICMP replies on the tested external path"
 }
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);
export const SECONDARY_PROJECTS = PROJECTS.slice(3);


export const BUILDING = [
 {
  "id": "oit",
  "status": "Jun to Aug 2026",
  "title": "OIT, Security team",
  "description": "Integrated SAST into GitLab merge requests, ran STRIDE threat analysis and worked on Traefik and Spring Boot hardening.",
  "tags": [
   "SAST",
   "STRIDE",
   "Hardening"
  ],
  "steps": [
   "SCAN",
   "MODEL",
   "FIX"
  ]
 },
 {
  "id": "layla",
  "status": "Jul to Sep 2026",
  "title": "Quality Layla",
  "description": "Helped digitize the company's product catalogue using AI tools.",
  "tags": [
   "AI",
   "Automation"
  ],
  "steps": [
   "DATA",
   "TRANSLATE",
   "EXPORT"
  ]
 },
 {
  "id": "ttei",
  "status": "Jun to Jul 2025",
  "title": "TTEI, One Tech Group",
  "description": "Built a virtual Wi-Fi lab with a Cisco vWLC, CAPWAP access points and Wazuh monitoring.",
  "tags": [
   "Cisco",
   "VMware",
   "Wazuh"
  ],
  "steps": [
   "DEPLOY",
   "CONNECT",
   "MONITOR"
  ]
 },
 {
  "id": "je",
  "status": "2024 to 2026",
  "title": "ENIT Junior Entreprise",
  "description": "Marketing Manager: digital communication strategy, content and partner coordination.",
  "tags": [
   "Leadership",
   "Marketing"
  ],
  "steps": [
   "PLAN",
   "CREATE",
   "SHARE"
  ]
 },
 {
  "id": "edu",
  "status": "Graduating 2027",
  "title": "ENIT, Université de Tunis El Manar",
  "description": "Engineering degree in telecommunications, plus a Master of Research in Communication Systems (SysCom) since 2026.",
  "tags": [
   "Telecom",
   "Research"
  ],
  "steps": [
   "PREPA",
   "ENIT",
   "SYSCOM"
  ]
 },
 {"id": "certs", "status": "Certifications", "title": "Certifications and languages", "description": "CCEP (Red Team Leaders), CCNA: Introduction to Networks, Efficient LLM Customization (NVIDIA), Hashgraph Developer and Advanced WordPress. French B2, English B2, Spanish A2.", "tags": ["Security", "Networking", "AI"], "steps": ["LEARN", "PRACTICE", "CERTIFY"]}
] as const;

export type BuildingItem = (typeof BUILDING)[number];
