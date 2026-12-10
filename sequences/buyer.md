# Buyer sequences: The Buy With Confidence Plan

Draft. Not live until A2P 10DLC is approved and John signs off.

This file is the words: 12 texts and 14 emails.
The wiring (triggers, waits, tags) is in `ghl-journey.md`. Message IDs match in both files.

## Before you paste anything

- **Merge fields.** `{{contact.first_name}}` and the `{{appointment...}}` fields are standard GoHighLevel fields. The two `{{custom_values...}}` links are set up once (`ghl-journey.md`, section 2.3). Pick every field from the merge-field menu in GHL. Do not type them.
- **Texts stay plain.** Straight apostrophes. Hyphens only. No emoji. No links. One "fancy" character (a curly quote, a long dash, an emoji) turns a 1-part text into a 2 or 3-part text.
- **Emails have one call to action each.** Where the body says `[BUTTON: ...]`, put a real button there. The footer (address, license, unsubscribe) is set once in the template, not typed into each email.

## The whole sequence on one page

**Path 1. New lead, no call booked yet.** Stops the moment they book. Nudges stop when they reply.

| When | Text | Email |
|---|---|---|
| 5 minutes after opt-in | B-S1 | B-E1 |
| Day 1 | B-S2 | B-E2 |
| Day 3 | B-S3 | B-E3 |
| Day 5 | | B-E4 |
| Day 7 | Moves to the 90-day follow-up | |

**Path 2. Call booked.**

| When | Text | Email |
|---|---|---|
| At booking | B-S4 | B-E5 |
| 24 hours before the call (only if booked 2 or more days ahead) | B-S5 | |
| 1 hour before the call | B-S6 | |

**Path 3. No-show.** Starts when John marks the call "No-show".

| When | Text | Email |
|---|---|---|
| Right away | | B-E6 |
| 1 day later | B-S7 | |
| 2 days after that | B-S8 | |
| 3 days after that | Moves to the 90-day follow-up | |

**Path 4. The 90-day follow-up.** Days count from the day they enter "Nurture".

| Day | Text | Email |
|---|---|---|
| 7 | | B-N1 Know your numbers |
| 14 | B-S9 | |
| 17 | | B-N2 Maryland help |
| 24 | | B-N3 What to skip |
| 30 | B-S10 | |
| 35 | | B-N4 The offer |
| 45 | | B-N5 An offer that wins |
| 55 | | B-N6 Contract to keys |
| 60 | B-S11 | |
| 70 | | B-N7 The buyer agreement |
| 85 | | B-N8 Still planning to buy? |
| 90 | B-S12 | |

---

## Part 1: Texts (12)

### Rules every text follows

- The first text says who it is ("John with Zerub Towers") and how to stop ("Reply STOP to opt out"). So does the booking confirmation, because for some people that is the first text. So does each 90-day check-in.
- One question per text. The goal is a reply, not a click.
- No links. No all caps (only the word STOP). No offers. No deadlines.
- Sent 9 a.m. to 8 p.m. Eastern only. Call reminders: 8 a.m. to 8 p.m.
- Every text is about their request, their call or their home search. That is what they agreed to on the form.

### B-S1 · First text

When: 5 minutes after opt-in, if no call is booked yet.

```text
Hi {{contact.first_name}}, it's John with Zerub Towers. Got your buyer plan request. Quick question: which area are you hoping to buy in? Reply STOP to opt out.
```

### B-S2 · Day 1

When: 1 day later. No reply, no call booked.

```text
Hi {{contact.first_name}}, John with Zerub Towers. What's the biggest question on your mind about buying right now?
```

### B-S3 · Day 3

When: 2 days after B-S2. No reply, no call booked.

```text
Hi {{contact.first_name}}, John at Zerub Towers. Happy to just call you and walk through your buyer plan. What day works best for you?
```

### B-S4 · Call booked

When: the moment a call is booked.

```text
Hi {{contact.first_name}}, John with Zerub Towers. You're booked for {{appointment.start_time}}. I'll call you then. Anything you want me to cover? Reply STOP to opt out.
```

### B-S5 · 24-hour reminder

When: 24 hours before the call. Only sent when the call was booked 2 or more days ahead. Anyone who booked closer than that just got B-S4.

```text
Hi {{contact.first_name}}, John with Zerub Towers. Our call is {{appointment.day_of_week}} at {{appointment.only_start_time}}. I'll call you. Still good for you?
```

### B-S6 · 1-hour reminder

When: 1 hour before the call.

```text
Hi {{contact.first_name}}, John with Zerub Towers. I'll call you at {{appointment.only_start_time}} today. Is this still the best number to reach you?
```

### B-S7 · No-show, first text

When: 1 day after John marks the call "No-show". Not sent if they have already re-booked or replied. (The email B-E6 goes right away.)

```text
Hi {{contact.first_name}}, John with Zerub Towers. I called and missed you. No worries at all. Want to pick a new time?
```

### B-S8 · No-show, second text

When: 2 days after B-S7. No reply, no new booking.

```text
Hi {{contact.first_name}}, John at Zerub Towers. Still happy to do your buyer plan call. Is a morning or an afternoon better for you?
```

### B-S9 · Check-in, day 14

```text
Hi {{contact.first_name}}, John with Zerub Towers. Checking in on your home search. Are you still looking, or on pause for now? Reply STOP to opt out.
```

### B-S10 · Check-in, day 30

```text
Hi {{contact.first_name}}, John at Zerub Towers. Has anything changed with your plans to buy? Reply STOP to opt out.
```

### B-S11 · Check-in, day 60

```text
Hi {{contact.first_name}}, John with Zerub Towers. Anything about buying a home I can look into for you this week? Reply STOP to opt out.
```

### B-S12 · Check-in, day 90

```text
Hi {{contact.first_name}}, John at Zerub Towers. Should I keep checking in about your home search, or give you some space? Reply STOP to opt out.
```

### Text length check

One text part holds 160 characters. Every text below fits in one part.

Counted by script with a 7-letter first name ("Michael") and the longest date in GHL's documented format ("Wed, Dec 16, 2026 10:30 AM").

| Text | Characters | Parts | First name can be up to | Has opt-out line |
|---|---|---|---|---|
| B-S1 First text | 145 | 1 | 22 letters | yes |
| B-S2 Day 1 | 100 | 1 | 67 letters | no |
| B-S3 Day 3 | 119 | 1 | 48 letters | no |
| B-S4 Call booked | 155 | 1 | 12 letters | yes |
| B-S5 24-hour reminder | 105 | 1 | 62 letters | no |
| B-S6 1-hour reminder | 112 | 1 | 55 letters | no |
| B-S7 No-show, first text | 104 | 1 | 63 letters | no |
| B-S8 No-show, second text | 118 | 1 | 49 letters | no |
| B-S9 Check-in, day 14 | 135 | 1 | 32 letters | yes |
| B-S10 Check-in, day 30 | 101 | 1 | 66 letters | yes |
| B-S11 Check-in, day 60 | 122 | 1 | 45 letters | yes |
| B-S12 Check-in, day 90 | 130 | 1 | 37 letters | yes |

None go over 160. Two things can push one over:

- **B-S4 is the tight one (155).** A first name over 12 letters, or a longer date format in John's account, makes it 2 parts. Send a test and look at how `{{appointment.start_time}}` prints. If it is longer than the sample above, cut "I'll call you then."
- **GHL can add its own opt-out line and business name to a first text.** If it does, B-S1 and B-S4 become 2 parts and say "STOP" twice. Fix in `ghl-journey.md`, section 2.1.

### When they reply: what John (or the bot) says

Every reply sends John an alert. The automated nudges stop on their own once someone replies. From there a person takes over.

| They say | Reply with (edit to fit) | Then, in GHL |
|---|---|---|
| **Yes.** "Yes", "sure", "call me", a day or a time. | "Great. I have [day] at [time] or [day] at [time]. Which works better?" | When they pick, book it yourself in the **Buyer Plan Call** calendar. GHL sends the confirmation and the reminders. Do not send your own confirmation, or they get two. |
| **They answer your question.** An area, a worry, a timeline. | Answer in one or two lines. Then one question: "Want me to walk you through it on a quick call?" | Nothing. |
| **No.** "Not interested", "no thanks", "I already have an agent". | "No problem. I won't keep texting. You have my number if anything changes." | Add the tag `not-interested`. Mark the opportunity Lost. All automation stops. |
| **Later.** "Not now", "next year", "busy right now". | "No rush. When should I check back?" When they answer: "Got it. I'll check in then." | Add the tag `check-back-later`. Add a task with the date they gave. All automation stops until then. |
| **STOP.** Also stop, unsubscribe, cancel, end, quit. | Nothing. Do not reply. | Nothing. The phone system confirms the opt-out and GHL blocks texts to them for good. You get an alert. Never text them again from any phone, including your own. Only they can undo it, by texting START. |
| **Stop, in other words.** "Please stop texting me", "remove me", "wrong number". | Nothing by text. | Open the contact and turn on DND for SMS right away. Add the tag `not-interested`. |
| **"Who is this?"** | "This is John Oluyemi with Zerub Towers. You asked for a home-buying plan on my website. Want me to keep in touch, or leave you be?" | Follow their answer. |
| **HELP** | Nothing. | The phone system sends the help message set up with the A2P campaign. Check once that it names Zerub Towers and (443) 889-8013. |
| **A question about an area.** "Is it a good area?", "How are the schools?", "Is it safe?" | "I can't rate schools or safety. Fair housing rules. I can send you the official sources, plus prices and commute routes. Want that?" | Never describe who lives in an area. Never rate schools or safety. Stick to prices, home types, commute routes and public sources. |
| **A money question.** Rates, payments, "what can I afford?" | "That one is for a lender. Have you picked one yet?" | Do not quote rates or payments. |

Replies to emails get the same answers, by email.

**If GHL's Conversation AI bot is switched on** [JOHN TO CONFIRM: on or off]:

- Start in the draft-only mode (the bot suggests, John sends). Go automatic later, if ever.
- The bot may: thank them, say what the call covers, offer call times, confirm a time, say John will follow up.
- The bot may not: describe an area, schools, safety or who lives somewhere. Quote prices, home values, rates or payments. Promise a result. Give legal, tax or loan advice.
- The bot hands off to John on: any property or area question, any money question, any complaint, anything it is unsure about.
- The bot stops at once on STOP or any "stop" wording.
- Same style as John: one question per text, under 160 characters, no links, no all caps.

---

## Part 2: Emails (14)

### Set up once

- **From name:** John Oluyemi
- **From email:** an address on zerubtowers.com [JOHN TO CONFIRM]. GHL cannot send from the yahoo.com address (see `ghl-journey.md`, section 2.1).
- **Signature under every email:**
  John Oluyemi, REALTOR®, ABR®, CDPE · Zerub Towers LLC · (443) 889-8013
- **Footer on every email:**
  Zerub Towers LLC, 223 Old Line Ave, Laurel, MD 20724 · Licensed in Maryland, License #646727 · Brokered by Samson Properties, (703) 378-8810 · Equal Housing Opportunity · Unsubscribe link
- **Look:** plain, like a note from one person. No banners. One button.

Button destinations:

- **Book page** = `{{custom_values.buyer_booking_link}}` (zerubtowers.com/buy/book)
- **Roadmap** = `{{custom_values.buyer_guide_link}}` (the Buyer Roadmap PDF)
- **Call** = `tel:+14438898013`
- **Reply** = no button. The last lines of the email ask for the reply.

### B-E1 · Welcome

When: 5 minutes after opt-in, if no call is booked yet.

- **Subject:** {{contact.first_name}}, one step left for your buyer plan
- **Preview text:** Pick a time. I call you. 15 minutes.

```text
Hi {{contact.first_name}},

John Oluyemi here, with Zerub Towers.

You asked for a home-buying plan. Good move.

One step left: pick a time for our call.

It takes 15 minutes. I call you.

You leave knowing:

- What to do first (and what to skip)
- Which Maryland down-payment help you may qualify for
- How to get pre-approved before you shop
- How to make a strong offer without overpaying

The call is free. No pressure. No obligation.

[BUTTON: Pick a Time for My Call]

Talk soon,
John

P.S. I've been a licensed Maryland REALTOR® since 2014. I work in Howard, Anne Arundel, Prince George's and Baltimore County.
```

**CTA:** Button "Pick a Time for My Call" → book page

### B-E2 · What the call covers

When: day 1. No call booked.

- **Subject:** What happens on our 15-minute call
- **Preview text:** Three things. Then you decide what's next.

```text
Hi {{contact.first_name}},

Not sure what a "buyer plan" call is? Fair question.

Here is the whole thing:

1. You tell me your goal, your budget and your timeline.
2. I show you your first steps: pre-approval and down-payment help.
3. I show you how we find the right home and make a strong offer.

That's it. 15 minutes. I call you.

You leave with a plan.
What you do with it is up to you.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### B-E3 · The Buyer Roadmap

When: day 3. No call booked.

- **Subject:** Not ready to talk yet? Start here.
- **Preview text:** My Central Maryland Buyer Roadmap. Five steps, plain English.

```text
Hi {{contact.first_name}},

No call yet. That's fine.

Start with this instead: my Central Maryland Buyer Roadmap.

It's a short guide. Five steps, in plain English:

1. Know your numbers first
2. Look for Maryland help
3. Pick the right area
4. Make an offer that wins
5. From contract to keys

It's yours. Read it tonight.

[BUTTON: Get the Buyer Roadmap]

When you want a plan built around you, I'm one call away.

John
```

**CTA:** Button "Get the Buyer Roadmap" → Roadmap

### B-E4 · Last ask

When: day 5. No call booked.

- **Subject:** Still want your buyer plan?
- **Preview text:** Reply with one word. I'll take it from there.

```text
Hi {{contact.first_name}},

You asked me for a home-buying plan a few days ago.

I haven't heard back. And I don't want to fill your inbox.

So here is the easy version. Reply with one word:

"Plan" - I'll call you and we set it up.
"Later" - I'll check back when you're ready.
"No" - I'll stop asking.

Any answer is a good answer.

John
```

**CTA:** Reply with "Plan", "Later" or "No"

### B-E5 · Call booked

When: the moment a call is booked.

- **Subject:** You're booked: {{appointment.start_time}}
- **Preview text:** I call you. Here's how to get ready.

```text
Hi {{contact.first_name}},

You're booked.

When: {{appointment.start_time}} (Eastern time)
How: I call you at {{contact.phone}}
How long: 15 minutes

What happens:

1. I call you at the time you picked.
2. We talk through your goal, your budget and your timeline.
3. You leave with your plan. What you do next is up to you.

How to prepare:

- Pick a monthly payment you're comfortable with.
- List the towns or counties you like.
- Write down your must-haves and your questions.

Have these ready if you can:

- Your pre-approval letter, if you have one
- A rough idea of your down payment
- Your move date, or when your lease ends

Want a head start? Read my guide before we talk.

[BUTTON: Download the Buyer Roadmap]

To change your time, call or text me at (443) 889-8013.

John
```

**CTA:** Button "Download the Buyer Roadmap" → Roadmap

### B-E6 · No-show

When: right after John marks the call "No-show".

- **Subject:** We missed each other
- **Preview text:** No problem. Pick a new time.

```text
Hi {{contact.first_name}},

I called at the time we set and missed you.

No problem. Things come up.

Your buyer plan is still yours.
It still takes 15 minutes.

Pick a new time and I'll call you then.

[BUTTON: Pick a New Time]

John
```

**CTA:** Button "Pick a New Time" → book page

### B-N1 · Know your numbers

When: follow-up day 7.

- **Subject:** Before you look at a single house
- **Preview text:** Step 1: know your numbers.

```text
Hi {{contact.first_name}},

It's tempting to start with the listings.

Start with your numbers instead.
It saves you time. And it makes your offer stronger.

First, get pre-approved. Not just pre-qualified.

A pre-approval means a lender has checked your income, assets and credit. Sellers take it seriously.
A pre-qualification is only an estimate.

Then budget for more than the price:

- Down payment. It depends on your loan.
- Closing costs. Lender fees, title, settlement, taxes and prepaid items.
- Monthly costs. Mortgage, property taxes, insurance and any HOA or condo fees.
- A cushion. Money set aside for moving and first repairs.

Want help lining these up before you shop?
That's what the 15-minute buyer plan call is for.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### B-N2 · Maryland help

When: follow-up day 17.

- **Subject:** Maryland help for home buyers
- **Preview text:** Four programs to ask your lender about.

```text
Hi {{contact.first_name}},

Maryland has programs that can make buying easier.
Especially for first-time buyers.

Four to ask your lender about:

1. Maryland Mortgage Program (MMP). The state's home-buyer program. Home loans, plus down-payment and closing-cost help for eligible buyers.
2. Maryland HomeCredit. A mortgage credit certificate that can lower your federal income tax each year you have the loan.
3. County and employer programs. Some counties and employers add their own help on top of MMP.
4. First-time buyer transfer tax break. Maryland reduces the state transfer tax for first-time buyers buying a home they'll live in.

One caution. Programs, limits and amounts change often. They have income and price limits. Confirm the current rules with your lender before you count on them.

I'm not a lender. But I can show you where these fit in your plan.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### B-N3 · What to skip

When: follow-up day 24.

- **Subject:** 4 things to skip while you buy
- **Preview text:** Any of these can delay or derail your loan.

```text
Hi {{contact.first_name}},

Short one today.

While you are buying a home, don't do these four things without telling your lender first:

1. Open new credit cards
2. Finance a car
3. Change jobs
4. Move large sums of money

Any of these can delay or derail your loan.

That's it. Four things. Lender first.

Have a question about your own situation?
Hit reply and ask me.

John
```

**CTA:** Reply with your question

### B-N4 · The offer

When: follow-up day 35.

- **Subject:** The Buy With Confidence Plan: what you get
- **Preview text:** Six things. It starts with one 15-minute call.

```text
Hi {{contact.first_name}},

Here is what you get when you buy a home with me.

It starts with one 15-minute call.

1. Your buyer plan. Built around your goal, your budget and your timeline.
2. A "do this first" list. What to do first. What to skip.
3. A down-payment help check. Maryland and first-time buyer programs you may qualify for.
4. A pre-approval path. How to get pre-approved before you shop, so sellers take your offer seriously.
5. An offer strategy. A strong offer, priced on recent local sales.
6. A trained buyer's agent. I'm an Accredited Buyer's Representative (ABR®).

A few facts about me:

- Licensed Maryland REALTOR® since 2014
- 6 five-star reviews on Zillow
- I work in Howard, Anne Arundel, Prince George's and Baltimore County

The call is free. No pressure. No obligation.

If we work together after that, how I'm paid is spelled out in a written buyer agreement before we tour homes. I walk you through it in plain language.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### B-N5 · An offer that wins

When: follow-up day 45.

- **Subject:** How to make an offer that wins
- **Preview text:** Five parts of a strong offer. Price is only one.

```text
Hi {{contact.first_name}},

A winning offer is more than a big number.

Here are the five parts:

1. Lead with a strong pre-approval. From a lender who answers the phone.
2. Price it on real sales, not list prices. I pull the recent comparable sales for you.
3. Show you're serious with a solid earnest money deposit.
4. Be smart with contingencies. Keep the protections you need. Know which terms matter most to the seller.
5. Be flexible on the settlement date if you can. It often matters to sellers as much as price.

When you find the house, we build the offer together.

Want to be ready before you find it?

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### B-N6 · Contract to keys

When: follow-up day 55.

- **Subject:** What happens after the seller says yes
- **Preview text:** Contract to keys, step by step.

```text
Hi {{contact.first_name}},

The seller says yes. Now what?

Most purchases take about 30 to 45 days from an accepted offer to settlement.

Here is what happens in between:

1. Home inspection. A professional checks the house. We decide together what to ask the seller to fix or credit.
2. Appraisal. Your lender confirms the home's value supports the loan.
3. Loan approval. Send your lender documents quickly so nothing stalls.
4. Title and insurance. The title company checks ownership. You set up homeowners insurance.
5. Final walk-through. We check the home just before settlement.
6. Settlement. You sign at the title company and get your keys.

I walk you through each one.

Which step do you have questions about?
Hit reply and tell me.

John
```

**CTA:** Reply with the step you have questions about

### B-N7 · The buyer agreement

When: follow-up day 70.

- **Subject:** The paper you sign before we tour homes
- **Preview text:** Maryland's written buyer agreement, in plain language.

```text
Hi {{contact.first_name}},

Here is one thing to know before you tour homes.

In Maryland, you sign a written buyer agreement first.

It explains two things:

- What I do for you
- How I'm paid

I walk you through it in plain language before you sign anything.

Have questions about it? Ask me directly.

[BUTTON: Call or Text John: (443) 889-8013]

John
```

**CTA:** Button "Call or Text John: (443) 889-8013" → call

### B-N8 · Still planning to buy?

When: follow-up day 85.

- **Subject:** Still planning to buy, {{contact.first_name}}?
- **Preview text:** One word back and I'll know what to do.

```text
Hi {{contact.first_name}},

It's been a while since you asked for your buyer plan.

Plans change. So tell me where you are.

Reply with one word:

"Ready" - I'll call you and we build your plan.
"Later" - Tell me when, and I'll check back then.
"Done" - You bought, or your plans changed. I'll stop checking in.

Whatever you pick, thank you for reaching out.

John
```

**CTA:** Reply with "Ready", "Later" or "Done"

---

## Where every claim comes from

- Licensed since 2014, ABR®, CDPE, four counties, 6 five-star Zillow reviews, "15 minutes", "No pressure": the current site.
- Everything in B-N1, B-N2, B-N3, B-N5, B-N6 and B-N7: John's own Buyer Roadmap, close to word for word.
- Nothing else is claimed. No statistics. No testimonials. No promises about price or timing.
- "Free" is only ever said about the call, never about John's representation.
