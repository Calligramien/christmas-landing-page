/**
 * English (UK), the source language. Every other language must have exactly these keys.
 *
 * Markup allowed inside a text (see RichText.tsx):
 *   <em> <b> <i> <s> <br/>     emphasis, bold, italic, struck price, line break
 *   <sr>...</sr>               read by screen readers only
 *   <fr>...</fr>               French words, pronounced in French by screen readers
 *   <nw>...</nw>               never broken across two lines
 *   <detail>...</detail>       second line of a photo caption
 *   <checkout>...</checkout>   link to the Acuity checkout, opens in a new tab
 *   <email/>                   my email address, as a mailto link
 * \u00a0 is a non breaking space (keeps "90 €" or "? " together).
 */
export const en = {
  skip: "Skip to the offer",
  brand_aria: "Learn French with Damien, main website",
  badge: "Christmas offer · ends 25 Dec",
  lang_label: "Change language",
  hero_eyebrow: "Christmas French Gift Voucher",
  hero_h1:
    "This Christmas, give the gift of <em>speaking French</em>, without the fear.",
  hero_lead:
    "One month of private online lessons with a native French teacher. Four relaxed lessons, 50 minutes each, free from judgement and built entirely around the person you love: their level, their goals, their pace.",
  price_now_promo: "<sr>Christmas price: </sr>90\u00a0€",
  price_now_after: "<sr>Price: </sr>100\u00a0€",
  price_was: "<sr>usual price </sr>100\u00a0€",
  price_save: "Save 10\u00a0€ until 25 December",
  chips_aria: "What the voucher includes",
  chip_lessons: "4 private lessons of 50 minutes",
  chip_month2: "10% off a second month",
  chip_valid: "Valid for 12 months",
  chip_levels: "All levels welcome",
  cd_label: "Christmas price ends in",
  cd_days: "Days",
  cd_hours: "Hours",
  cd_min: "Minutes",
  cd_sec: "Seconds",
  cd_note_hero:
    "The Christmas price ends on 25 December at 23:59 (Paris time).",
  cd_expired:
    "The Christmas price has now ended, but the gift voucher is still available.",
  cta_give: "Give this voucher",
  cta_how: "How it works",
  micro_hero: "Secure checkout · Delivered by email, ready to forward or print",
  stage_aria:
    "Illustration of the gift voucher: one month of French, four lessons of 50 minutes, valid for 12 months, wrapped with a red ribbon, next to a small Eiffel Tower, a Paris stamp and a croissant.",
  v_kicker: "Gift voucher · <fr>Noël</fr> 2026",
  v_title: "One month of French",
  v_tag: "Christmas price: <b>90\u00a0€</b>",
  hint_fine: "Go on, pick it up and give it a throw.",
  trust_aria: "Highlights",
  trust1: "Hundreds of hours teaching online",
  trust2: "Dozens and dozens of students worldwide",
  trust3: "Private lessons, 100% online",
  trust4: "Native teacher based in Provence",
  why_eyebrow: "Why give French lessons",
  why_h2:
    "Most presents are forgotten by February. <em>A new language stays.</em>",
  why_p:
    "Think about the gifts you've received over the years. How many can you still name? The ones that stay with us are the ones that changed something: a trip, a skill, that quiet feeling of \"I can actually do this\". That's what this voucher gives.",
  compare_caption: "Another gadget compared with French lessons",
  th1: "Another gadget",
  th2: "French lessons",
  c1a: "Opened once",
  c1b: "Unwrapped four times",
  c2a: "Ends up in a drawer",
  c2b: "Stays with them for life",
  c3a: "Same for everyone",
  c3b: "Built around them",
  c4a: "Forgotten by spring",
  c4b: "Useful on their very next trip to France",
  grow_h: "A gift that grows",
  grow_p:
    "Each lesson builds on the last. By the end of the month, they'll be saying things in French they simply couldn't say at Christmas.",
  personal_h: "A truly personal gift",
  personal_p:
    "No textbook, no generic course. Every lesson is shaped around who they are, what they enjoy talking about and where they want to go.",
  story_h: "A gift with a story",
  story_p:
    "The trip to Paris they keep mentioning. The family in Lyon. That French film they'd love to watch without subtitles. You're giving them the first step towards it.",
  who_eyebrow: "Who it's for",
  who_h2:
    "Wherever they're starting from, <em>this is a gentle place to begin.</em>",
  who1_h: "Starting from zero",
  who1_p:
    'Never learnt any French, or only know "bonjour" and "croissant"? Perfect. We begin in English, at a calm pace, and start speaking from the very first lesson.',
  who2_h: "They understand, but freeze",
  who2_p:
    "They follow more than they let on, but the moment they need to speak, the words won't come. This is exactly what my lessons are built for.",
  who3_h: "Travel and everyday life",
  who3_p:
    "Ordering at a restaurant, chatting with the neighbours, asking for directions and actually understanding the answer. Real French for real moments.",
  who4_h: "Coming back to French",
  who4_p:
    "School French, a long break, a bit rusty? We dust it off together, without the stress, and rebuild the confidence that faded over the years.",
  who5_h: "French for work",
  who5_p:
    "Meetings, emails, presentations, working with French clients and colleagues. Business French taught by someone who has worked in marketing and international trade.",
  who6_h: "Settling in France",
  who6_p:
    "A move, a new home, a new life. From the bakery to the town hall, they'll learn to feel at ease in everyday French situations.",
  who_note:
    "Lessons are for <b>adults</b>, in private sessions. The only requirement: feeling comfortable speaking <b>English</b>.",
  alt_damien: "Damien, native French teacher, smiling",
  pol1: "Damien<detail>Your teacher</detail>",
  alt_saiyuki: "Saiyuki, Damien's Shiba Inu, lying on a bed",
  pol2: "Saiyuki<detail>Chief Pawdagogical Officer</detail>",
  about_eyebrow: "Your teacher",
  about_h2: "Hi, I'm Damien.",
  about_p1:
    "I'm a native French teacher based in Provence. Over hundreds of hours of online lessons, I've helped dozens and dozens of adult learners from every corner of the world find their voice in French.",
  about_p2:
    "Along the way, I studied French literature, built a career in marketing in Paris, and spent several years in Beijing and Shanghai working on international projects for major brands. So whether it's ordering a coffee, chatting with the neighbours or leading a meeting with French clients, I teach the French you actually need, because I know every one of those situations from experience.",
  about_p3:
    "I also know what it feels like to be on the other side of the table. I had language teachers who mocked, rushed and corrected people in front of everyone. So my lessons are built on the opposite: patience, warmth and real French, the way people actually speak it. We talk from day one, we laugh, we make mistakes, and I always find something to celebrate in your progress.",
  about_p4:
    "And yes, Saiyuki, my Shiba Inu, sometimes sits in. He doesn't say much, but students love him.",
  facts_aria: "Background",
  fact1: "French literature background",
  fact2: "Marketing experience in Paris",
  fact3: "International trade and global brands",
  fact4: "Lived in Beijing and Shanghai",
  fact5: "Business French",
  how_h2: "Simple to give. <em>Easy to use.</em>",
  how_p:
    "No admin, no complicated setup. It takes a couple of minutes to give, and they can start whenever it suits them.",
  s1_h: "Choose the voucher",
  s1_p: "Click the button and check out securely, right here on this page. It only takes a couple of minutes.",
  s2_h: "Receive the gift code",
  s2_p: "The voucher arrives by email with its unique code. Forward it, print it, or tuck it under the tree.",
  s3_h: "They book their 4 lessons",
  s3_p: "Using the code, they choose their slots in my online calendar, at any time of day or night. No need to book all four at once.",
  s4_h: "They start speaking",
  s4_p: "The first lesson is a relaxed conversation to understand their level and goals. From there, every lesson is built around them.",
  tip: "<b>Good to know:</b> When they book, I'd suggest creating a free client account. That way they can see how many lessons are left, reschedule in a couple of clicks and keep everything in one place. The voucher is valid for 365 days, so there's no rush, and if they'd like to carry on afterwards, the second month is 10% off.",
  perks_eyebrow: "What makes these lessons different",
  perks_h2: "Not your average French lesson. <em>On\u00a0purpose.</em>",
  p1_h: "A space free from judgement",
  p1_p: "Mistakes are expected, welcomed and worked through together. When you feel safe, the words start coming.",
  p2_h: "Real, living French",
  p2_p: "Everyday expressions, natural rhythm, a bit of slang and plenty of culture. The French no classroom ever teaches you.",
  p3_h: "Their pace, their topics",
  p3_p: "A personalised plan built around their goals and interests, adjusted as they progress.",
  p4_h: "Flexible scheduling",
  p4_p: "Book online at any time. Plans change? Reschedule free of charge up to 24 hours before a lesson.",
  p5_h: "From anywhere",
  p5_p: "Lessons take place on Google Meet or Zoom. All they need is a stable connection, a microphone and a camera.",
  p6_p: "Enjoyed the first month? Their second month of lessons is 10% off, to keep the momentum going.",
  offer_h2: "What's inside the voucher",
  offer_ends: "Christmas price until 25 Dec, 23:59",
  val_value: "100\u00a0€ value",
  i2: "A personalised learning plan",
  val_incl: "Included",
  i3: "Support by message between lessons",
  i4: "A full 12 months to use it",
  i5: "10% off a second month",
  val_bonus: "Bonus",
  per_lesson: "That's 22.50\u00a0€ per lesson instead of 25\u00a0€.",
  micro_offer: "Secure checkout · Delivered by email · Valid for 365 days",
  checkout_h: "Secure checkout",
  checkout_p:
    "Pay securely without leaving this page. Your voucher code arrives straight away by email.",
  checkout_loading: "Loading the secure checkout",
  fallback_p:
    "The checkout is taking a little longer than usual to appear here.",
  fallback_btn: "Open the secure checkout",
  iframe_title: "Secure checkout for the Christmas French gift voucher",
  checkout_alt:
    "Prefer to pay on a separate page? <checkout>Open the secure checkout in a new tab<sr> (opens in a new tab)</sr></checkout>",
  faq_eyebrow: "FAQ",
  faq_h2: "Questions? <em>Here are the answers.</em>",
  q1: "Do they need to speak any French already?",
  a1: "Not at all. Complete beginners are very welcome. We start in English, at a pace that suits them, and gradually bring in more French as their confidence grows, always with English as a safety net.",
  q2: "How do I give the voucher?",
  a2: "After checkout, you receive the voucher by email with a unique gift code. You can forward it straight away, print it for a card, or keep it for Christmas morning. They simply enter the code when booking their lessons.",
  q3: "How long is the voucher valid?",
  a3: "365 days from the date of purchase. They can start in January, in spring or whenever life allows, and book their four lessons at their own rhythm.",
  q4: "When does the Christmas price end?",
  a4: "The 90\u00a0€ price ends on 25 December at 23:59, Paris time. Any voucher bought before then keeps its full validity of 12 months, even if they start much later.",
  q5: "How does the 10% off a second month work?",
  a5: "If they'd like to carry on after their four lessons, their second month of lessons is 10% off. I'll explain how to apply it when they finish their first month.",
  q6: "Can lessons focus on business French?",
  a6: "Absolutely. With a background in marketing in Paris and international trade, I can help with meetings, emails, presentations and the everyday French of the workplace.",
  q7: "What if they need to move a lesson?",
  a7: "No problem. Lessons can be rescheduled or cancelled free of charge up to 24 hours beforehand, directly from the booking tool.",
  q8: "What do they need for the lessons?",
  a8: "Lessons take place on Google Meet or Zoom. A stable internet connection, a microphone, a camera and a quiet spot are all they need.",
  q9: "Can I buy the voucher for myself?",
  a9: "Of course. Treating yourself to French this Christmas is a lovely idea, and the same price and validity apply.",
  q10: "Do you teach children?",
  a10: "No, I work exclusively with adults, in private lessons. Teaching children requires a different approach, and I prefer to focus on what I do best.",
  final_h2: "Give them the words <em>this Christmas.</em>",
  final_lead:
    "Four lessons, a whole year to enjoy them, and a teacher who'll make every single one feel like a safe place to speak.",
  final_note:
    "90\u00a0€ instead of 100\u00a0€ until 25 December, 23:59 (Paris time).",
  final_micro: "Questions first? Write to me at <email/>",
  footer_tagline: "Speak French. Without the fear.",
  nav_footer: "Footer",
  f_main: "Main website",
  f_threads: "Threads<sr> (opens in a new tab)</sr>",
  f_terms: "Terms",
  f_privacy: "Privacy",
  f_legal: "Legal notice",
  lang_group: "Language",
  f_music: 'Music: "We Wish You A Merry Christmas" by NastelBom, via Pixabay',
  m_aria_play: "Play Christmas music",
  m_label: "Christmas music",
  s_promo: "<b>90\u00a0€</b><s>100\u00a0€</s><br/>Ends 25 Dec",
  s_after: "<b>100\u00a0€</b><br/>Gift voucher",
  s_btn: "Give it",
  meta_title:
    "Christmas French Gift Voucher | Private Online French Lessons with a Native Teacher",
  meta_desc:
    "Give the gift of speaking French this Christmas: 4 private online lessons of 50 minutes with a native French teacher. 90\u00a0€ instead of 100\u00a0€ until 25 December. Valid for 12 months.",
  m_label_on: "Pause music",
  m_aria_pause: "Pause Christmas music",
  // 404 page
  nf_title: "Page not found",
  nf_eyebrow: "Error 404",
  nf_h1: "Oops, this page got lost in the Paris métro.",
  nf_lead:
    "The link may have a typo, or the page has moved. No worries, even Parisians get lost sometimes. Here's the way back:",
  nf_back: "Back to the Christmas voucher",
  nf_site: "Visit my website",
  nf_caption: "Even the croissant took a wrong turn.",
} as const satisfies Record<string, string>;
