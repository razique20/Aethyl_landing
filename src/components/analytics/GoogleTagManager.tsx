// components/analytics/GoogleTagManager.tsx
// Loads Google Tag Manager with Google Consent Mode v2 defaults.
// - Visitors in the EEA, UK and Switzerland start with consent DENIED until they accept the banner.
// - Everyone else starts GRANTED (they can still reject in the banner).
import Script from "next/script";

// GTM container IDs are public. The env var can override it (e.g. a staging container).
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NBBK7PN3";

const CONSENT_REGIONS = [
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU",
  "MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH",
];

export function GoogleTagManager() {
  if (!GTM_ID) return null;

  const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)},wait_for_update:500});
try{var c=localStorage.getItem('aethyl_consent');if(c){gtag('consent','update',JSON.parse(c));}}catch(e){}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {init}
    </Script>
  );
}

/** Put this as the FIRST child inside <body>. */
export function GoogleTagManagerNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
