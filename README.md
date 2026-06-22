# Salesforce Integration Demos

This repository contains two working Salesforce integration demos built with **Next.js**, **React**, **Salesforce REST API**, **Salesforce Flow**, **Google Workspace Admin SDK**, and the **Gmail API**.

The purpose of this project is to demonstrate practical Salesforce development and integration skills through real business use cases.

---

## Demo 1: Salesforce Lead Intake & Automation

This demo shows how a custom website form can create a Lead directly in Salesforce and trigger automated CRM actions.

### How it works

1. A user submits a lead form on the website.
2. The form submits to a secure Next.js API route.
3. The API authenticates with Salesforce using OAuth Client Credentials Flow.
4. A new Lead is created in Salesforce.
5. Salesforce Flow detects the new Lead.
6. The Lead is assigned to a Website Lead Intake Queue.
7. Salesforce sends an email notification.
8. A follow-up Task is created on the Lead record.

### Key features

* Custom website lead form
* Server-side Salesforce API integration
* Salesforce Lead creation
* Salesforce Flow automation
* Queue assignment
* Email notification
* Task creation
* Duplicate rule awareness
* Secure environment variable handling

---

## Demo 2: Salesforce + Google Workspace Signature Automation

This demo shows how employee data stored in Salesforce can be used to generate and update Gmail email signatures in Google Workspace.

### How it works

1. The application queries active Salesforce users using SOQL.
2. Salesforce users are displayed as employee cards.
3. A signature template can be selected for each employee.
4. The email signature can be previewed before updating.
5. The app matches the Salesforce user email with the same user in Google Workspace.
6. The Gmail API updates the matching user's email signature.
7. The updated signature can be verified in Gmail by opening a new compose window.

### Key features

* Salesforce User data retrieval
* SOQL query integration
* Employee card dashboard
* Signature template selection
* HTML email signature preview
* Google Workspace user lookup
* Gmail signature update
* Service account domain-wide delegation
* Server-side API routes
* Secure credential handling

---

## Technologies Used

* Next.js
* React
* JavaScript
* Salesforce REST API
* SOQL
* Salesforce Flow Builder
* OAuth Client Credentials Flow
* Google Workspace Admin SDK
* Gmail API
* Google Service Account
* Domain-Wide Delegation
* GitHub
* Vercel-ready project structure

---

## Project Structure

```txt
pages/
  api/
    salesforce-lead.js
    salesforce-users.js
    update-gmail-signature.js
    test-google-user.js
    test-update-signature.js
  index.js

lib/
  salesforceAuth.js
  googleWorkspaceAuth.js
  signatureTemplates.js

public/
  videos/
  img/
```

---

## Environment Variables

This project requires Salesforce and Google Workspace credentials. These are not included in the repository.

Create a `.env.local` file using the structure below:

```env
SALESFORCE_LOGIN_URL=https://your-domain.my.salesforce.com
SALESFORCE_API_VERSION=v67.0
SALESFORCE_CLIENT_ID=replace_me
SALESFORCE_CLIENT_SECRET=replace_me

GOOGLE_WORKSPACE_ADMIN_EMAIL=admin@example.com
GOOGLE_CLIENT_EMAIL=service-account@example.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nreplace_me\n-----END PRIVATE KEY-----\n"
```

A safe `.env.example` file can be included with placeholder values only.

---

## Security Notes

Sensitive credentials are handled through server-side environment variables only.

The following files and values must never be committed:

* `.env`
* `.env.local`
* Salesforce Client Secret
* Google private key
* Google service account JSON key
* AWS keys
* OAuth client secrets
* Access tokens
* Refresh tokens
* `node_modules`
* `.next`

The browser never receives Salesforce or Google credentials. All Salesforce and Google Workspace communication happens through secure Next.js API routes.

---

## Running the Project Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the project:

```txt
http://localhost:3000
```

---

## Demo Summary

### Demo 1 proves:

Website to Salesforce automation.

### Demo 2 proves:

Salesforce to Google Workspace automation.

Together, the demos show how Salesforce can be integrated with custom websites, external APIs, Google Workspace, and real business automation workflows.

---

## Author

**Jonathan Zietsman**
Salesforce Developer | Salesforce Integrations | Web Developer
Email: [jonathan@sandboxlogic.com](mailto:jonathan@sandboxlogic.com)

