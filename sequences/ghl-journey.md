# GoHighLevel lead journey: buyers and sellers

Draft. Nothing here is built or live. Build it only after A2P 10DLC is approved and John signs off (section 10).

The words for every text and email are in `buyer.md` and `seller.md`. This file is the wiring. Message IDs (B-S1, S-E2 and so on) match in all three files.

**Who this is for:** John, and a VA who builds in GoHighLevel (GHL).

**How sure is this?** Trigger, action and setting names were checked against HighLevel's help center in December 2026. Nothing was tested inside John's account. Menus move. If a label is not where this file says, type it into the search box at the top of Settings. Section 11 lists what was checked, what was not, and what must be tested.

Contents: 1 The journey · 2 One-time setup · 3 Getting leads into GHL · 4 Rules for every workflow · 5 The 19 workflows · 6 What John does by hand · 7 Build checklist · 8 Test plan · 9 Go-live gate · 10 Needs John's sign-off · 11 Checked and not checked

---

## 1. The journey on one page

```text
Opt-in form (/buy or /sell)
   |
   v
NEW LEAD ---- 5 minutes ----> first email + first text, then nudges
   |
   |-- books a call --------> CALL BOOKED: confirmation, 24-hour and 1-hour reminders
   |                              |-- John marks Showed ----> CALL DONE --- 7 days ---> NURTURE
   |                              |-- John marks No-show ---> NO-SHOW ----- 6 days ---> NURTURE
   |                              |-- they cancel ----------> NEW LEAD ---- 3 days ---> NURTURE
   |
   |-- replies -------------> TALKING: nudges stop, John takes over -- 7 days --> NURTURE
   |
   |-- no reply, no call ---> after the last nudge ---------------------------> NURTURE

NURTURE = 8 emails and 4 check-in texts over 90 days

Any time: they book a call      -> every other sequence stops
Any time: John adds a tag       -> client, not-interested or check-back-later stops everything
Any time: they text STOP        -> texts are blocked for good
```

Sellers add one thing: **the home value clock.** John prepares the number by hand and adds the tag `value-ready`. Only then does the "your home value is ready" email and text go out.

---

## 2. One-time setup

### 2.1 Account basics

| Where | Set this | Why |
|---|---|---|
| Settings → Business Profile | Time zone: US Eastern. Business: Zerub Towers LLC, 223 Old Line Ave, Laurel, MD 20724. | Send windows and call times use the account time zone. |
| Settings → Business Profile | Do not allow duplicate contacts. Match on email and phone. | A second form fill, or a calendar booking with the same email or phone, must update the same person. |
| Settings → Phone System | The A2P-approved number is the sending number for every text. | Carriers block or filter texts from an unregistered number. |
| Settings → Phone System → Messaging | Look at the two switches that start "Make SMS compliant by adding..." (an opt-out message, and sender information). | Our first texts already say "John with Zerub Towers" and "Reply STOP to opt out". Send B-S1 to your own phone. If either line shows up twice, or the text arrives in two parts, keep one version: switch GHL's off, or delete ours. Some new accounts cannot switch GHL's off. Then delete ours. |
| Settings → Phone System | Read the HELP auto-reply that was set with the A2P campaign. | It should name Zerub Towers and (443) 889-8013. |
| Settings → Email Services | Add a sending domain on zerubtowers.com. Add the DNS records GHL shows. From name: John Oluyemi. From email: [JOHN TO CONFIRM]. | GHL cannot send as johnday009@yahoo.com. Yahoo tells other mail servers to reject mail that says it is from yahoo.com but was sent by someone else's system. |
| Email template | Signature and footer from `buyer.md`, "Set up once". An unsubscribe link in every email. | The law (CAN-SPAM) needs a postal address and a way to unsubscribe. |
| John's user profile | Correct mobile number. GHL mobile app installed, notifications on. | Lead alerts and reply alerts go there. |

### 2.2 Custom fields

Settings → Custom Fields → Add Field. Object: Contact. Type: Single Line (text takes any value, so nothing gets rejected).

| Field name in GHL | Merge field | Filled from |
|---|---|---|
| Buy Timeline | `{{contact.buy_timeline}}` | `/buy` form, field `timeline` |
| Preapproved | `{{contact.preapproved}}` | `/buy` form, field `preapproved` |
| Property Address | `{{contact.property_address}}` | `/sell` form, field `address` |
| Sell Timeline | `{{contact.sell_timeline}}` | `/sell` form, field `timeline` |

GHL writes the merge field name itself when you save the field. Check it matches. If it does not, use GHL's version in the messages.

**How the site's form fields map to GHL:**

| Page | Form field `name` | Values it sends | Goes to GHL field |
|---|---|---|---|
| `/buy` and `/sell` | `first` | text | First Name (standard) |
| `/buy` and `/sell` | `email` | email | Email (standard) |
| `/buy` and `/sell` | `phone` | phone | Phone (standard) |
| `/buy` | `timeline` | 0–3 months · 3–6 months · 6–12 months · Just exploring | Buy Timeline |
| `/buy` | `preapproved` | Yes · Not yet | Preapproved |
| `/sell` | `address` | text, one line | Property Address |
| `/sell` | `timeline` | 0–3 months · 3–6 months · 6–12 months · Just curious | Sell Timeline |
| `/buy/book` and `/sell/book` | `day`, `time` | a date · Morning, Midday, Afternoon, Evening | Nothing. See below. |

Three things to know:

- `timeline` is used on both forms. It goes to **Buy Timeline** from `/buy` and to **Sell Timeline** from `/sell`.
- `timeline` and `preapproved` are optional. They can arrive empty.
- **The booking form (`day`, `time`) is not wired to anything and should not be.** It only records a preferred day. It does not know who is booking and does not check John's calendar. Replace it with the GHL calendar before go-live (section 3.3). Then GHL knows the exact time, and the confirmation and reminders work.

### 2.3 Custom values

Settings → Custom Values → New Custom Value.

| Name | Merge field | Value |
|---|---|---|
| Buyer Booking Link | `{{custom_values.buyer_booking_link}}` | https://zerubtowers.com/buy/book |
| Seller Booking Link | `{{custom_values.seller_booking_link}}` | https://zerubtowers.com/sell/book |
| Buyer Guide Link | `{{custom_values.buyer_guide_link}}` | https://zerubtowers.com/assets/docs/central-maryland-buyer-roadmap.pdf |

The Buyer Guide Link does not work today. The `assets/docs` folder is held back from the live site. It must be live before B-E3 and B-E5 go out.

### 2.4 Tags

Settings → Tags. All lower case, with hyphens.

| Tag | Who adds it | What it means |
|---|---|---|
| `buyer-plan` | B1 | Opted in on `/buy`. |
| `seller-real-number` | S1 | Opted in on `/sell`. Starts the home value clock (S9). |
| `sms-consent-form` | B1, S1 | Agreed to informational texts on a site form. |
| `replied` | 00-A | Sent us a text or an email. Sequences check this tag and stop nudging. |
| `call-booked` | B2, S2 | Has a call on the calendar. |
| `no-show` | B4, S4 | Missed the call. |
| `call-done` | B5, S5 | Took the call. |
| `value-ready` | **John, by hand** | The home value is finished. Sends S-S2 and S-E2. |
| `buyer-nurture` | workflows | Starts the buyer 90-day follow-up. |
| `seller-nurture` | workflows | Starts the seller 90-day follow-up. |
| `client` | **John, by hand** | Signed a buyer or listing agreement. Stops all automation. |
| `not-interested` | **John, by hand** | Said no. Stops all automation. |
| `check-back-later` | **John, by hand** | Said "later". Stops all automation. John sets a task with the date. |
| `sms-opted-out` | 00-B | Texted STOP. Never text this person from any phone. |

### 2.5 Pipelines

Opportunities → Pipelines → Create Pipeline. Make two: **Buyer Leads** and **Seller Leads**. Same eight stages in both.

| Stage | Means | How a lead gets here |
|---|---|---|
| New Lead | Opted in. No reply and no call yet. | B1 / S1 at opt-in. B3 / S3 after a cancellation. |
| Talking | They replied. John is handling it by hand. | Any "Replied" branch. |
| Call Booked | A call is on the calendar. | B2 / S2. |
| No-Show | John called. They did not pick up. | B4 / S4. |
| Call Done | The call happened. John follows up by hand. | B5 / S5. |
| Nurture | In the 90-day follow-up. | B7 / S7. |
| Active Client | Signed a buyer agreement or a listing agreement. | John, by hand. Add the tag `client` too. |
| Closed | Settled. | John, by hand. Mark the opportunity Won. |

"Not interested" is not a stage. John marks the opportunity **Lost**.

### 2.6 Calendars

Calendars → Calendar Settings → + New Calendar → Personal Booking. Make two.

| Setting | Buyer Plan Call | Real Number Call |
|---|---|---|
| Team member | John | John |
| Length | 15 minutes | 15 minutes |
| Where | Phone. John calls the lead. | Phone. John calls the lead. |
| Hours | [JOHN TO CONFIRM]. First slot 9 a.m. or later, last slot 7 p.m. or earlier. | Same. |
| Minimum scheduling notice | 2 hours | **24 hours.** John needs the time to prepare the number. |
| Auto-confirm new bookings | On | On |
| The calendar's own emails and texts to the lead | Off | Off |
| After booking, send them to | https://zerubtowers.com/buy/confirmed | https://zerubtowers.com/sell/confirmed |
| Booking form | Name, email, phone. Show the same consent line as the site form. | Same. |

Why each one matters:

- **Auto-confirm on.** The workflows start on the status "Confirmed". If new bookings arrive as unconfirmed, nothing is sent.
- **Calendar's own messages off.** The workflows send the confirmation and reminders. With both on, the lead gets everything twice.
- **Hours.** Reminders go out between 8 a.m. and 8 p.m. A 9 a.m. first slot keeps the 1-hour reminder inside that window.
- **Same email or phone.** The calendar asks for name, email and phone again. If the lead types the same email or phone, GHL adds the booking to the same contact.

Where these live: the calendar editor has the sections Basic details, Staff & location, Availability, Booking rules and Advanced settings. The redirect is under Advanced settings → Form & confirmation → Confirmation page. The embed code is under the calendar's **Share** button → Embed Code.

---

## 3. Getting leads into GHL

**Today the site forms send their data nowhere.** The script (`main.js`) stops the submit and moves to the next page. One of the two options below has to be added by a developer. Neither is done. Both need a small change to site files.

### 3.1 Option A: External Tracking script + "Form Submitted" trigger. Try this first.

No charge per lead. One script tag.

1. GHL: Settings → External Tracking → Copy Script.
2. Site: a developer pastes it just before `</body>` on `/buy` and `/sell`.
3. Submit each form once with test details.
4. GHL: Sites → Forms → Submissions → External Forms. Both test entries should be there, with a contact created for each.
5. In workflows B1 and S1, add the form trigger. It is named **Form Submitted** (the External Tracking help page calls it the "Form Submission" trigger). Filter by page path: `/buy` for B1, `/sell` for S1.

Two things are not documented and must be tested:

- **Does the script catch these forms at all?** The site handles the submit in JavaScript and leaves the page at once. If no entry shows up in step 4, use Option B.
- **Do the extra fields reach the contact?** GHL fills name, email and phone. Check whether `timeline`, `preapproved` and `address` land in the four custom fields. If not, use Option B. The seller emails need `address`.

### 3.2 Option B: Inbound Webhook trigger

Certain, and you map every field yourself. Two costs: it is a premium trigger (GHL bills a small amount each time it runs; check current pricing), and it needs a few lines of code.

1. GHL: in B1, add the trigger **Inbound Webhook**. Copy its URL. Do the same in S1. Each workflow has its own URL.
2. Site: a developer changes the submit code in `main.js` so that, before it moves to the next page, it sends the form to that URL as JSON. Field names stay exactly as they are (one word each, no spaces, which the webhook needs).

   What `/buy` sends:

   ```json
   {"first": "Michael", "email": "michael@example.com", "phone": "(443) 555-0100", "timeline": "3–6 months", "preapproved": "Not yet"}
   ```

   What `/sell` sends:

   ```json
   {"address": "123 Example St, Laurel, MD 20724", "first": "Michael", "email": "michael@example.com", "phone": "(443) 555-0100", "timeline": "Just curious"}
   ```

3. GHL: send one test from the live form. In the trigger, fetch the sample request, pick it as the **Mapping Reference**, and save.
4. GHL: make the first action **Create Contact** (some accounts label it Create/Update Contact). Map each field from the webhook data using the picker. It needs an email or a phone to work.

A note for the developer: a browser posting JSON straight to another domain can be blocked by the browser (CORS). If the test in step 3 never arrives, send the form to a small server function on Vercel and let that forward it to GHL. Not built.

Last resort: rebuild both forms in GHL's form builder and embed them. The **Form Submitted** trigger then works with no code, but the pages lose their current look.

### 3.3 The booking page: swap the form for the GHL calendar

On `/buy/book`, a developer replaces the day-and-time form with the embed code for **Buyer Plan Call**. On `/sell/book`, with **Real Number Call**.

After that, a booking fires the **Appointment Status** trigger. That starts B2 or S2. Nothing else is needed.

---

## 4. Rules for every workflow

### 4.1 Settings (the Settings tab inside each workflow)

| Setting | Value |
|---|---|
| Allow re-entry | On |
| Stop on response | **Off, in every workflow.** Replies are handled with the `replied` tag (4.3). If this is on, the "Replied" branches never run. |
| Timezone | Account timezone |
| Time Window | See 4.2 |
| Sender | From name John Oluyemi. From email as in 2.1. From number: the A2P number. |

### 4.2 Send window (quiet hours)

Settings tab → Time Window. GHL holds texts and emails until the window opens. Waits, tags and stage moves are not held.

| Workflows | Window |
|---|---|
| B1, B4, B6, B7, S1, S4, S6, S7, S8 | 9:00 AM to 8:00 PM, every day [JOHN TO CONFIRM: Sundays] |
| B2, S2 (confirmation and reminders) | 8:00 AM to 8:00 PM, every day |
| 00-A, 00-B, 00-C, B3, B5, S3, S5, S9 | None. They send nothing to the lead. |

A lead who opts in at 11 p.m. gets the first text at 9 a.m.

### 4.3 The "Replied?" check

One small workflow (00-A) adds the tag `replied` whenever a lead sends a text or an email. The sequences look for that tag before each nudge.

Where a workflow below says **Replied?**, add:

- **If/Else** → condition: Contact Details → Tags → Includes → `replied`.
- The branch where the tag is present is the **Replied** branch.
- The other branch (GHL names it "None") is the **No reply** branch.

Each sequence removes the `replied` tag when it starts, so an old reply does not stop a new sequence.

GHL also has a built-in way: a **Wait** step set to "The contact to reply" with a Timeout. It watches one channel only. The tag catches texts and emails, so this plan uses the tag.

### 4.4 The "Move opportunity" step

Where a workflow below says **Move opportunity → [stage]**, build it one of two ways. It depends on what your action list shows.

- **If the list has "Create/Update Opportunity":** one action. Pick the pipeline and the stage. Turn on "Allow opportunity to move to any previous stage". Leave duplicates off.
- **If it only has the separate actions:**
  1. **Find Opportunity.** Filter: Pipeline is Buyer Leads (or Seller Leads). Pick the latest match. It makes two branches.
  2. Under **Opportunity Found**: **Update Opportunity** → set the stage. Turn on "Allow Opportunity to Move to Any Previous Stage". Carry on with the rest of the workflow under this branch.
  3. Under **Opportunity Not Found**: **Create Opportunity** in that pipeline and stage. Then **Go To** → the step right after Update Opportunity.

The second way looks long. It is the same three boxes every time.

### 4.5 How a booking stops everything else

B2 and S2 start with **Remove from Workflow**. The moment someone books, they leave the nudges, the no-show sequence and the nurture. They get the confirmation and reminders, and nothing else.

GHL also has a Goal Event action that can do this inside one workflow. It would have to be added to every workflow. One removal step in B2 and S2 does the same job in one place.

### 4.6 STOP and DND

- A lead who texts STOP (or UNSUBSCRIBE, CANCEL, END, QUIT) is blocked at once by the phone system. GHL puts a permanent DND on the contact. GHL then skips every text step for that contact, in every workflow, on its own.
- Nobody on the team can lift that block. Only the lead can, by texting START.
- Workflow 00-B tags the contact `sms-opted-out` and alerts John.
- Emails keep going. Email is a separate channel with its own unsubscribe link. [JOHN TO CONFIRM]
- "Please stop texting me", "remove me", "wrong number": the system does not catch these. John turns on DND for SMS by hand, right away. The reply tables in `buyer.md` and `seller.md` say this too.

### 4.7 How many texts, and when

- Hours: 9 a.m. to 8 p.m. Eastern. Reminders 8 a.m. to 8 p.m.
- Nudges and check-ins: at most one text a day. A seller can get two on day one: the first text, then "your home value is ready".
- The 24-hour reminder only goes to people who booked 2 or more days ahead. Everyone else just got the confirmation.
- After a missed call, the email goes at once and the first text waits a day.
- Built this way, no normal path sends more than 3 automated texts in any 24 hours.
- **Two rare cases can reach 4 or 5.** A lead who books a same-day call, misses it and re-books for the next morning. A seller whose value is ready within the hour and who then books the first open slot. In both, the extra texts answer something the lead just did.
- Maryland's Stop the Spam Calls Act (in force since January 1, 2024) limits *solicitation* calls and texts to 8 a.m. to 8 p.m., and to three in 24 hours to the same person on the same subject. It also needs written consent for automated ones.
- A confirmation and a reminder for a call the lead booked are normally service messages, not solicitations. That is a legal call, not a marketing one. [JOHN TO CONFIRM with the broker or an attorney]
- **Safe switch:** if the answer is "reminders count", swap the four reminder texts (B-S5, B-S6, S-S5, S-S6) for emails. That takes reminders out of the count.

This is not legal advice.

---

## 5. The 19 workflows

Automation → Workflows → + Create Workflow → Start from Scratch.

| # | Name | Starts when | Sends to the lead |
|---|---|---|---|
| 00-A | Reply alert | A lead sends a text or an email | Nothing |
| 00-B | Texts stopped | A contact's DND for SMS is turned on | Nothing |
| 00-C | Stop everything | John adds `client`, `not-interested` or `check-back-later` | Nothing |
| B1 | New buyer lead | `/buy` form is submitted | B-E1 to B-E4, B-S1 to B-S3 |
| B2 | Buyer call booked | Buyer Plan Call is confirmed | B-S4, B-E5, B-S5, B-S6 |
| B3 | Buyer call cancelled | Buyer Plan Call is cancelled | Nothing |
| B4 | Buyer no-show | John marks No-show | B-E6, B-S7, B-S8 |
| B5 | Buyer call done | John marks Showed | Nothing |
| B6 | Buyer check-in texts | Tag `buyer-nurture` is added | B-S9 to B-S12 |
| B7 | Buyer nurture emails | Tag `buyer-nurture` is added | B-N1 to B-N8 |
| S1 | New seller lead | `/sell` form is submitted | S-E1, S-S1 |
| S2 to S7 | Seller copies of B2 to B7 | See 5.4 | See 5.4 |
| S8 | Home value ready | John adds the tag `value-ready` | S-E2 to S-E4, S-S2, S-S3 |
| S9 | Home value clock | Tag `seller-real-number` is added | Nothing |

Action names are in **bold**. "John" as the recipient of an **Internal Notification** means: send by SMS and in-app notification to John's user.

### 5.1 Shared workflows

#### 00-A · Reply alert

- Trigger: **Customer Replied**. No filters.

1. **Add Contact Tag:** `replied`
2. **Internal Notification** → John: `Reply from {{contact.first_name}} {{contact.phone}}: {{message.body}}`

It ends at once, so it can fire again on the next reply.

#### 00-B · Texts stopped

- Trigger 1: **Contact DND**. DND Direction: Outbound. DND Flag: Enabled DND for Specific Channels. Channels: SMS.
- Trigger 2 (same workflow): **Contact DND**. DND Flag: Enabled DND for All Channels.

1. **Wait:** 1 minute. (Lets 00-A finish first.)
2. **Remove Contact Tag:** `replied`
3. **Add Contact Tag:** `sms-opted-out`
4. **Internal Notification** → John: `{{contact.first_name}} {{contact.phone}} opted out of texts. Do not text them from any phone, including your own. Emails continue unless you add the tag not-interested.`

#### 00-C · Stop everything

- Triggers (three, same workflow): **Contact Tag** → Tag Added → `client`. The same for `not-interested`. The same for `check-back-later`.

1. **Remove from Workflow** → All Except Current Workflow
2. **Remove Contact Tag:** `buyer-nurture`, `seller-nurture`, `replied`

John does the rest by hand: stage or Lost status, and for "later" a task with the date.

### 5.2 Buyer workflows

#### B1 · New buyer lead

- Trigger: section 3 (Option A: **Form Submitted**, page path `/buy`. Option B: **Inbound Webhook**).
- Time Window: 9 AM to 8 PM.

1. Option B only: **Create Contact.** First Name ← `first`. Email ← `email`. Phone ← `phone`. Buy Timeline ← `timeline`. Preapproved ← `preapproved`.
2. **Add Contact Tag:** `buyer-plan`, `sms-consent-form`
3. **Remove Contact Tag:** `replied`
4. **Add to Notes:** `Opted in on zerubtowers.com/buy on {{right_now.middle_endian_date}}. Agreed to informational calls and texts (consent line under the form). Timeline: {{contact.buy_timeline}}. Preapproved: {{contact.preapproved}}.`
5. **Create Opportunity:** pipeline Buyer Leads, stage New Lead, source "Website /buy". Duplicates off.
6. **Internal Notification** → John: `New buyer lead: {{contact.first_name}}, {{contact.phone}}. Timeline: {{contact.buy_timeline}}. Preapproved: {{contact.preapproved}}. First text goes out in 5 minutes.`
7. **Wait:** 5 minutes. (If they book in that time, B2 pulls them out of this workflow.)
8. **Send Email:** B-E1
9. **Send SMS:** B-S1
10. **Wait:** 1 day
11. **Replied?**
    - Replied → **R1. Move opportunity → Talking.** Then **R2. Wait:** 7 days. Then **R3. Add Contact Tag:** `buyer-nurture`. End.
    - No reply → carry on.
12. **Send Email:** B-E2
13. **Send SMS:** B-S2
14. **Wait:** 2 days
15. **Replied?** Replied → **Go To** R1. No reply → carry on.
16. **Send Email:** B-E3
17. **Send SMS:** B-S3
18. **Wait:** 2 days
19. **Replied?** Replied → **Go To** R1. No reply → carry on.
20. **Send Email:** B-E4
21. **Wait:** 2 days
22. **Replied?** Replied → **Go To** R1. No reply → carry on.
23. **Add Contact Tag:** `buyer-nurture`. End.

#### B2 · Buyer call booked

- Trigger: **Appointment Status**. In Calendar: Buyer Plan Call. Appointment Status: Confirmed.
- Time Window: 8 AM to 8 PM.

1. **Remove from Workflow** → Another Workflow → B1, B3, B4, B5, B6, B7. (One action if it lets you pick several. Otherwise one action each.)
2. **Remove Contact Tag:** `buyer-nurture`, `no-show`, `call-done`, `replied`
3. **Add Contact Tag:** `call-booked`
4. **Internal Notification** → John: `Buyer call booked: {{contact.first_name}}, {{appointment.start_time}}, {{contact.phone}}.`
5. **Send SMS:** B-S4
6. **Send Email:** B-E5
7. **Move opportunity → Call Booked**
8. **Wait** → An upcoming appointment or booking → Before → 48 hours. Under "If this date has already passed", pick "Go to specific step" and choose step 10. (A call booked less than 2 days ahead skips the 24-hour reminder. They just got the confirmation.)
9. **Wait** → An upcoming appointment or booking → Before → 24 hours. Then **Send SMS:** B-S5
10. **Wait** → An upcoming appointment or booking → Before → 1 hour. Under "If this date has already passed", pick "Skip all outbound communication actions till next wait or event start date action". Then **Send SMS:** B-S6
11. **Wait** → An upcoming appointment or booking → After → 2 hours
12. **Internal Notification** → John: `Did {{contact.first_name}} take the call? Open the appointment and mark it Showed or No-show. The follow-up only starts after you do.`

Step 12 only arrives if John has not marked the call. Marking it starts B4 or B5, and both pull the contact out of B2.

#### B3 · Buyer call cancelled

- Trigger: **Appointment Status**. In Calendar: Buyer Plan Call. Appointment Status: Cancelled.

1. **Remove from Workflow** → Another Workflow → B2. (Stops the reminders.)
2. **Remove Contact Tag:** `call-booked`
3. **Internal Notification** → John: `{{contact.first_name}} cancelled the buyer call set for {{appointment.start_time}}.`
4. **Add Task** → John. Title: `Re-book the buyer call with {{contact.first_name}}`. Due in 1 day.
5. **Move opportunity → New Lead**
6. **Wait:** 3 days
7. **Add Contact Tag:** `buyer-nurture`

If they book again inside the 3 days, B2 pulls them out before step 7.

#### B4 · Buyer no-show

- Trigger: **Appointment Status**. In Calendar: Buyer Plan Call. Appointment Status: No-show.
- Time Window: 9 AM to 8 PM.

1. **Remove from Workflow** → Another Workflow → B2
2. **Remove Contact Tag:** `call-booked`, `replied`
3. **Add Contact Tag:** `no-show`
4. **Send Email:** B-E6
5. **Move opportunity → No-Show**
6. **Wait:** 1 day
7. **Replied?**
   - Replied → **R1. Move opportunity → Talking.** Then **R2. Wait:** 7 days. Then **R3. Add Contact Tag:** `buyer-nurture`. End.
   - No reply → carry on.
8. **Send SMS:** B-S7
9. **Wait:** 2 days
10. **Replied?** Replied → **Go To** R1. No reply → carry on.
11. **Send SMS:** B-S8
12. **Wait:** 3 days
13. **Add Contact Tag:** `buyer-nurture`

The email goes at once. The first text waits a day. The lead already had a reminder text that day, and anyone who re-books from the email never needs it (B2 pulls them out).

#### B5 · Buyer call done

- Trigger: **Appointment Status**. In Calendar: Buyer Plan Call. Appointment Status: Showed.

1. **Remove from Workflow** → Another Workflow → B2
2. **Remove Contact Tag:** `call-booked`
3. **Add Contact Tag:** `call-done`
4. **Add Task** → John. Title: `Follow up with {{contact.first_name}} after the buyer call`. Description: `Signed a buyer agreement? Add the tag client. Said no? Add not-interested. Said later? Add check-back-later.` Due in 1 day.
5. **Move opportunity → Call Done**
6. **Wait:** 7 days
7. **Add Contact Tag:** `buyer-nurture`

If John adds `client`, `not-interested` or `check-back-later` inside the 7 days, 00-C pulls them out before step 7.

#### B6 · Buyer check-in texts

- Trigger: **Contact Tag** → Tag Added → `buyer-nurture`.
- Time Window: 9 AM to 8 PM.

1. **Remove Contact Tag:** `replied`
2. **Wait:** 14 days
3. **Replied?** Replied → **T1. Move opportunity → Talking.** End. No reply → carry on.
4. **Send SMS:** B-S9
5. **Wait:** 16 days
6. **Replied?** Replied → **Go To** T1. No reply → carry on.
7. **Send SMS:** B-S10
8. **Wait:** 30 days
9. **Replied?** Replied → **Go To** T1. No reply → carry on.
10. **Send SMS:** B-S11
11. **Wait:** 30 days
12. **Replied?** Replied → **Go To** T1. No reply → carry on.
13. **Send SMS:** B-S12

Once they reply, the check-in texts stop for good. John has the conversation. The emails in B7 keep going.

#### B7 · Buyer nurture emails

- Trigger: **Contact Tag** → Tag Added → `buyer-nurture`.
- Time Window: 9 AM to 8 PM.

1. **Move opportunity → Nurture**
2. **Wait:** 7 days → **Send Email:** B-N1
3. **Wait:** 10 days → **Send Email:** B-N2
4. **Wait:** 7 days → **Send Email:** B-N3
5. **Wait:** 11 days → **Send Email:** B-N4
6. **Wait:** 10 days → **Send Email:** B-N5
7. **Wait:** 10 days → **Send Email:** B-N6
8. **Wait:** 15 days → **Send Email:** B-N7
9. **Wait:** 15 days → **Send Email:** B-N8
10. **Wait:** 7 days
11. **Add Task** → John. Title: `90-day follow-up finished: {{contact.first_name}}`. Description: `Keep in touch by hand, or mark the opportunity Lost.` Due in 1 day.
12. **Remove Contact Tag:** `buyer-nurture`

Known shortcut: a lead who books a call and later falls back into nurture starts again at B-N1. Fine for now. Split the series if repeats become a complaint.

### 5.3 Seller workflows built from scratch

#### S1 · New seller lead

- Trigger: section 3 (Option A: **Form Submitted**, page path `/sell`. Option B: **Inbound Webhook**).
- Time Window: 9 AM to 8 PM.

1. Option B only: **Create Contact.** First Name ← `first`. Email ← `email`. Phone ← `phone`. Property Address ← `address`. Sell Timeline ← `timeline`.
2. **Add Contact Tag:** `seller-real-number`, `sms-consent-form`. (The first tag starts S9, the clock.)
3. **Remove Contact Tag:** `replied`
4. **Add to Notes:** `Opted in on zerubtowers.com/sell on {{right_now.middle_endian_date}}. Agreed to informational calls and texts (consent line under the form). Property: {{contact.property_address}}. Timeline: {{contact.sell_timeline}}.`
5. **Create Opportunity:** pipeline Seller Leads, stage New Lead, source "Website /sell". Duplicates off.
6. **Add Task** → John. Title: `Prepare home value: {{contact.property_address}}`. Description: `The site promises it within 24 hours. When it is done, add the tag value-ready to this contact.` Due in 1 day.
7. **Internal Notification** → John: `New seller lead: {{contact.first_name}}, {{contact.property_address}}, {{contact.phone}}. Timeline: {{contact.sell_timeline}}. Home value due in 24 hours. Add the tag value-ready when it is done.`
8. **Wait:** 5 minutes. (If they book in that time, S2 pulls them out of this workflow.)
9. **Send Email:** S-E1
10. **Send SMS:** S-S1

It ends here on purpose. The next message to the lead waits for John (S8).

#### S8 · Home value ready

- Trigger: **Contact Tag** → Tag Added → `value-ready`.
- Time Window: 9 AM to 8 PM.

1. **If/Else:** Tags → Includes → `call-booked`.
   - Yes → End. They get the number on the call.
   - No → carry on.
2. **Remove Contact Tag:** `replied`
3. **Send Email:** S-E2
4. **Send SMS:** S-S2
5. **Wait:** 2 days
6. **Replied?**
   - Replied → **R1. Move opportunity → Talking.** Then **R2. Wait:** 7 days. Then **R3. Add Contact Tag:** `seller-nurture`. End.
   - No reply → carry on.
7. **Send Email:** S-E3
8. **Send SMS:** S-S3
9. **Wait:** 2 days
10. **Replied?** Replied → **Go To** R1. No reply → carry on.
11. **Send Email:** S-E4
12. **Wait:** 3 days
13. **Replied?** Replied → **Go To** R1. No reply → carry on.
14. **Add Contact Tag:** `seller-nurture`

To send "your home value is ready" again after a refresh: remove the tag `value-ready`, then add it again.

#### S9 · Home value clock

- Trigger: **Contact Tag** → Tag Added → `seller-real-number`.
- Time Window: none. These alerts go to John only.

1. **Wait:** 20 hours
2. **If/Else:** Tags → Includes → `value-ready`. Yes → End. No → carry on.
3. **Internal Notification** → John: `Home value for {{contact.property_address}} ({{contact.first_name}}) is due in 4 hours. Add the tag value-ready when it is done.`
4. **Wait:** 4 hours
5. **If/Else:** Tags → Includes → `value-ready`. Yes → End. No → carry on.
6. **Internal Notification** → John: `Overdue: home value for {{contact.property_address}}. The site promises 24 hours. Text {{contact.first_name}} an update yourself.`

Nothing here goes to the lead. If John is late, the lead hears from John, not from a robot pretending the number is ready.

### 5.4 Seller workflows copied from the buyer set

Duplicate each buyer workflow. Rename it. Change only what this table lists. Everywhere: pipeline **Seller Leads** instead of Buyer Leads, and `seller-nurture` instead of `buyer-nurture`.

| New workflow | Copy of | Trigger | Messages | Also change |
|---|---|---|---|---|
| S2 · Seller call booked | B2 | Appointment Status, In Calendar: Real Number Call, Confirmed | B-S4 → S-S4. B-E5 → S-E5. B-S5 → S-S5. B-S6 → S-S6. | Step 1 removes from S1, S3, S4, S5, S6, S7, S8. **Not S9.** The clock must keep running. Step 4 alert: add "Have the home value ready before the call." |
| S3 · Seller call cancelled | B3 | Real Number Call, Cancelled | None | Step 1 removes from S2. Task title: "Re-book the pricing call with..." |
| S4 · Seller no-show | B4 | Real Number Call, No-show | B-E6 → S-E6. B-S7 → S-S7. B-S8 → S-S8. | Step 1 removes from S2. |
| S5 · Seller call done | B5 | Real Number Call, Showed | None | Step 1 removes from S2. Task: "Follow up with ... after the pricing call. Signed a listing agreement? Add the tag client." |
| S6 · Seller check-in texts | B6 | Tag Added: `seller-nurture` | B-S9 to B-S12 → S-S9 to S-S12 | Nothing else. |
| S7 · Seller nurture emails | B7 | Tag Added: `seller-nurture` | B-N1 to B-N8 → S-N1 to S-N8 | Last step removes `seller-nurture`. |

In S2, never use "All Workflows" or "All Except Current Workflow" in step 1. Either one would stop the home value clock.

---

## 6. What John does by hand

Automation does the chasing. These five things only John can do.

1. **After every call, mark it.** Open the appointment. Set it to **Showed** or **No-show**. The follow-up cannot start until he does. GHL nudges him 2 hours after the call time.
2. **Every seller lead: prepare the home value within 24 hours.** Then add the tag `value-ready`. Nothing tells the seller it is ready until that tag goes on.
3. **Answer replies.** He gets an alert for each one. The scripts are in `buyer.md` and `seller.md`. When someone agrees to a call, he books it in the GHL calendar himself. GHL sends the confirmation.
4. **Tag the outcome.** `client`, `not-interested` or `check-back-later`. Each one stops all automation for that person.
5. **Respect STOP everywhere.** Anyone tagged `sms-opted-out` gets no texts from any phone. Anyone who says "stop" in their own words gets DND for SMS switched on by hand.

One more. **People John adds by hand** (a referral, a sign call) have not agreed to texts on a form. Before booking them into either calendar, get their OK to text. If there is none, turn on DND for SMS on that contact first. They still get the emails.

---

## 7. Build checklist

**A. Decide (John)**

- [ ] Go through section 10. Every [JOHN TO CONFIRM] has an answer.

**B. Settings (VA)**

- [ ] Settings → Business Profile: time zone US Eastern. Duplicate contacts off.
- [ ] Settings → Phone System: the A2P campaign shows as approved. Note the sending number.
- [ ] Settings → Email Services: add the sending domain. Send the DNS records to whoever manages zerubtowers.com. Wait until it shows as verified.
- [ ] Settings → Custom Fields: add the 4 fields (2.2). Check each merge field name.
- [ ] Settings → Custom Values: add the 3 values (2.3).
- [ ] Settings → Tags: add the 14 tags (2.4).
- [ ] Opportunities → Pipelines: create Buyer Leads and Seller Leads, 8 stages each (2.5).
- [ ] Calendars → Calendar Settings → + New Calendar → Personal Booking: Buyer Plan Call, then Real Number Call (2.6).

**C. Messages (VA)**

- [ ] Marketing → Emails → Templates: make one plain template with the signature and the footer.
- [ ] Clone it 28 times. For each email paste the subject, the preview text and the body. Swap each `[BUTTON: ...]` line for a real button and set its link.
- [ ] Texts are pasted straight into each Send SMS step. Pick merge fields from the menu. Check no curly quotes or long dashes came across.

**D. Workflows (VA).** Leave each one in Draft until section 8.

- [ ] Build 00-A, 00-B and 00-C.
- [ ] Build B1 to B7, in order.
- [ ] Duplicate B2 to B7 as S2 to S7. Apply the table in 5.4.
- [ ] Build S1, S8 and S9.
- [ ] In every workflow, open the Settings tab and apply 4.1 and 4.2.
- [ ] Count them: 19.

**E. Connect the site (developer)**

- [ ] Option A or B from section 3. Test it.
- [ ] Put the calendar embeds on `/buy/book` and `/sell/book`.
- [ ] Add a line about these forms to the Terms and Privacy pages (they describe opt-in by chat widget only).

**F. Test (VA and John)**

- [ ] Publish the workflows. Run every test in section 8 with John's own phone and email.
- [ ] Put back any wait you shortened for testing.

**G. Go live**

- [ ] Section 9.

---

## 8. Test plan

Use a test contact with John's own mobile number and email. To test fast, shorten a wait to a few minutes, test, then put the real value back. Each workflow has **Execution Logs** that show what ran for a contact.

| # | Do this | You should see |
|---|---|---|
| 1 | Submit the `/buy` form. | A contact with first name, email, phone, Buy Timeline and Preapproved filled in. Tags `buyer-plan` and `sms-consent-form`. A note. An opportunity in New Lead. An alert on John's phone. After 5 minutes: B-E1 and B-S1. |
| 2 | Read B-S1 on the phone. | "John with Zerub Towers" once. "Reply STOP to opt out" once. One part, not two. The name is filled in. No `{{ }}` showing. |
| 3 | Reply "Laurel" to B-S1. | An alert with the reply text. The tag `replied`. At the next check: no B-S2, and the opportunity moves to Talking. |
| 4 | New test contact. Submit the form, then book a call on `/buy/book` inside 5 minutes. | B-S4 and B-E5 only. No B-E1, no B-S1. Tag `call-booked`. Stage Call Booked. The date in B-S4 reads well and the text is one part. |
| 5 | In B2, set step 8 to 3 hours and step 9 to 2 hours for this test. Book a call 4 hours ahead. | B-S5 two hours before, with the right day name and time. B-S6 one hour before. Then put 48 and 24 back. Last, book a call for tomorrow: the Execution Logs show the contact jumping straight to the 1-hour wait, with no B-S5. |
| 6 | Reschedule that call. | One new confirmation. One set of reminders, at the new time. B3 does not run. If reminders double up, tell the builder: this is the one behaviour HighLevel's help pages leave unclear. |
| 7 | Cancel a call. | No reminders after that. An alert and a task for John. Stage back to New Lead. |
| 8 | Mark a call No-show. | B-E6 at once. Stage No-Show. One day later, B-S7. Two days after that, B-S8. |
| 9 | Mark a call Showed. | No text to the lead. A task for John. Stage Call Done. |
| 10 | Text STOP from the test phone. | The system's opt-out reply. The contact shows DND for SMS. Tag `sms-opted-out`. An alert for John. The next text step is skipped. Then text START to undo it. |
| 11 | Submit the `/sell` form. | Property Address and Sell Timeline filled in. A task "Prepare home value". S-E1 shows the address. S-S1 arrives. Nothing says the value is ready. |
| 12 | Add the tag `value-ready` to that contact. | S-E2 and S-S2. Not before. |
| 13 | New seller test contact. Do not add `value-ready`. (Shorten the S9 waits.) | The "due in 4 hours" alert, then the "overdue" alert, to John only. |
| 14 | Submit a form at 9:30 p.m. | Nothing to the lead until 9 a.m. |
| 15 | Open every email on a phone. | The button works and goes to the right page. The footer and the unsubscribe link are there. The unsubscribe link works. The email is not in spam. |
| 16 | Add the tag `not-interested` to a contact that is mid-sequence. | Everything stops for that contact. |

---

## 9. Go-live gate

Do not publish to real leads until every line is true.

- [ ] A2P 10DLC campaign approved.
- [ ] The consent line on the forms matches what the campaign was approved for (sign-off item 8 in `offers.md`, item 12 below).
- [ ] Terms and Privacy pages mention the forms.
- [ ] Every item in section 10 answered.
- [ ] All 16 tests in section 8 passed, and test waits put back.
- [ ] The developer has removed `buy`, `sell` and `assets/docs` from `.vercelignore`, and the pages are live.
- [ ] One real end-to-end run on the live site.

---

## 10. Needs John's sign-off

Items 1 to 8 are in `offers.md`. These are new.

9. **Sending email address.** GHL cannot send from the yahoo address. Pick an address on zerubtowers.com. Say who will add the DNS records.
10. **Texting hours and days.** Plan: 9 a.m. to 8 p.m. Eastern, every day. Reminders 8 a.m. to 8 p.m. Sundays: yes or no?
11. **Maryland texting law.** Ask the broker or an attorney to check this plan against the Stop the Spam Calls Act: the hours, the three-in-24-hours cap, and the consent wording on the forms. Ask one thing in particular: do a booking confirmation and call reminders count toward the cap? If yes, use the safe switch in 4.7.
12. **A2P campaign fit.** Does the approved campaign, and its sample messages, cover (a) a follow-up question after opt-in and (b) the 90-day check-in texts? If not, drop B-S9 to B-S12 and S-S9 to S-S12, or update the campaign first.
13. **Home value by email.** S-S2, S-S7 and S-E4 offer to email the number to a seller who does not want a call. OK? If not, those three need new wording.
14. **Promises the follow-up makes for John.** Answering replies himself. Telling a seller what he would fix and skip (S-N2). A fresh home value on request (S-S10, S-N8). Showing how he would line up a sale and a purchase (S-N6). Keep or cut each one.
15. **S-N1 says how John builds the number:** recent sales, plus what the owner tells him about updates and repairs. Confirm that is his method.
16. **The word "free".** The copy calls only the call and the home value free. It never calls John's representation free, and B-N4 and S-N4 say how he is paid. NAR's 2024 rules restrict calling an agent's services free. Have the broker check this wording. Include the "Get My Free Buyer Plan" button on `/buy`.
17. **Zillow review count.** "6 five-star reviews on Zillow" is typed into B-N4 and S-N4. Update both when the number changes.
18. **The Buyer Roadmap PDF.** B-E3 and B-E5 link to it. Page 3 mentions schools. Check it against fair housing guidance before it is emailed. The link must also be live.
19. **S-N7, the "behind on payments" email,** goes to every seller lead in nurture. OK to send? Is the CDPE wording right?
20. **Calendars and phone numbers.** The days and hours John takes calls. 24 hours' notice on the seller calendar. Which number he calls from. And is (443) 889-8013 the A2P number inside GHL, or his own cell? If it is his cell, texts to it happen outside GHL, and he must honour STOP by hand.
21. **The bot.** GHL's Conversation AI: on or off? Recommended at launch: off, or draft-only.
22. **Cost and site work.** Option B uses a paid premium trigger. Either option needs a developer. So do the calendar embeds.
23. **Emails after a text STOP.** Plan: texts stop, emails continue until they unsubscribe. OK?
24. **The calendar's booking form** collects a phone number. It needs the same consent line as the site forms.

---

## 11. Checked and not checked

**Checked against HighLevel's help center (December 2026):**

- Triggers: Appointment Status (and its filters In Calendar and Appointment Status), Customer Replied, Contact DND (and its DND Flag and Channels filters), Inbound Webhook (premium, JSON only, Mapping Reference), External Tracking (Settings → External Tracking, real HTML forms with an email field).
- Actions: Wait (set period; "An upcoming appointment or booking" with Before and After, and the "already passed" choices, including "Go to specific step"), Remove from Workflow (its four choices), Go To, Add Task (Title, Assign To, Due In), Create Opportunity, Find Opportunity, Update Opportunity (and the move-to-previous-stage switch), Goal Event.
- Workflow settings: Allow re-entry, Stop on response, Time Window (holds texts and emails only).
- Merge fields: `{{contact.first_name}}`, `{{contact.phone}}`, `{{appointment.start_time}}`, `{{appointment.only_start_time}}`, `{{appointment.day_of_week}}`, `{{message.body}}`, `{{right_now.middle_endian_date}}`.
- STOP: permanent DND, cannot be lifted by staff, the lead texts START to undo it. Workflows skip text steps for DND contacts.
- The "Make SMS compliant..." switches under Settings → Phone System → Messaging.

**From memory. Confirm in the account:**

- The exact wording inside If/Else for a tag condition (Contact Details → Tags → Includes).
- Whether the older one-step "Create/Update Opportunity" action is still in the list (4.4 covers both cases).
- The exact labels in the calendar editor for minimum scheduling notice, auto-confirm and the calendar's own notifications.
- Menu paths for Custom Fields, Custom Values, Tags, Pipelines and email templates.
- Where the duplicate-contact setting lives (2.1).
- The names of the Conversation AI modes.
- How `{{appointment.day_of_week}}` prints (full day name or short).

**Not documented. Must be tested (section 8):**

- Whether External Tracking catches forms that are handled in JavaScript, and whether the extra fields reach the contact (test 1, test 11).
- What a reschedule does to reminders already waiting (test 6).
- Whether the Time Window also holds John's own alerts overnight. Harmless either way.
- Whether GHL adds its own opt-out line on top of ours (test 2).
- Whether a browser can post to the Inbound Webhook directly (3.2).

**Not done, on purpose:**

- No reminder emails. The confirmation email carries the details and two reminder texts follow. Add a 24-hour reminder email if no-shows turn out to be a problem.
- No automatic "Lost" status. John marks it. Add it if he forgets.
- No lead scoring, no round-robin, no second user. One agent, one calendar.
