/*
  ============================================================
  PROJECTS DATA
  ============================================================
  To add a new project, copy one block below (from the opening
  "{" to the closing "}," ) and fill in your own details.
  Order in this list = order shown on the Projects page.

  Fields:
    name     - project title, shown in green
    perm     - leave as "-rwxr-xr-x" unless you want to change it
    size     - a rough "weight" label, e.g. "12K", "8K" (just for flavor)
    date     - term/date you did it, e.g. "2026-01"
    course   - the module/category, shown as a comment
    desc     - one or two sentence description
    stack    - array of tech/tool strings
    link     - repo or demo URL
  ============================================================
*/

const PROJECTS = [
  {
    name: "autonomous-braking-system",
    perm: "-rwxr-xr-x",
    size: "14K",
    date: "2026-01",
    course: "Artificial Intelligence",
    desc: "AI-based decision-making system using fuzzy logic to simulate human-like braking behaviour. Designed linguistic variables, membership functions, and rule-based inference, then simulated non-linear control behaviour for safety-critical scenarios.",
    stack: ["MATLAB", "Fuzzy Logic", "Rule-Based Systems", "Non-linear Control"],
    link: "https://github.com/mir4ndia"
  },
  {
    name: "ktmb-route-planner",
    perm: "-rwxr-xr-x",
    size: "9K",
    date: "2025-11",
    course: "Algorithms & Data Structures",
    desc: "Graph-based route planner simulating the KTMB train network. Implements Breadth-First Search to compute shortest paths between stations, backed by adjacency lists, hash maps, queues and stacks, with Big-O analysis of efficiency and scalability.",
    stack: ["C++", "BFS", "Queue", "Stack", "Hash Map", "Big-O Analysis"],
    link: "https://github.com/mir4ndia"
  },
  {
    name: "enterprise-network-selection",
    perm: "-rwxr-xr-x",
    size: "11K",
    date: "2025-10",
    course: "Data Communication Networks",
    desc: "Multi-branch enterprise network topology connecting HQ and regional offices in Huawei eNSP. Configured OSPF for dynamic routing, VLAN segmentation and DHCP for department isolation, and validated services with ping, tracert, and nslookup.",
    stack: ["Huawei eNSP", "Wireshark", "OSPF", "DHCP", "IPv4"],
    link: "https://github.com/mir4ndia"
  },
  {
    name: "weather-data-analysis-system",
    perm: "-rwxr-xr-x",
    size: "7K",
    date: "2025-06",
    course: "Structured Programming",
    desc: "File-handling system that reads raw weather data and generates analytical reports, using structs, vectors and maps to calculate average temperatures, total rainfall, and year-to-year climate changes.",
    stack: ["C++", "File I/O", "vector", "map"],
    link: "https://github.com/mir4ndia"
  },
  {
    name: "anomaly-detection",
    perm: "-rwxr-xr-x",
    size: "6K",
    date: "2025-05",
    course: "Data Science",
    desc: "Statistical anomaly detection over ecosystem datasets using the Adjusted Boxplot method in R, identifying skewed distributions and outliers to improve the reliability of environmental insights.",
    stack: ["RStudio", "Statistical Analysis", "Outlier Detection"],
    link: "https://github.com/mir4ndia"
  }
];
