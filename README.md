# Sellaris Legal Center

Static Privacy Policy & Account Deletion pages for Sellaris applications, HPP Calculator, Cek Saldo, and Buat Invoice (ready for Google Play Console, App Store Connect, GitHub Pages, Cloudflare Pages, or Vercel).

## Folder Structure

```text
sellaris.legal/
├── index.html                  # Portal pusat dokumen legal 4 aplikasi
├── assets/                     # Shared CSS, JS (ID/EN switcher + TOC scrollspy + form), logos & icons
├── pos/
│   ├── privacy/index.html      # Sellaris POS (com.sellaris.app)
│   └── delete-account/index.html
├── lodging/
│   ├── privacy/index.html      # Sellaris Stay (com.sellaris.lodging)
│   └── delete-account/index.html
├── rental/
│   ├── privacy/index.html      # Sellaris Play (com.sellaris.rental)
│   └── delete-account/index.html
├── laundry/
│   ├── privacy/index.html      # Sellaris Wash (com.sellaris.laundry)
│   └── delete-account/index.html
├── hpp-calculator/
│   └── privacy/index.html      # HPP Calculator (com.seal.hppcalculator, offline)
├── ceksaldo/
    └── privacy/index.html      # Cek Saldo (com.sellaris.ceksaldo, offline NFC)
└── invoice-maker/
    └── privacy/index.html      # Buat Invoice (com.sellaris.invoicemaker, offline)
```

## URL Reference for Google Play Console

| App | Package ID | Privacy Policy Path | Delete Account Path |
|---|---|---|---|
| **Sellaris POS** | `com.sellaris.app` | `/pos/privacy/` | `/pos/delete-account/` |
| **Sellaris Stay** | `com.sellaris.lodging` | `/lodging/privacy/` | `/lodging/delete-account/` |
| **Sellaris Play** | `com.sellaris.rental` | `/rental/privacy/` | `/rental/delete-account/` |
| **Sellaris Wash** | `com.sellaris.laundry` | `/laundry/privacy/` | `/laundry/delete-account/` |
| **HPP Calculator** | `com.seal.hppcalculator` | `/hpp-calculator/privacy/` | — *(Offline, no account)* |
| **Cek Saldo** | `com.sellaris.ceksaldo` | `/ceksaldo/privacy/` | — *(Offline, no account)* |
| **Buat Invoice** | `com.sellaris.invoicemaker` | `/invoice-maker/privacy/` | — *(Offline, no account)* |

> Append `?lang=en` to any URL to open directly in English (e.g., `/pos/privacy/?lang=en`).

## Local Preview

```bash
python3 -m http.server 8080
```
