# Homepage promotion and measurement

The homepage features three existing Moses TechFix Solutions Shorts and a personal introduction to Mwesigwa Moses. Videos use click-to-load YouTube privacy-enhanced embeds and retain direct YouTube links if JavaScript or embedding is unavailable.

## Where to see results

Use the existing Google Analytics property for the website (web stream `G-KG6CEP3WVG`). Open Google Analytics → Reports → Realtime and look for the event names below. Use the Events report for date-range comparisons after processing. Initial reporting can take 24–48 hours; Realtime is the first place to check.

| Event | What it measures |
| --- | --- |
| `youtube_click` | Opening a featured video or the channel on YouTube. |
| `video_embed_open` | Loading an embedded player. This does not assert playback or a completed watch. |
| `service_request_click` | Opening the service request form. |
| `service_enquiry_click` | Clicking a WhatsApp, phone or email contact link. |
| `service_enquiry_handoff` | Submitting a valid WhatsApp request form to prepare the message. The visitor still chooses whether to send it. |

The earlier `generate_lead` event counted contact clicks. New interactions use the more precise names above. Do not add counts across these events and call the total unique enquiries: one visitor may click multiple buttons. Confirm actual enquiries and bookings from received messages and agreed work.

## Measure free promotion

1. Review the first seven complete days, then the following seven days, using the same event names and date lengths.
2. Compare homepage visitors, YouTube clicks, service-request opens and contact clicks. Relate these to actual enquiries received in WhatsApp, phone and email.
3. Look for which topic and placement attracts interest; improve the relevant page or video using the free promotion results.
4. For a ratio, use distinct users who triggered the event divided by homepage users, rather than raw event counts. This avoids treating repeated clicks as additional people.

`link_location` identifies placements such as `featured_channel`, `featured_windows`, `featured_laptop`, `featured_travel` and `meet_moses`. `video_id` identifies the selected video. Parameters can be inspected in Realtime or DebugView; create matching event-scoped custom dimensions in Google Analytics to use them in longer-term explorations.

## Privacy and testing

No form contents, WhatsApp message text, email addresses or phone numbers are added to the custom analytics events. Page URLs and referrers omit their query strings. Advertising personalization is disabled in this tag configuration. Preview hosts, Do Not Track and Global Privacy Control are excluded, so test previews do not inflate production counts. Browser privacy tools and visitors' choices can reduce the measurable audience.

Tracking starts when this change is published and records future activity; the new events cannot reconstruct past clicks. No paid advertising has been enabled.


## Service enquiries and booked work

The service-request page now embeds the official Google Forms enquiry form. It accepts four required fields: name, preferred contact, service and requirements. It does not require a Google sign-in or a WhatsApp message. The selected service is passed from the referring service page. An always-visible link opens the same form directly if the embed cannot load.

Google Forms is the source of truth for form submissions. Its linked private response sheet and the owner's new-response email notifications are enabled. A cross-origin Google Form cannot reliably report completion to the surrounding website; do not label an iframe load or form-open click as a submitted lead.

Analytics uses the existing property G-KG6CEP3WVG. `service_type` distinguishes website development, computer support, training, procurement, application assistance and general enquiries. `project_example_click` measures opening the two selected portfolio links; `enquiry_form_open` measures opening the direct Google Form link. Existing WhatsApp/phone/email click and WhatsApp handoff events remain separate.

For actual bookings, record one row per customer enquiry in the booking tracker. Reuse the same row if a customer uses both WhatsApp and the form. Stages are New, Contacted, Quoted, Booked, Completed, Lost and Test. Mark a job Booked only after the customer agrees to the work; record payments separately from the agreed job value. Exclude clearly labelled website tests from lead totals.

Review Search Console impressions and clicks for each service page over matching 28-day periods. Compare them with actual enquiries and confirmed jobs for that period. Search Console hides some low-volume queries, so query-table totals may differ from the headline totals. Neither search clicks nor contact clicks are confirmed customers.


## November 2026 website campaign

The homepage's first screen now presents the UGX 400,000 business website offer, first-year domain and hosting, scope/renewal clarification, completed-work link, both phone numbers and a specific WhatsApp enquiry. The WhatsApp click uses `link_location: home_website_offer` and `service_type: website_development`; it measures interest, never a received message or sale.

Use the public landing page `/website-development?utm_source=CHANNEL&utm_medium=organic_social&utm_campaign=website_400k_202611` in channel captions, replacing CHANNEL with tiktok, youtube, facebook or whatsapp. Use organic_social for free Facebook posts. Paid advertising is disabled; the approved advertising budget is UGX 0. Query strings remain excluded from this site's custom event payloads.

For each actual enquiry, record its campaign/source, business type, contact date, quotation amount, stage, agreed value, payment received and follow-up date in the private booking tracker. Count a paid client once and record cash received separately from the total quoted or agreed value. Never put client contact information in public source files or analytics events.

On 6 November 2026 the owner cancelled the proposed paid test and instructed free promotion only. The approved advertising budget is UGX 0. No paid campaign was created, launched or funded as part of this work. Do not create or enable paid ads. Continue using the homepage offer, Google Business Profile updates, organic TikTok and YouTube videos, free Facebook posts when account access is available, and WhatsApp Status graphics. Track actual enquiries, quotations, agreed work and customer payments without treating views or clicks as sales.

## MosesTech AI first month

Use the existing GA4 property (G-KG6CEP3WVG) and the Total users metric by event name. The launch reporting period is 25 November through 24 December 2026, inclusive, using Kampala dates.

| Event | What to count |
| --- | --- |
| `ai_workspace_visit` | Visitors who opened the AI workspace. |
| `ai_first_answer` | Visitors who received a successful first reply on this browser. Retries, errors and empty replies are excluded. |
| `ai_return_visit` | Visitors who reopened the workspace on a later Kampala calendar date. Use Total users across the whole period to avoid adding repeat days together. |
| `ai_website_quote_click` | Visitors who followed the quote button from a relevant answer. |
| `ai_website_quote_handoff` | Visitors who prepared the project brief for WhatsApp or email after following the quote button. |

For received website enquiries, count distinct senders whose inbound email has the subject “Website quote from MosesTech AI” or whose WhatsApp/project brief includes “Enquiry source: mosestech_ai”. Record those in the existing private enquiries and bookings tracker with source `mosestech_ai`. Deduplicate people who use both channels and exclude test messages. Report any channel with unavailable records as unverified. The site can measure a draft opening, while receipt is visible in the inbox. Browser-based counts exclude privacy opt-outs and can count a person on two devices twice.

## Tour Operators Campaign (December 2026 — Organic Only)

Landing page: `https://mosestechfixsolution.com/website-design-for-tour-operators-uganda`
NGO / Organisation example anchor: `https://mosestechfixsolution.com/website-development#pid-uganda-ngo`

### Organic Channels & Actions

1. **Google Search and Maps (Google Business Profile)**
   - Make **Website Development** prominent in services/products on the MosesTechFix Business Profile.
   - Upload screenshots of completed websites (`assets/projects/augur-travel-homepage.jpg` and `assets/projects/pid-uganda-homepage.jpg`).
   - Invite past website customers to leave an honest review via `https://mosestechfixsolution.com/leave-review`.

2. **WhatsApp Status and LinkedIn**
   - Share the 18-second Augur Travel demo (`assets/videos/augur-travel-website-demo.mp4`) with this caption:
     > Do travellers keep asking you to resend the same safari itinerary? Here’s how I built a website where they can read it and request a quote.
     >
     > UGX 400,000 package (includes first-year domain & hosting):
     > https://mosestechfixsolution.com/website-design-for-tour-operators-uganda?utm_source=whatsapp&utm_medium=organic_social&utm_campaign=tour_operators_202612
   - For LinkedIn, use `utm_source=linkedin` in the link above.

3. **Personal Outreach (First 5 Tour Operators)**
   - Pick 5 Ugandan tour operators whose public pages show packages but have no easy way to enquire.
   - Mention one real package by name and share how the same trip could appear on a website, linking to `https://mosestechfixsolution.com/website-design-for-tour-operators-uganda?utm_source=direct_outreach&utm_medium=dm&utm_campaign=tour_operators_202612`.

### First-Month Tracker (Private Log)

Judge the first month by **website-project enquiries**, **quotes sent**, and **jobs won**. Record where each enquiry came from (`Google`, `WhatsApp`, `LinkedIn`, or `Direct Outreach`):

| Date | Tour Company / Organisation | Source Channel | Package Mentioned | Enquiry Received? | Quote Sent? (UGX) | Job Won? | Cash Received (UGX) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
