import type { ReactNode } from "react";

/**
 * ============================================================
 *  AD CODE — THIS IS THE ONLY FILE YOU EDIT FOR ADVERTISING
 * ============================================================
 *
 * There are two slots on every page:
 *   - "top"     : the banner right under the menu
 *   - "middle"  : the banner in the middle of the page content
 *
 * Paste the snippet from your ad network in place of `null`.
 * Keep the quotation marks and the comma between the two slots.
 *
 * Example with Google AdSense:
 *
 *   import Script from "next/script";
 *
 *   export const AD_CODE = {
 *     top: (
 *       <>
 *         <ins className="adsbygoogle" style={{ display: "block" }}
 *              data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
 *              data-ad-slot="1111111111"
 *              data-ad-format="auto" />
 *         <Script id="adsbygoogle-top" strategy="afterInteractive">
 *           {"(adsbygoogle = window.adsbygoogle || []).push({});"}
 *         </Script>
 *       </>
 *     ),
 *     middle: null,
 *   };
 *
 * Example with a simple image banner (no script):
 *
 *   top: (
 *     <a href="https://example.com" target="_blank" rel="noopener sponsored">
 *       <img src="/ads/banner.png" alt="إعلان" className="w-full rounded-xl" />
 *     </a>
 *   ),
 *
 * While a slot is `null`, the site shows an empty, labelled box.
 * Never put your own content there: the box is marked "إعلان".
 */
export const AD_CODE: Record<"top" | "middle", ReactNode> = {
  top: null,
  middle: null,
};
