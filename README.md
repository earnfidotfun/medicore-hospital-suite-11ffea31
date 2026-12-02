# MediCore Hospital Suite

Complete the medicore-hospital-suite-main.zip which was made with Lovable as a rebuild of the Vue 3 JS medicore hospital management system wordpress plugin (medicore_hms_app.zip). Ensure that the React app is a full rebuild of all pages in all workspaces:
1. Platform Control (System Admin SaaS)
2. Hospital Admin & Staff Workspace (with LinkHMS-grade HR, departments, roles, invites, roster, credentialing)
3. Patient Portal (mobile-responsive PWA, QR check-in, appointments, EMR, billing, AI health assistant)
4. Onboarding & Migration Engine (setup wizard, CSV/Excel/HMS data import mapper with validation and preview)

Locked:
- Design system and visual language: built on Tailwind CSS v4, Lucide icons, Radix UI primitives, TanStack Start / Router, with light/dark theme support and responsive mobile-first navigation (sidebar on desktop, bottom tabs + sheet on mobile).
- Workspaces and Navigation:
  * Platform Control (/platform): Overview, Subscribing Hospitals (Tenants with lifecycle status, quotas, and branch management), Plans & Modules (tier matrix and AI token burn rates), Revenue & Platform Pay, System & Infrastructure telemetry, Messaging Hub (SMS/WhatsApp provider configs), Partner Ecosystem (directory, applications, payouts, training).
  * Hospital Admin & Staff Workspace (/app):
    - Front Desk & Clinical Floor: Unified Queue & Triage, Check-in, Appointments, Today's Encounters, and Visits.
    - Patient EMR: Patient Directory, 360° Medical Record ($id) with Vitals history, Allergies, SOAP clinical notes, Diagnoses, Prescriptions, Lab reports, File attachments, and Consent registry.
    - Inpatient & Wards: Bed management matrix (ICU, General, Maternity, Pediatric), ADT (Admission, Discharge, Transfer), Nursing Station & MAR (Medication Administration Record with fluid balance chart), Operating Theatre (OR) scheduling, Blood Bank with cross-matching and donor logs.
    - Diagnostics & Pharmacy: Lab Diagnostic Queue, Test Templates, Specimen tracking, Lab Order Detail ($id) with normal ranges and PDF export; Pharmacy POS, Prescription dispensing, Drug inventory with batch/expiry tracking, stock valuation and supplier purchase orders.
    - LinkHMS Workforce & HR Suite: Staff Directory with full employee profiles, Department & Unit Hierarchy with budget heads, Granular RBAC (Roles & Permissions with custom permission toggles and role templates), Staff Invites & Multi-stage Onboarding flow, Workforce Roster (weekly/monthly shift scheduling, day/night shifts, on-call doctor coverage, leave approvals), Credentialing & Clinical Privileges (license expiry alerts, CME credits, malpractice coverage), Consultant Revenue Split tracking.
    - Revenue Cycle & Financials (RCM): Point of Sale Cashier terminal, Itemized billing and invoice manager, Insurance / HMO claim tracking and claim details, Corporate contracts and credit retainerships, General Ledger & shift cash reconciliation, Services & Pricing Charge Master.
    - Operational Logistics: Biomedical assets management, Housekeeping & bed sanitation status, Ambulance fleet dispatch log, Immunization registry, Multi-branch hospital switcher.
    - Communications: Internal Staff Noticeboard, Secure Staff Mail with folder view and composer, Broadcast alerts (SMS/WhatsApp/Push).
    - Hospital Public Website & Booking Studio: Website Overview, Page editor, Blog CMS, and interactive website setup.
    - Analytics & Reporting: Clinical and financial KPI dashboards, Custom Report Builder with CSV/Excel export, Audit Log.
  * Patient Portal (/portal):
    - Portal Home with care summary, upcoming visits, active prescriptions, and billing balance.
    - Self-Booking & Televisit Room with video call stage and doctor chat.
    - Fast Arrival & QR Check-in Pass for reception kiosk scan.
    - Complete Health Records (EMR viewer, lab results, clinical summaries, document center).
    - Itemized Invoices & Digital Copay settlement.
    - AI Health Assistant (triage symptom checker, medication schedule explainer).
    - Patient Profile, Emergency Contacts, and Family Dependents manager.
  * Onboarding & Migration (/onboarding and /app/setup-wizard):
    - Step-by-step Hospital Setup Wizard (identity, branding, departments, default pricing, staff invitations).
    - Universal Data Migration Tool: 4-step wizard (File Upload -> Schema Mapping -> Data Preview & Validation -> Import Execution with rollback).

Open:
- Smart consolidation of fragmented legacy WordPress pages: merge redundant views (e.g. queue, encounters, and visits unified into an intuitive clinical floor tabs interface; front-office and check-in linked smoothly; staff roster, team members, departments, roles, and credentialing organized under the LinkHMS HR hub).
- Seed realistic, medical-grade mock data for all tables, patients, appointments, lab tests, beds, staff profiles, invoices, and analytics charts so every page is immediately functional and interactive.
- Seamless role-switching switcher in the app header (e.g., viewing as Hospital Owner, Chief Medical Officer, Staff Nurse, Pharmacist, Lab Technician, Cashier, or Receptionist) so access restrictions and personalized workflows can be verified live.
- Responsive mobile adaptation across all views.

build a real working app, not a clickable prototype; the screen and kit files show layout, content and look (a wireframe's, structure only) and are never code to copy. The screens are the moments the user designed, not the whole product. Before building, walk through each flow as its user would and design what the pictures leave out, as a product designer would for this product: the steps a flow needs to finish and how the app responds to what the user does, including the moments its users will actually run into, like waiting on something or finding nothing yet. Add nothing a user of this product would never meet, and keep an app the user wants simple, simple. Never leave a step the product's core flows need as "coming soon", unless the brief says the user chose to. Where such a step needs an outside service, build every part up to it and say in your reply what's left to connect. Fill product gaps only, never a look the design set: an added step reuses the UI kit's tokens, chrome and parts and the nearest designed screen's layout, with no new visual direction. Look at every screen's picture before writing code; design.md says which picture or sheet holds each screen. Open the UI kit's shells and parts HTML for the header, tab bar, composer and components, not only its tokens. Use each finished screen's copy exactly as design.md lists it; never invent copy for one. A wireframe under design.md's Wireframes gives structure only: build it in the design's look, as design.md says. The screens' photos are placeholders for the mockups only: replace every photo design.md lists with the user's own upload for it, else as design.md says (a photo without people re-composed with imagegen--edit_image from it as a reference, a photo of people generated from its brief and never from the photo), and ship no set photo or its URL. Build and check each screen at the canvas it was drawn at: phone 393×764, tablet landscape 1133×744, tablet portrait 744×1133, desktop 1280×832. After building, screenshot the app at those sizes and states, compare each finished screen with its picture, and fix every visual difference you didn't choose; check a wireframe's screen against its structure, never its grey look. End your reply with "Changed from the mockups": each deliberate change and why, and "Added beyond the mockups": each step, state or interaction you built that no screen shows.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a747aed8-c89b-43e9-a7dd-6b39c67a2334).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
