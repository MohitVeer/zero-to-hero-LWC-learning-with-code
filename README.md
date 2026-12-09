# Zero to Hero LWC

A hands-on Salesforce development repository covering Lightning Web Components (LWC), Apex integration, component communication, Salesforce UI APIs, and practical frontend patterns.

## Topics Covered

- **LWC Fundamentals:** component structure, lifecycle hooks, rendering, iteration, reusable components, slots, and styling.
- **Component Communication:** parent-to-child, child-to-parent, Lightning Message Service, and Aura-LWC communication.
- **Apex Integration:** wired and imperative Apex calls, parameters, and server-side data operations.
- **Lightning Data Service & UI API:** record forms, record operations, object metadata, picklists, and data retrieval.
- **Navigation & Workspace APIs:** page references, record navigation, console tabs, and subtabs.
- **UI & Visualization:** SLDS, design tokens, dynamic styling, modals, notifications, Chart.js, and maps.
- **Data & Documents:** CSV handling and PDF generation.
- **Testing & Code Quality:** Jest, ESLint, Prettier, and Salesforce DX workflows.

## Tech Stack

Salesforce LWC · Apex · JavaScript (ES6+) · HTML · CSS · SLDS · Lightning Message Service · Lightning Data Service · Salesforce UI API · Salesforce DX · Jest · ESLint · Prettier

## Getting Started

### Prerequisites

- Salesforce CLI
- Visual Studio Code with Salesforce Extension Pack
- Node.js and npm
- Access to a Salesforce org or a configured scratch org

### Setup

```bash
git clone https://github.com/MohitVeer/zero-to-hero-LWC-learning-with-code.git
cd zero-to-hero-LWC-learning-with-code
npm install
```

Authorize a Salesforce org:

```bash
sf org login web --alias my-org
```

Deploy the project:

```bash
sf project deploy start --target-org my-org
```

Run unit tests:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

## Project Structure

```text
force-app/
└── main/
    └── default/
        ├── aura/
        ├── classes/
        ├── lwc/
        ├── messageChannels/
        └── pages/
config/
manifest/
scripts/
package.json
sfdx-project.json
```

The `lwc/` directory contains individual learning examples. Each component is organized in its own folder with its HTML, JavaScript, metadata, optional CSS, and tests where applicable.

## Learning & Contributions

This repository is maintained as an independent learning project. Explore the component examples, adapt them in a Salesforce practice org, and use them as a reference when building your own solutions.

Issues and constructive suggestions are welcome.

## Author

**Mohit Rajput**  
Salesforce Developer

- GitHub: [@MohitVeer](https://github.com/MohitVeer)
- Portfolio: [mohitveer.netlify.app](https://mohitveer.netlify.app)

---

This project is for learning and demonstration purposes.