# Greek Heritage preview validation

Live preview: https://preview.searchvero.com/greek-heritage/
Implementation commit: a71ffb053d0e34c27db6a17a1d04afe97ece822b
Checked: 3 December 2026, Dhaka time.

## Published design
Greek-inspired adaptation of the existing Roma structure, with limestone surfaces, classical serif headings, real tour photography, and Bókun yellow #FFB300. Uses AVIF with WebP fallbacks and locally hosted fonts. The preview has noindex,nofollow.

## Final PageSpeed
Report: https://pagespeed.web.dev/analysis/https-preview-searchvero-com-greek-heritage/0zlbgaqzxktatfcwiuz1mo?form_factor=mobile
Captured around 07:11 Dhaka with Lighthouse 13.6.0.

| Category | Mobile | Desktop |
| --- | --- | --- |
| Performance | 98 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 66 | 66 |

SEO is reduced by the deliberate preview indexing block. No real-user CrUX data is available. These are measured lab scores and may vary. Mobile: FCP 1.0s, LCP 2.4s, TBT 0ms, CLS approximately 0.001, Speed Index 1.0s. Desktop: FCP 0.3s, LCP 0.5s, TBT 0ms, CLS 0, Speed Index 0.5s.

## Verified checks
- Published HTML matched the final local source byte for byte.
- All 33 deployed page/font/image files responded successfully.
- Inline JavaScript and JSON-LD syntax passed; local image dimensions and descriptions exist; inherited reference-operator content was checked.
- Desktop gallery opened, advanced to photo 2 with a changed caption, and closed.
- Mobile gallery advanced to photo 2.
- Desktop map selected Panathenaic Stadium and recentered.
- Mobile map selected Panathenaic Stadium, updated its header and moved below the matching itinerary item.
- Mobile FAQ expansion revealed the correct driver/site-guide distinction.
- Mobile booking opened as a full-width, full-height panel (390x844).
- The embedded calendar exposed participant and date controls. Its observed booking summary showed four adults on 27 December 2026 at 08:00, totaling EUR260 (4x65); the two extended options showed EUR300 for that party.
- Separate source-calendar verification on 4 December 2026 showed two guests, EUR220 for the four-hour option and EUR240 for the five-hour options. The page prices explicitly refer to two guests and state that rates vary by party size.
- Reviewed desktop first screen, option/inclusion and map sections; mobile first screen, options, map, information, FAQ, cancellation/review/footer sections. No document horizontal overflow was observed at the tested mobile width.

## Content distinctions
Bókun product 923428, channel 66a2d24a-c64d-4542-850e-d12d99331aff. Minimum two and maximum seven participants. Admissions are separate. Driver is not a licensed guide inside sites. Airport pickup costs extra. Museum/Agora extensions are optional. Product aggregate 5.0/158 comes from Bókun's Tripadvisor metadata; short homepage review excerpts are explicitly operator-wide. No invented review dates or star-distribution chart.

This is not a completed purchase test, a promise of zero defects, or a certification of every device and interaction. No purchase, email or outreach message was submitted.
