# DEEL 7 — Structured-data-aanbevelingen

**Basisregel:** gebruik alleen eigenschappen die zichtbaar op de pagina staan. Geen ratings, reviews, verzonnen bedrijfsgegevens of prijzen die niet op de pagina staan. Placeholders ([DOMEIN], [BEDRIJFSNAAM], [E-MAIL]) invullen vóór publicatie; JSON-LD valideren met de Rich Results Test.

## Aanbevelingen per schematype

| Schema | Waar | Opmerkingen |
|---|---|---|
| Organization | Sitewide (in `<head>` of footer-script, één keer) | Alleen echte gegevens: naam, URL, contact. Geen logo-property tot een logo bestaat. |
| WebSite | Homepage | Met `inLanguage` en later evt. `potentialAction` (SearchAction) zodra er sitesearch is. |
| Service | Import Check-pagina | Beschrijf de dienst; prijzen alleen opnemen zolang ze zichtbaar én actueel op de pagina staan (via `offers`). Testprijzen = onderhoudsrisico; bij twijfel `offers` weglaten. |
| FAQPage | FAQ-pagina (en evt. paginasecties met ≥2 zichtbare Q&A's) | Antwoorden in schema letterlijk gelijk aan zichtbare tekst. |
| BreadcrumbList | Alle subpagina's | Spiegelt de zichtbare kruimelnavigatie. |
| Article | Blogartikelen | Met `datePublished`, `dateModified`, `author` (Organization of echte persoon), `inLanguage`. |
| HowTo | Alleen waar een echt stappenplan zichtbaar is (bijv. "How an import check works", proxyproces) | Niet forceren op beslisgidsen; HowTo-resultaten zijn in Google beperkt — gebruik het primair voor AI-leesbaarheid. |

**Meertaligheid:** gebruik `hreflang` (en/nl) op paginaniveau; geef elk taalpaar wederzijdse `alternate`-links. Schema per taalversie in de taal van die pagina.

---

## Voorbeeld-JSON-LD

### 1. Organization (sitewide)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://[DOMEIN]/#organization",
  "name": "[BEDRIJFSNAAM — werktitel: Landed Cost TCG]",
  "url": "https://[DOMEIN]/",
  "description": "Independent information service that estimates the real delivered cost of Japanese TCG products for European buyers.",
  "email": "[E-MAIL PLACEHOLDER]",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NL"
  },
  "knowsLanguage": ["en", "nl"],
  "areaServed": ["NL", "BE", "DE"]
}
```

*Opmerking: `address` alleen opnemen als het (minimaal het land) zichtbaar op de site staat, bijv. in de footer of op de contactpagina. `logo`, `sameAs` (social) toevoegen zodra die bestaan.*

### 2. Service (Import Check-pagina)

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://[DOMEIN]/import-check#service",
  "name": "Import Check — Japanese TCG Landed Cost Estimate",
  "serviceType": "Import cost estimation for trading card products",
  "provider": { "@id": "https://[DOMEIN]/#organization" },
  "areaServed": ["NL", "BE", "DE"],
  "description": "A manual, per-product estimate of the full delivered cost of a Japanese TCG purchase, including proxy fees, shipping, estimated import charges and VAT, with a European price comparison. Delivered within 24 hours.",
  "offers": [
    {
      "@type": "Offer",
      "name": "Quick Import Check",
      "price": "9.95",
      "priceCurrency": "EUR",
      "url": "https://[DOMEIN]/import-check"
    },
    {
      "@type": "Offer",
      "name": "Complete Import Check",
      "price": "19.95",
      "priceCurrency": "EUR",
      "url": "https://[DOMEIN]/import-check"
    }
  ]
}
```

*Opmerking: de `offers` alleen behouden zolang exact deze prijzen zichtbaar op de pagina staan; bij prijswijziging schema en pagina samen updaten. Het Trader-pakket ("vanaf €49") bewust weggelaten: een "vanaf"-prijs is geen vaste `price` — desgewenst modelleren met `priceSpecification`/`minPrice`, of weglaten.*

### 3. FAQPage (FAQ-pagina — fragment met drie vragen; uitbreiden met alle zichtbare Q&A's)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://[DOMEIN]/faq#faqpage",
  "inLanguage": "en",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do I pay VAT on trading cards imported from Japan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, in almost all cases. Import VAT applies to goods entering the EU regardless of parcel value — the old €22 exemption ended in July 2021. You pay your delivery country's standard rate: 21% in the Netherlands and Belgium, 19% in Germany."
      }
    },
    {
      "@type": "Question",
      "name": "Do I pay customs duty on cards from Japan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Since 1 July 2026 the EU no longer exempts parcels under €150 from customs duty. Consignments sold via IOSS-registered sellers under €150 carry a temporary €3 flat fee until July 2028; other shipments — including typical proxy parcels — are assessed under normal tariff rules."
      }
    },
    {
      "@type": "Question",
      "name": "What does a proxy service actually do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A proxy buys from Japanese shops that don't ship abroad, receives your items at a Japanese address, and forwards them internationally. Along the way it can photograph, consolidate and repack parcels. You pay a commission plus handling and shipping costs."
      }
    }
  ]
}
```

### 4. BreadcrumbList (voorbeeld: Dragon Ball-pagina)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://[DOMEIN]/dragon-ball-cards-japan-import#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://[DOMEIN]/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Import guides",
      "item": "https://[DOMEIN]/import-guides"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Dragon Ball cards from Japan"
    }
  ]
}
```

*Opmerking: het tussenniveau "Import guides" alleen gebruiken als die overzichtspagina echt bestaat; anders positie 2 = de gamepagina zelf.*
