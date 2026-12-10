# Seller sequences: The Real Number Plan

Draft. Not live until A2P 10DLC is approved and John signs off.

This file is the words: 12 texts and 14 emails.
The wiring (triggers, waits, tags) is in `ghl-journey.md`. Message IDs match in both files.

## The one rule that makes this sequence different

The site promises a home value **prepared by hand, within 24 hours.**

So no message ever says the number is ready until John says so.

John says so by adding one tag to the contact: `value-ready`.
That tag sends S-S2 and S-E2. Nothing else can.

Until then, GHL keeps John on the clock: a task at opt-in, an alert at 20 hours, an "overdue" alert at 24 hours.

Wording rule: it is a **home value** or an **estimate**. Never an appraisal.

## Before you paste anything

- **Merge fields.** `{{contact.first_name}}`, `{{contact.phone}}` and the `{{appointment...}}` fields are standard GoHighLevel fields. `{{contact.property_address}}` is a custom field and `{{custom_values.seller_booking_link}}` is a custom value (`ghl-journey.md`, sections 2.2 and 2.3). Pick every field from the merge-field menu in GHL. Do not type them.
- **Texts stay plain.** Straight apostrophes. Hyphens only. No emoji. No links. One "fancy" character (a curly quote, a long dash, an emoji) turns a 1-part text into a 2 or 3-part text.
- **Emails have one call to action each.** Where the body says `[BUTTON: ...]`, put a real button there. The footer (address, license, unsubscribe) is set once in the template, not typed into each email.

## The whole sequence on one page

**Path 1. New lead, no call booked yet.**

| When | Text | Email |
|---|---|---|
| 5 minutes after opt-in | S-S1 | S-E1 |
| When John adds the tag `value-ready` (within 24 hours) | S-S2 | S-E2 |
| 2 days after that | S-S3 | S-E3 |
| 2 days after that | | S-E4 |
| 3 days after that | Moves to the 90-day follow-up | |

Stops the moment they book. Nudges stop when they reply.

**Path 2. Call booked.** The number is delivered on the call.

| When | Text | Email |
|---|---|---|
| At booking | S-S4 | S-E5 |
| 24 hours before the call (only if booked 2 or more days ahead) | S-S5 | |
| 1 hour before the call | S-S6 | |

**Path 3. No-show.** Starts when John marks the call "No-show".

| When | Text | Email |
|---|---|---|
| Right away | | S-E6 |
| 1 day later | S-S7 | |
| 2 days after that | S-S8 | |
| 3 days after that | Moves to the 90-day follow-up | |

**Path 4. The 90-day follow-up.** Days count from the day they enter "Nurture".

| Day | Text | Email |
|---|---|---|
| 7 | | S-N1 Why by hand |
| 14 | S-S9 | |
| 17 | | S-N2 Before you fix anything |
| 24 | | S-N3 How I'd price it |
| 30 | S-S10 | |
| 35 | | S-N4 The offer |
| 45 | | S-N5 One first look |
| 55 | | S-N6 Selling and buying |
| 60 | S-S11 | |
| 70 | | S-N7 Behind on payments |
| 85 | | S-N8 A fresh number |
| 90 | S-S12 | |

---

## Part 1: Texts (12)

### Rules every text follows

- The first text says who it is ("John with Zerub Towers") and how to stop ("Reply STOP to opt out"). So does the booking confirmation, because for some people that is the first text. So does each 90-day check-in.
- One question per text. The goal is a reply, not a click.
- No links. No all caps (only the word STOP). No offers. No deadlines.
- Sent 9 a.m. to 8 p.m. Eastern only. Call reminders: 8 a.m. to 8 p.m.
- Every text is about their request, their call, their home value or their sale. That is what they agreed to on the form.

### S-S1 · First text

When: 5 minutes after opt-in, if no call is booked yet.

```text
Hi {{contact.first_name}}, John with Zerub Towers. Got your home value request. Quick question: any big updates, like a new roof or kitchen? Reply STOP to opt out.
```

### S-S2 · Your home value is ready

When: John adds the tag `value-ready`. Only if no call is booked.

```text
Hi {{contact.first_name}}, John with Zerub Towers. Your home value is ready. Want me to call you with it, or email it over?
```

### S-S3 · Still here

When: 2 days after S-S2. No reply, no call booked.

```text
Hi {{contact.first_name}}, John at Zerub Towers. Your home value is here when you want it. What's a good day for a 15-minute call?
```

### S-S4 · Call booked

When: the moment a call is booked.

```text
Hi {{contact.first_name}}, John with Zerub Towers. You're booked for {{appointment.start_time}}. I'll call you then. Anything you want me to cover? Reply STOP to opt out.
```

### S-S5 · 24-hour reminder

When: 24 hours before the call. Only sent when the call was booked 2 or more days ahead. Anyone who booked closer than that just got S-S4.

```text
Hi {{contact.first_name}}, John with Zerub Towers. Our call is {{appointment.day_of_week}} at {{appointment.only_start_time}}. I'll have your home value ready. Still good for you?
```

### S-S6 · 1-hour reminder

When: 1 hour before the call.

```text
Hi {{contact.first_name}}, John with Zerub Towers. I'll call you at {{appointment.only_start_time}} today with your home value. Is this still the best number?
```

### S-S7 · No-show, first text

When: 1 day after John marks the call "No-show". Not sent if they have already re-booked or replied. (The email S-E6 goes right away.)

```text
Hi {{contact.first_name}}, John with Zerub Towers. I called and missed you. No worries. Want to pick a new time, or should I email your home value?
```

### S-S8 · No-show, second text

When: 2 days after S-S7. No reply, no new booking.

```text
Hi {{contact.first_name}}, John at Zerub Towers. Your home value is still ready when you are. Is a morning or an afternoon call better?
```

### S-S9 · Check-in, day 14

```text
Hi {{contact.first_name}}, John with Zerub Towers. Checking in on your plans for the house. Still thinking of selling, or holding for now? Reply STOP to opt out.
```

### S-S10 · Check-in, day 30

```text
Hi {{contact.first_name}}, John at Zerub Towers. New sales near you can change your number. Want me to refresh your home value? Reply STOP to opt out.
```

### S-S11 · Check-in, day 60

```text
Hi {{contact.first_name}}, John with Zerub Towers. Are you planning any work on the house this year? Reply STOP to opt out.
```

### S-S12 · Check-in, day 90

```text
Hi {{contact.first_name}}, John at Zerub Towers. Should I keep checking in about your home, or give you some space? Reply STOP to opt out.
```

### Text length check

One text part holds 160 characters. Every text below fits in one part.

Counted by script with a 7-letter first name ("Michael") and the longest date in GHL's documented format ("Wed, Dec 16, 2026 10:30 AM").

| Text | Characters | Parts | First name can be up to | Has opt-out line |
|---|---|---|---|---|
| S-S1 First text | 148 | 1 | 19 letters | yes |
| S-S2 Your home value is ready | 108 | 1 | 59 letters | no |
| S-S3 Still here | 115 | 1 | 52 letters | no |
| S-S4 Call booked | 155 | 1 | 12 letters | yes |
| S-S5 24-hour reminder | 123 | 1 | 44 letters | no |
| S-S6 1-hour reminder | 120 | 1 | 47 letters | no |
| S-S7 No-show, first text | 132 | 1 | 35 letters | no |
| S-S8 No-show, second text | 120 | 1 | 47 letters | no |
| S-S9 Check-in, day 14 | 146 | 1 | 21 letters | yes |
| S-S10 Check-in, day 30 | 135 | 1 | 32 letters | yes |
| S-S11 Check-in, day 60 | 108 | 1 | 59 letters | yes |
| S-S12 Check-in, day 90 | 123 | 1 | 44 letters | yes |

None go over 160. Two things can push one over:

- **S-S4 is the tight one (155).** A first name over 12 letters, or a longer date format in John's account, makes it 2 parts. Send a test and look at how `{{appointment.start_time}}` prints. If it is longer than the sample above, cut "I'll call you then."
- **GHL can add its own opt-out line and business name to a first text.** If it does, S-S1 and S-S4 become 2 parts and say "STOP" twice. Fix in `ghl-journey.md`, section 2.1.

### When they reply: what John (or the bot) says

Every reply sends John an alert. The automated nudges stop on their own once someone replies. From there a person takes over.

| They say | Reply with (edit to fit) | Then, in GHL |
|---|---|---|
| **They tell you about updates** (reply to S-S1). | "Thanks, that helps. I'll factor it in. Your home value will be ready within 24 hours of your request." | Use it in the number. Nothing else. |
| **"Call me"** or a day or a time. | "Great. I have [day] at [time] or [day] at [time]. Which works better?" | When they pick, book it yourself in the **Real Number Call** calendar. GHL sends the confirmation and the reminders. Do not send your own confirmation, or they get two. |
| **"Email it."** | "Will do. Sending it to the email you gave me. One question after you read it: does the number match what you expected?" | Email the home value yourself. Call it a home value or an estimate, never an appraisal. Then follow up by hand. |
| **"What's the number?"** before it is ready. | "I'm still working on it. I prepare it by hand, so it's ready within 24 hours of your request. Want it by call or by email?" | Finish the number. Add the tag `value-ready`. |
| **No.** "Not selling", "just curious, thanks", "I already have an agent". | "No problem. I won't keep texting. You have my number if anything changes." | Add the tag `not-interested`. Mark the opportunity Lost. All automation stops. |
| **Later.** "Maybe next year", "not yet". | "No rush. When should I check back?" When they answer: "Got it. I'll check in then." | Add the tag `check-back-later`. Add a task with the date they gave. All automation stops until then. |
| **"Refresh"** (reply to S-S10 or S-N8). | "On it. I'll prepare a fresh number by hand and tell you when it's ready." | Prepare it. Then remove the tag `value-ready` and add it again. That sends S-S2 and S-E2 once more. |
| **STOP.** Also stop, unsubscribe, cancel, end, quit. | Nothing. Do not reply. | Nothing. The phone system confirms the opt-out and GHL blocks texts to them for good. You get an alert. Never text them again from any phone, including your own. Only they can undo it, by texting START. |
| **Stop, in other words.** "Please stop texting me", "remove me", "wrong number". | Nothing by text. | Open the contact and turn on DND for SMS right away. Add the tag `not-interested`. |
| **"Who is this?"** | "This is John Oluyemi with Zerub Towers. You asked for a home value on my website. Want me to keep in touch, or leave you be?" | Follow their answer. |
| **HELP** | Nothing. | The phone system sends the help message set up with the A2P campaign. Check once that it names Zerub Towers and (443) 889-8013. |
| **"What will it sell for?" "How fast?"** | "I can show you what recent sales near you say. I can't promise a price or a date, and no agent honestly can. Want to go through the sales on a call?" | Never promise a sale price or a sale date. |
| **"Who is buying around here?" "Is the area changing?"** | "I can't talk about who lives or buys in an area. Fair housing rules. I can show you the recent sales and prices. Want that?" | Never describe who lives in or buys in an area. Stick to sales, prices and public sources. |

Replies to emails get the same answers, by email.

**If GHL's Conversation AI bot is switched on** [JOHN TO CONFIRM: on or off]:

- Start in the draft-only mode (the bot suggests, John sends). Go automatic later, if ever.
- The bot may: thank them, say what the call covers, offer call times, confirm a time, say John will follow up.
- The bot may not: give a home value, a price or a sale date. Say the home value is ready (only John can). Describe an area or who lives there. Give legal, tax or loan advice.
- The bot hands off to John on: any question about value or price, any complaint, anything about missed payments, anything it is unsure about.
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

- **Book page** = `{{custom_values.seller_booking_link}}` (zerubtowers.com/sell/book)
- **Call** = `tel:+14438898013`
- **Reply** = no button. The last lines of the email ask for the reply.

### S-E1 · Welcome

When: 5 minutes after opt-in, if no call is booked yet.

- **Subject:** Your home value: what happens next
- **Preview text:** Prepared by hand. Ready within 24 hours.

```text
Hi {{contact.first_name}},

John Oluyemi here, with Zerub Towers.

You asked what your home is worth:
{{contact.property_address}}

Here is what happens next.

1. I prepare your home value by hand, from recent sales near you. It's ready within 24 hours.
2. I call you and walk you through the number. 15 minutes.
3. You decide what's next. No pressure. No obligation to sell.

One step left for you: pick a time for the call.

Pick tomorrow or later, so your number is ready when we talk.

[BUTTON: Pick a Time for My Call]

Talk soon,
John

P.S. This is a home value based on recent sales. It is not an appraisal.
```

**CTA:** Button "Pick a Time for My Call" → book page

### S-E2 · Your home value is ready

When: John adds the tag `value-ready`. Only if no call is booked.

- **Subject:** Your home value is ready
- **Preview text:** Prepared by hand, from recent sales near you.

```text
Hi {{contact.first_name}},

Your home value is ready.

{{contact.property_address}}

I prepared it by hand, from recent sales near you.

A number on its own doesn't tell you much.
The sales behind it do.

So let me walk you through it. 15 minutes, by phone. You get:

- Your number
- The recent sales behind it
- A price that fits your timeline, if you want to sell

No pressure. No obligation to sell.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### S-E3 · Only half of it

When: 2 days after S-E2. No reply, no call booked.

- **Subject:** Your number is only half of it
- **Preview text:** What we cover in 15 minutes.

```text
Hi {{contact.first_name}},

Your home value is still here, ready when you are.

The number is only half of it.

On our 15-minute call you also get:

- The recent sales behind your number
- A price that fits your timeline
- How I'd market your home: pro photos, video and online exposure

Not selling yet? It still helps to know your number before you make plans.

I call you. You ask anything.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### S-E4 · By email instead?

When: 2 days after S-E3. No reply, no call booked.

- **Subject:** Want your home value by email instead?
- **Preview text:** Reply "send it". No call needed.

```text
Hi {{contact.first_name}},

I'd rather walk you through your home value on a call.
You get the number and the sales behind it.

But it's your number.

If you'd rather have it by email, just say so.

Reply "send it" and I'll email it to you.

No call. No pressure. No obligation to sell.

John
```

**CTA:** Reply "send it"

### S-E5 · Call booked

When: the moment a call is booked.

- **Subject:** You're booked: {{appointment.start_time}}
- **Preview text:** I'll have your home value ready. One thing helps me get it right.

```text
Hi {{contact.first_name}},

You're booked.

When: {{appointment.start_time}} (Eastern time)
How: I call you at {{contact.phone}}
How long: 15 minutes

What happens:

1. I prepare your home value by hand, from recent sales near you.
2. I call you at the time you picked and walk you through the number.
3. You decide what's next. No pressure. No obligation to sell.

One thing helps me get your number right: your updates.

Hit reply and tell me:

- The updates you've made, and the year. Roof, kitchen, baths, heating and cooling.
- Anything that needs repair.

Have these ready for the call if you can:

- Your ideal move date
- The price you're hoping for
- Whether you plan to buy another home

To change your time, call or text me at (443) 889-8013.

John
```

**CTA:** Reply with your updates

### S-E6 · No-show

When: right after John marks the call "No-show".

- **Subject:** We missed each other
- **Preview text:** Your home value is ready. Pick a new time.

```text
Hi {{contact.first_name}},

I called at the time we set and missed you.

No problem. Things come up.

Your home value is ready and waiting.

Pick a new time and I'll walk you through it. 15 minutes.

[BUTTON: Pick a New Time]

John
```

**CTA:** Button "Pick a New Time" → book page

### S-N1 · Why by hand

When: follow-up day 7.

- **Subject:** Why I prepare your number by hand
- **Preview text:** A formula has never been inside your home.

```text
Hi {{contact.first_name}},

An online estimate comes from a formula.

A formula has never been inside your home.
It can't see your new kitchen. Or the roof that needs work.

So I prepare your number by hand.

- I start with recent sales near you.
- I factor in what you tell me: your updates, and anything that needs repair.
- I show you the sales behind the number, so you can check my work.

It's a home value, not an appraisal. But it's built for your home.

Want to go through yours?

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### S-N2 · Before you fix anything

When: follow-up day 17.

- **Subject:** Before you fix anything, ask me
- **Preview text:** Not every fix pays you back.

```text
Hi {{contact.first_name}},

Thinking about fixing up the house before you sell?

Wait one minute.

Not every fix pays you back when you sell.
Some do. Some don't.

So before you spend a dollar, tell me what you're planning.

I'll tell you what I'd do and what I'd skip, based on recent sales near you.

Hit reply and send me your list.

John
```

**CTA:** Reply with your fix-it list

### S-N3 · How I'd price it

When: follow-up day 24.

- **Subject:** How I'd price your home
- **Preview text:** Backed by recent local sales. You choose the price.

```text
Hi {{contact.first_name}},

I don't guess at a list price.

I back it with recent local sales.

On our call I show you three things:

1. The recent sales near you
2. What they say about your home's value
3. A price that fits your timeline

You choose the price.
My job is to give you the facts to choose well.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### S-N4 · The offer

When: follow-up day 35.

- **Subject:** The Real Number Plan: what you get
- **Preview text:** Six things. It starts with your home value.

```text
Hi {{contact.first_name}},

Here is what you get when you sell with me.

It starts with your home value and one 15-minute call.

1. Your home value, prepared by hand. From recent sales near you.
2. A pricing call. 15 minutes. Your number and the sales behind it.
3. A pricing plan. A list price backed by recent local sales, fitted to your timeline.
4. A marketing plan. Pro photos, video and online exposure.
5. Negotiation and closing. I negotiate hard, close clean and stay in your corner after.
6. Help if you're behind on payments. I'm a Certified Distressed Property Expert (CDPE).

A few facts about me:

- Licensed Maryland REALTOR® since 2014
- 6 five-star reviews on Zillow
- Brokered by Samson Properties

What I won't do: promise you a sale price or a sale date. No agent can do that honestly.

The home value and the call are free. No pressure. No obligation to sell.

If you list with me, my fee is spelled out in the listing agreement before you sign.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### S-N5 · One first look

When: follow-up day 45.

- **Subject:** Your home gets one first look
- **Preview text:** Pro photos, video and online exposure.

```text
Hi {{contact.first_name}},

Your home gets one first look.

I make it count.

Here is how I market a home:

- Pro photos
- Video
- Online exposure

On our call I walk you through the plan for your home.

15 minutes. No pressure. No obligation to sell.

[BUTTON: Book My 15-Minute Call]

John
```

**CTA:** Button "Book My 15-Minute Call" → book page

### S-N6 · Selling and buying

When: follow-up day 55.

- **Subject:** Selling one home and buying the next?
- **Preview text:** One agent for both moves.

```text
Hi {{contact.first_name}},

Selling is only half of a move.

You still need somewhere to go.

I can handle both sides:

- Your sale. Priced on recent local sales. Marketed with pro photos, video and online exposure.
- Your next home. I'm an Accredited Buyer's Representative (ABR®).

One agent. Both moves.

Are you planning to buy after you sell?
Hit reply and tell me. I'll show you how I'd line the two up.

John
```

**CTA:** Reply and say if you plan to buy next

### S-N7 · Behind on payments

When: follow-up day 70.

- **Subject:** If the mortgage is getting hard to pay
- **Preview text:** One private call. Your options in plain language.

```text
Hi {{contact.first_name}},

This one is not for everyone. If it's not for you, skip it.

But if you are behind on your mortgage, or worried you will be, read on.

I'm a Certified Distressed Property Expert (CDPE).
I handle short sales and foreclosures.

Here is what I offer:

- One private call
- You tell me where things stand
- I walk you through your options in plain language

No judgment. No pressure.

I'm not an attorney or a tax advisor. If you need one, I'll say so.

[BUTTON: Call or Text John: (443) 889-8013]

John
```

**CTA:** Button "Call or Text John: (443) 889-8013" → call

### S-N8 · A fresh number

When: follow-up day 85.

- **Subject:** Want a fresh number for your home?
- **Preview text:** New sales near you can change it.

```text
Hi {{contact.first_name}},

Your home value comes from recent sales near you.

When new sales close, your number can move.

It's been a while since I prepared yours.

Want a fresh one?

Reply "refresh" and I'll prepare it again by hand.

Same as before. No pressure. No obligation to sell.

John
```

**CTA:** Reply "refresh"

---

## Where every claim comes from

- Licensed since 2014, ABR®, CDPE ("Short sales and foreclosures, handled"), Samson Properties, 6 five-star Zillow reviews, hand-prepared home value in 24 hours, pricing backed by recent local sales, pro photos, video and online exposure, "I negotiate hard, close clean and stay in your corner after": the current site.
- The call agenda and the "how to prepare" lists: the `/sell/book` and `/sell/confirmed` pages.
- Nothing else is claimed. No statistics. No testimonials. No promise of a sale price or a sale date. S-N4 says so in plain words.
- "Free" is only ever said about the home value and the call, never about John's listing service.
- New commitments this copy makes for John are listed for his sign-off in `ghl-journey.md`, section 10.
