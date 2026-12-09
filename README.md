# Zero to Hero LWC

A hands-on Salesforce development repository with practical Lightning Web Components examples, Apex integration, component communication, Salesforce UI APIs, and frontend patterns.

## What You'll Find

- **LWC fundamentals:** component structure, lifecycle hooks, rendering, iteration, reusable components, slots, and styling.
- **Component communication:** parent-to-child, child-to-parent, Lightning Message Service, and Aura-LWC communication.
- **Apex integration:** wired and imperative Apex, parameters, and server-side operations.
- **Lightning Data Service & UI API:** record forms and operations, object metadata, picklists, and data retrieval.
- **Navigation & workspace APIs:** page references, record navigation, console tabs, and subtabs.
- **UI and integrations:** SLDS, design tokens, modals, notifications, Chart.js, maps, and third-party libraries.
- **Data and documents:** CSV handling and PDF generation.
- **Testing and code quality:** Jest, ESLint, Prettier, and Salesforce DX.

## Tech Stack

Salesforce Lightning Web Components (LWC) · Apex · JavaScript (ES6+) · HTML · CSS · SLDS · Lightning Message Service · Lightning Data Service · Salesforce UI API · Salesforce DX · Jest · ESLint · Prettier

## Prerequisites

- A Salesforce org (Developer Edition or Trailhead Playground is suitable for learning).
- Salesforce CLI.
- Visual Studio Code.
- Salesforce Extension Pack for VS Code.
- Node.js and npm.

## Get the Project Running

Clone the repository and install its Node.js development dependencies:

```bash
git clone https://github.com/MohitVeer/zero-to-hero-LWC-learning-with-code.git
cd zero-to-hero-LWC-learning-with-code
npm install
```

Log in to your Salesforce org:

```bash
sf org login web --alias lwc-learning --set-default
```

Deploy the source to that org:

```bash
sf project deploy start --source-dir force-app --target-org lwc-learning
```

Run the available checks:

```bash
npm test
npm run lint
npm run prettier:verify
```

To run Jest in watch mode:

```bash
npm run test:unit:watch
```

> Some examples depend on Salesforce metadata, custom objects, fields, Apex classes, message channels, permissions, or third-party resources. Review the relevant component and its dependencies before deploying or running it. Configure any org-specific setup required by that example.

## Explore the Examples in Salesforce

The repository contains individual examples under `force-app/main/default/lwc`. Most examples are separate components; they are not automatically assembled into one application when deployed.

### 1. Find a component

1. Open `force-app/main/default/lwc` in VS Code.
2. Choose a component folder, for example `helloWorld`, `apexWireDemo`, or `getRecordDemo`.
3. Review its HTML, JavaScript, CSS (if present), and `.js-meta.xml` files.
4. Read the component code and identify any Apex classes, objects, fields, message channels, or static resources it imports.

### 2. Make the component available in Lightning App Builder

A component must be exposed to the relevant Lightning page target. For example, a component intended for an app page can have this metadata in its `.js-meta.xml` file:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>65.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__AppPage</target>
    </targets>
</LightningComponentBundle>
```

The repository's `helloWorld` and `apexWireDemo` examples use the `lightning__AppPage` target. Other targets are available for other page types; expose only the targets where the component is intended to be used.

After changing metadata, deploy the component again.

### 3. Create a Lightning app

A Lightning app provides the navigation experience and groups the tabs users need.

1. In Salesforce, open **Setup**.
2. Search for **App Manager** in Quick Find.
3. Select **New Lightning App**.
4. Enter an app name, such as `LWC Learning Lab`, and add a description.
5. Choose the app branding and navigation style.
6. Add the navigation items you want, such as Home, Accounts, Contacts, and any custom tabs you create.
7. Configure utility items and assign the app to the appropriate profiles, where applicable.
8. Save and open the app from the App Launcher.

Official guide: [Create Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_create.htm&language=en_US&type=5).

### 4. Create a Lightning App Page

A Lightning App Page is a page that can be added to a Lightning app's navigation. It is different from creating the Lightning app itself.

1. Go to **Setup → Lightning App Builder**.
2. Click **New**.
3. Select **App Page**, then click **Next**.
4. Enter a label, for example `LWC Playground`.
5. Choose a page template, such as **One Region**, and click **Done**.
6. In the Lightning App Builder component palette, find your deployed custom component under **Custom**.
7. Drag the component onto the page. Add standard components too, if useful.
8. Select the component on the canvas and configure any properties shown in the properties panel.
9. Save the page.

Official guide: [Create an App Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=sf.lightning_app_builder_create_app_page.htm&language=en_US&type=5).

### 5. Activate the App Page and add it to your app

Saving the page does not automatically make it available in app navigation.

1. In Lightning App Builder, click **Activation**.
2. Choose the appropriate visibility and assignment options.
3. Add the page to the **Lightning Experience** app navigation and select the app you created.
4. Review the page's tab label and icon.
5. Click **Activate**.
6. Open your Lightning app from the App Launcher and select the new page from its navigation bar.

Official guide: [Activate Lightning App Pages](https://help.salesforce.com/s/articleView?id=sf.lightning_page_getting_into_salesforce1.htm&language=en_US&type=5).

### 6. Try a component

For a first exercise, use the `helloWorld` component:

1. Deploy the project.
2. Confirm its metadata exposes the `lightning__AppPage` target.
3. Create an App Page using the steps above.
4. Drag `helloWorld` from the Custom components list onto the page.
5. Save, activate, and add the page to your LWC Learning Lab app.
6. Open the app and navigate to the page.

Then repeat the process with another example. For Apex-backed components, deploy the required Apex class and make sure your user has the necessary object, field, and Apex class access.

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

Each LWC example is organized in its own folder under `force-app/main/default/lwc`. A typical component bundle contains its HTML template, JavaScript controller, metadata configuration, optional CSS, and optional Jest tests.

## Learning Path

A suggested order for exploring the repository:

1. LWC fundamentals and rendering.
2. Parent-child component communication and events.
3. Apex wire and imperative Apex.
4. Lightning Data Service and UI API.
5. Lightning Message Service.
6. Navigation and console workspace APIs.
7. Styling, SLDS, and reusable components.
8. Integrations, charts, maps, CSV/PDF, and testing.

Use each example as a focused learning exercise: read it, deploy it, place it on a Lightning App Page, experiment with the code, and compare the result.

## Author

**Mohit Rajput** · Salesforce Developer

- GitHub: [@MohitVeer](https://github.com/MohitVeer)
- Portfolio: [mohitveer.netlify.app](https://mohitveer.netlify.app)

---

Independent learning project for Salesforce development practice and demonstration.
