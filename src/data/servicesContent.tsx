// src/data/servicesContent.ts
export const servicesContent = {
  "satellite-teleport": {
    title: "Satellite Teleport",
    subtitle: "Uplink & downlink, VSAT & satellite services",
    description: `K-NET owns and operates a world-class Satellite Teleport located in Accra, Ghana...`,
    illustration: "/teleportt.jpg",
    features: [
      {
        title: "VSAT Hub Lease (HNO & VNO) Services",
        description: "Leasing of dedicated hub resources for network operators and virtual network operators."
      },
      {
        title: "VSAT Managed Services",
        description: "Comprehensive management of VSAT networks ensuring uptime and performance."
      },
      {
        title: "Space Tracking Station Services",
        description: "Global satellite tracking and telemetry for space communication systems."
      },
      {
        title: "Earth Station Antenna Lease",
        description: "Flexible leasing options for high-performance earth station antennas."
      },
      {
        title: "24/7 Global Network Operations Centre (NOC)",
        description: "Round-the-clock monitoring and support from K-NET’s expert NOC team."
      }
    ],
  },

  "digital-broadcasting": {
    title: "Digital Broadcasting",
    subtitle: "DTT, DTH, and broadcast head-end services",
    description: `K-NET provides comprehensive digital broadcasting solutions...`,
    illustration: "/digitall.jpg",
    features: [
      { title: "DTT and DTH Services", description: "Providing high-quality terrestrial and satellite TV distribution." },
      { title: "Head-End Operations", description: "Managing signal aggregation and content delivery efficiently." },
      { title: "Content Distribution Network (CDN)", description: "Reliable CDN infrastructure for media content delivery." },
      { title: "Satellite & IP Newsgathering", description: "Flexible live broadcast and streaming solutions." },
      { title: "Turnkey Broadcast Solutions", description: "End-to-end digital broadcast setup and operations." },
    ],
  },

  "nsp-isp-vsat": {
    title: "NSP • ISP • VSAT",
    subtitle: "Fiber, internet backbone, and enterprise connectivity",
    description: `K-NET delivers enterprise-grade connectivity solutions...`,
    illustration: "/nspp.jpg",
    features: [
      { title: "Fiber Optic Backbone", description: "Robust fiber network for nationwide connectivity." },
      { title: "Managed MPLS & WAN", description: "Secure, high-performance enterprise networking." },
      { title: "Enterprise Internet", description: "Reliable, scalable, and dedicated internet access." },
      { title: "Seamless Integration with Terrestrial Infrastructure", description: "Smooth hybrid deployments with existing systems." },
      { title: "Fast Deployments for Any Network Size", description: "Quick setup tailored to small, medium, or large networks." },
    ],
  },

  "iot-solutions": {
    title: "IoT Solutions",
    subtitle: "Smart connectivity, devices & cloud-powered IoT",
    description: `K-NET enables IoT solutions with smart connectivity and cloud-powered platforms for enterprise and government applications.`,
    illustration: "/iott.jpg",
    features: [
      { title: "IoT Connectivity", description: "Secure, reliable, and scalable connectivity for IoT devices." },
      { title: "Device Management", description: "Centralized platform for monitoring and updating IoT devices." },
      { title: "Cloud Integration", description: "Seamless data handling and analytics through cloud platforms." },
      { title: "Smart Monitoring Solutions", description: "IoT-based monitoring for energy, agriculture, and logistics." },
    ],
  },

  "rural-telephony": {
    title: "Rural Telephony",
    subtitle: "Expanding coverage to underserved communities",
    description: `K-NET is a pioneer in delivering rural telephony solutions across Ghana and Africa...`,
    illustration: "/rurall.jpg",
    features: [
      { title: "Community Network Deployment", description: "Low-cost and reliable networks for rural communities." },
      { title: "Affordable Access Solutions", description: "Innovative systems that ensure connectivity for all." },
      { title: "Reliable Coverage in Remote Areas", description: "Stable and extensive coverage in hard-to-reach regions." },
    ],
  },

  "solar-power-systems": {
    title: "Solar Power Systems",
    subtitle: "Reliable renewable energy for telecom & enterprise",
    description: `K-NET provides solar energy systems tailored for telecom towers, enterprises, and rural projects...`,
    illustration: "/solarr.jpg",
    features: [
      { title: "Solar Hybrid Power Systems", description: "Efficient hybrid energy solutions for telecom operations." },
      { title: "Green Energy for Telecom", description: "Sustainable and cost-effective power solutions." },
      { title: "Scalable Solutions for Enterprises", description: "Custom-designed systems to match business energy needs." },
    ],
  },

  "cloud-and-hosting": {
    title: "Cloud & Hosting",
    subtitle: "Managed cloud, DR, and data centre services",
    description: `K-NET offers scalable cloud and hosting solutions including managed cloud services, DR, and data centres.`,
    illustration: "/cloud.jpg",
    features: [
      { title: "Managed Cloud Services", description: "Full lifecycle management of your cloud environments." },
      { title: "Disaster Recovery", description: "Robust DR solutions to protect critical infrastructure." },
      { title: "Secure Data Centres", description: "Tier III-level security and operational excellence." },
      { title: "High Availability", description: "Guaranteed uptime and fault-tolerant systems." },
      { title: "Critical Application Support", description: "Specialized support for mission-critical workloads." },
    ],
  },
} as const;

export type ServiceId = keyof typeof servicesContent;
export type ServiceContent = typeof servicesContent[ServiceId];
