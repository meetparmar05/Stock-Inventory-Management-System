# Stock Management System

A modern, offline-ready **Stock & Inventory Management System** built with pure HTML, CSS, and JavaScript, featuring real-time analytics, multi-language support, Excel/PDF exports, barcode scanning, and local backup/restore.

## Live Website

**Live Site:** https://meetparmar05.github.io/Stock-Inventory-Management-System/

## Versions & Rollback

- **Latest (`v2.0.0` on `main`):** Adds Simple View / Pro View switch, labeled navigation buttons, Voice Input (`EN/GU/HI`), 1-tap category presets, 1-click WhatsApp sharing, Big Text mode, Live Qty×Price preview, Pack-to-Piece calculator, 3-step visual guide, and sound chimes.
- **Previous (`v1.1.0` on branch `v1-stable` & tag `v1.1.0`):** Preserved permanently so you can download or roll back anytime.

## Key Features

- **Dashboard & Analytics:** Live KPI cards (Total Products, Total Quantity, Total Stock Value, Low/Out-of-Stock Alerts, Categories) and collapsible category value breakdown bars.
- **Inventory Management:** Add, edit, delete, and adjust quantities inline (`+` / `-`), with optional SKU/Barcode, Unit (`pcs`, `kg`, `ltr`, `box`, etc.), Low-Stock Alert thresholds, Supplier, Expiry Date, and Notes.
- **Search, Filter & Sort:** Instant search by product/SKU/supplier, filter by category or stock status (`In Stock`, `Low Stock`, `Out of Stock`), and sortable columns.
- **Billing & Multi-Currency:** Configurable Shop Name, Currency (`₹`, `$`, `€`, `£`, `AED`), Discount (%), and Tax/GST (%) with automatic totals.
- **Saved Reports Sidebar:** Save, search, load, update, duplicate, and delete stock audit snapshots.
- **Exports & Bulk Import:** Export to **Excel (`.xlsx`)**, **PDF** (page size, orientation, color themes), **Print / Unicode PDF**, and **Import from Excel/CSV**.
- **Backup, Restore & Audit Log:** Full JSON backup/restore (merge or replace) and a timestamped Stock Movement History log.
- **Barcode / QR Scanner:** Camera scanning (`html5-qrcode`) plus manual/USB barcode input with smart SKU auto-fill.
- **Multi-Language & Theme:** Instant switching between **English**, **ગુજરાતી (Gujarati)**, and **हिन्दी (Hindi)**, plus **Light / Dark** mode and PWA offline support.

## Project Structure

```text
├── index.html                    # Application UI & modals
├── style.css                     # Modern Slate & Indigo light/dark theme + print styles
├── script.js                     # State management, analytics, exports, scanner, i18n
├── manifest.json                 # PWA web app manifest
├── sw.js                         # Service worker for offline caching
├── icon.svg                      # App icon & favicon
└── .nojekyll                     # Direct static serving on GitHub Pages
```

## Run Locally

Open `index.html` directly in any browser, or serve it with a local static server (recommended for full PWA / Service Worker testing):

```bash
python -m http.server 8080
```
