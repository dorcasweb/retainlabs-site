// Page content from "RetainLabs website copy & visual guide" (final). Editing this file + `npm run regen` updates the pages.
const S = [['Services', '/services']];
const T = [['Corporate Training', '/team-training']];
const I = [['Industries', '/industries']];
const trainingBtn = ['Request a training outline', '/contact#quote'];

const industry = (slug, name, h1, lead, cta, build, how, train, extra = {}) => ({
  route: `industries/${slug}`, title: `${name} | RetainLabs`, desc: lead, crumb: [...I, [name]],
  h1, lead, cta, cta2: ['See our services', '/services'],
  blocks: [
    { t: 'rows', title: '', items: [['What we can build', build], ['How it could work', how], ['Training for your team', train]] },
    { t: 'note', p: 'These scenarios illustrate proposed work. They are examples, not client testimonials.' },
  ],
  band: ['Request a training outline', 'Tell us who attends and what they need to learn. We will build the session around a real task.', 'Request a training outline', '/contact#quote'],
  ...extra,
});

const guideRoute = (slug) => `/resources/guides/${slug}`;

export const PAGES = [
  /* ---------------- SERVICES INDEX ---------------- */
  {
    route: 'services', title: 'Services | RetainLabs', crumb: [['Services']],
    desc: 'Websites, online visibility, CRM, WhatsApp and SMS, email marketing, retention, AI automation and consulting for African businesses.',
    h1: 'What would you like to *improve first?*',
    lead: 'Choose the part of your business that needs attention. We can handle a single project or connect several tools so your team has fewer things to manage.',
    cta: ['Discuss a project', '/contact#quote'], cta2: ['Compare project options', '/pricing'],
    blocks: [
      { t: 'cards', title: 'Help people *find us*', items: [
        ['Websites', 'Give visitors the information they need to book, apply, order or ask for a quote.', '/services/website-design-fixes'],
        ['Online visibility', 'Help local customers find the right location, hours and contact details on Google.', '/services/online-visibility-pack']] },
      { t: 'cards', title: 'Help us turn *enquiries into sales*', items: [
        ['CRM & sales', 'Track each enquiry from first contact to decision.', '/services/crm-sales'],
        ['WhatsApp & SMS', 'Give customers timely updates through the channels they choose.', '/services/whatsapp-sms']] },
      { t: 'cards', title: 'Help us *keep customers*', items: [
        ['Email marketing', 'Plan and send campaigns for subscribers at different stages of the buying journey.', '/services/email-lifecycle-setup'],
        ['Customer retention', 'Decide when customers need help, a reminder or a reason to return.', '/services/retention-systems']] },
      { t: 'cards', title: 'Help our team *work more efficiently*', items: [
        ['AI & automation', 'Connect tools and reduce repetitive tasks.', '/services/marketing-ai-automation'],
        ['Consulting', 'Decide what to improve before investing in new software.', '/services/consulting']] },
      { t: 'cards', title: 'Two ways to *start small*', items: [
        ['Online Visibility Pack', 'Get your business profile, web page and contact options working together.', '/services/online-visibility-pack', 'Explore the Visibility Pack'],
        ['14-Day Follow-Up Reset', 'Find missed opportunities and give staff a clear routine for handling enquiries.', '/services/14-day-reset', 'See the 14-day plan']] },
    ],
    band: ['Not sure where to start?', 'Tell us where you are getting stuck and we will suggest a sensible first step. Pricing is explained at /pricing.', 'Discuss a project', '/contact#quote'],
  },

  /* ---------------- SERVICE PAGES ---------------- */
  {
    route: 'services/website-design-fixes', title: 'Websites | RetainLabs', crumb: [...S, ['Websites']],
    desc: 'Websites designed around the questions visitors ask before they act: improve an existing site or build a new one.',
    h1: 'Give visitors a *clear next step*',
    lead: 'A parent needs admission dates. A patient wants the right branch. A buyer wants to know when an order will arrive. We design websites around the questions people ask before they act.',
    cta: ['Request a website quote', '/contact#quote'],
    blocks: [
      { t: 'rows', title: 'Choose the *right scope*', items: [
        ['Improve an existing site', 'We trace the journey from your busiest page to the enquiry or checkout. We identify confusing copy, broken links and unnecessary steps, then agree which fixes to make.'],
        ['Build a new website', 'We organise your content, write key pages and design a mobile-friendly site with the forms, bookings or payment connections your project needs.']] },
      { t: 'text', title: 'See the *difference*', p: 'Imagine a school website where a parent can check requirements, choose a visit date and receive confirmation from one admissions page. Staff see each request in a shared list. (Concept example.)' },
      { t: 'related', items: ['website-conversion-checklist', 'website-copy-that-gets-enquiries', 'online-visibility-checklist'] },
    ],
    faq: [['What happens before launch?', 'We test agreed tasks on desktop and mobile, including the message a visitor receives after sending a form. Your team gets a walkthrough of common updates.'],
      ['Can we keep our domain?', 'Usually, yes. We’ll review your hosting and access before agreeing the move. We’ll also list ongoing domain, hosting and software costs in your proposal.']],
    band: ['Tell us about your website', 'Share the page where visitors drop off and we will suggest where to start.', 'See website projects', '/our-work'],
  },
  {
    route: 'services/online-visibility-pack', title: 'Online Visibility | RetainLabs', crumb: [...S, ['Online visibility']],
    desc: 'The Online Visibility Pack helps local customers find your business on Google and reach you through a form or WhatsApp.',
    h1: 'Can local customers *find you and reach you?*',
    lead: 'Someone nearby searches for your service. They find two phone numbers, an old address and no opening hours. Our Online Visibility Pack helps you give them one reliable answer.',
    cta: ['Request a visibility review', '/contact#quote'],
    blocks: [
      { t: 'text', title: 'What we *check*', p: 'We search for your business by name and service, compare public listings and test the route from a search result to a call, booking or WhatsApp conversation.' },
      { t: 'cards', title: 'What we *set up*', items: [
        ['Google Business Profile', 'For eligible businesses, we help with profile setup, categories, hours, service information and verification steps.'],
        ['Website and local search', 'We create or improve agreed pages so visitors can see what you offer, where you work and how to contact you.'],
        ['Enquiries', 'We connect a simple form or WhatsApp link and show your team how to track responses.']] },
      { t: 'text', title: 'What your team *takes over*', p: 'You’ll have an update checklist for new services, holiday hours, photos and contact details. We’ll show you where to check calls, clicks and enquiries when those figures are available.' },
      { t: 'related', items: ['online-visibility-checklist', 'website-conversion-checklist', 'website-copy-that-gets-enquiries'] },
    ],
    faq: [['Can you guarantee a top position on Google?', 'No. Search results vary, and Google controls verification and ranking. We’ll explain what we changed and what you can monitor.']],
    band: ['Get a quote for my location', 'Tell us the town, the service and where customers get lost.', 'Get a quote for my location', '/contact#quote'],
  },
  {
    route: 'services/email-lifecycle-setup', title: 'Email Marketing | RetainLabs', crumb: [...S, ['Email marketing']],
    desc: 'Plan, write and build emails for each stage of the customer journey in Klaviyo, HubSpot, Mailchimp and other platforms.',
    h1: 'What should you send *after someone signs up?*',
    lead: 'A first-time subscriber, a regular customer and someone who hasn’t bought in months have different questions. We plan, write and build emails for each stage.',
    cta: ['Request an email review', '/contact#quote'],
    blocks: [
      { t: 'cards', title: 'Choose the *support you need*', items: [
        ['Set up my account', 'Connect your store or forms, organise subscribers, check sending settings and build reusable branded templates.'],
        ['Build my automated emails', 'Welcome new subscribers, follow up on incomplete orders, explain how to use a purchase and invite customers back.'],
        ['Manage my campaigns', 'Get a campaign calendar, copy, design, testing and reports that connect email activity with your business goals.']] },
      { t: 'text', title: 'Inside a *welcome series*', p: 'Email one delivers what the subscriber requested. Email two answers the question customers most often ask before buying. Email three makes it easy to compare products or speak with someone.' },
      { t: 'text', title: 'Already using Klaviyo, HubSpot or Mailchimp?', p: 'Send us the platform name and the last campaign you felt could have performed better. We’ll check the audience, offer, links and next steps before recommending changes. We also work with ActiveCampaign, Omnisend, Brevo, MailerLite, GoHighLevel, Keap and any other tools you use.' },
      { t: 'related', items: ['retention-flows', 'email-sms-orchestration', 'dtc-retention-playbook'] },
    ],
    faq: [['How do we know it’s working?', 'We agree on the action that matters, such as a paid order, a booked call or a completed application. Reports explain which figures come from your email platform.']],
    band: ['Discuss my email programme', 'Tell us what you send today and what you would like it to do.', 'View email designs', '/our-work#portfolio'],
  },
  {
    route: 'services/retention-systems', title: 'Customer Retention | RetainLabs', crumb: [...S, ['Customer retention']],
    desc: 'Follow-up across email, WhatsApp and SMS, planned around how people actually use your product or service.',
    h1: 'What happens *after the first sale?*',
    lead: 'Give customers the support they need after buying and a timely reason to return. We plan follow-up across email, WhatsApp and SMS around how people actually use your product or service.',
    cta: ['Review my customer journey', '/contact#quote'],
    blocks: [
      { t: 'text', title: 'Find the *right moment*', p: 'Start with the order history and the questions your team receives. A refill reminder may help a skincare buyer. Someone who bought a handbag might prefer care advice and a first look at new colours.' },
      { t: 'dark', title: 'What we *deliver*', p: 'Everything is written down so your team can run it after handover.', items: ['A customer journey map showing who receives each message and why.', 'Ready-to-use messages for check-ins, repeat purchases, feedback and reactivation.', 'Rules to stop reminders after a purchase or opt-out and route service questions to a person.', 'A simple report on repeat purchases, responses and unsubscribes.'] },
      { t: 'text', title: 'Want to start with *one issue?*', p: 'Our two-week project focuses on one place where customers lose touch with your business. <a href="/services/14-day-reset" style="font-weight:600;color:#4F7A00">Explore the 14-Day Reset →</a>' },
      { t: 'related', items: ['retention-flows', 'email-sms-orchestration', 'dtc-retention-playbook'] },
    ],
    faq: [['Do we need all three channels?', 'No. We start with the channels your customers have chosen and your team can manage. We add another only when it has a clear job.']],
    band: ['Discuss retention support', 'Tell us what customers do after their first purchase or enquiry.', 'Discuss retention support', '/contact#quote'],
  },
  {
    route: 'services/14-day-reset', title: '14-Day Follow-Up Reset | RetainLabs', crumb: [...S, ['14-Day Follow-Up Reset']],
    desc: 'Give every open enquiry a next step in 14 days: find the gap, agree a routine, build and test, then hand over.',
    h1: 'Give every open enquiry *a next step in 14 days*',
    lead: 'For teams that already receive enquiries or orders and need a reliable way to follow up. Choose one problem, from unanswered quotes to missed refill reminders.',
    cta: ['Request a Reset quote', '/contact#quote'],
    blocks: [
      { t: 'steps', title: 'How the two weeks *work*', items: [
        ['Days 1–3 · Find the gap', 'We review a sample of recent conversations and trace what happened after the first reply. Together we choose one customer journey to improve.'],
        ['Days 4–7 · Agree on the routine', 'We write messages in your voice and decide who sends them, when to follow up and when to stop.'],
        ['Days 8–12 · Build and test', 'We set up the agreed tracker, reminders and templates. Your team tries common scenarios, including a reply, an order and a request to stop messages.'],
        ['Days 13–14 · Hand over', 'We walk through the routine with your team and agree what to check each week.']] },
      { t: 'text', title: 'What you *keep*', p: 'Your scripts, follow-up timetable, tracker and team instructions. The quote covers the agreed setup. Ongoing campaign management and larger software migrations can be quoted separately. Project start conditions are confirmed in each proposal.' },
    ],
    band: ['Tell us where you’re losing enquiries', 'Pick one place where customers go quiet and we will build the routine around it.', 'Tell us where you’re losing enquiries', '/contact#quote'],
  },
  {
    route: 'services/marketing-ai-automation', title: 'AI & Automation | RetainLabs', crumb: [...S, ['AI & automation']],
    desc: 'Identify the steps in your workflow that software can handle and where a person needs to decide.',
    h1: 'Which task would you *take off your team’s plate?*',
    lead: 'Tell us what your staff copy, chase or compile every week. We’ll identify the steps software can handle and where a person needs to decide.',
    cta: ['Review a workflow', '/contact#quote'],
    blocks: [
      { t: 'text', title: 'From enquiry to *assigned task*', p: 'A new request arrives through your website. The system checks for missing information, assigns an owner and creates a reminder. AI can draft a reply using approved information. A team member checks the details and sends it.' },
      { t: 'text', title: 'What else can we *connect?*', p: 'Booking calendars and reminders, sales reports, internal approvals, support requests and routine document preparation. See also <a href="/services/crm-sales" style="font-weight:600;color:#4F7A00">CRM &amp; sales</a> and <a href="/services/consulting" style="font-weight:600;color:#4F7A00">consulting</a>.' },
      { t: 'text', title: 'Start with *one process*', p: 'Our Business Automation Starter includes a walkthrough, a map of the current process, one agreed workflow, test cases and staff instructions. We test exceptions such as missing details and duplicate requests.' },
      { t: 'related', items: ['ai-automation-for-follow-up', 'email-sms-orchestration', 'retention-flows'] },
    ],
    faq: [['What if the automation stops?', 'We agree who should receive alerts, how to check outstanding work and how to continue manually if a connection fails.']],
    band: ['Discuss an automation project', 'Tell us the weekly task that eats the most time.', 'Discuss an automation project', '/contact#quote'],
  },
  {
    route: 'services/crm-sales', title: 'CRM & Sales | RetainLabs', crumb: [...S, ['CRM & sales']],
    desc: 'A shared view of every enquiry: the latest conversation, the person responsible and the next action.',
    h1: 'Who’s following up *on that quote?*',
    lead: 'If the answer depends on one employee’s inbox, your team needs a shared view. We build a customer relationship management system that shows the latest conversation, the person responsible and the next action.',
    cta: ['Plan my CRM', '/contact#quote'],
    blocks: [
      { t: 'rows', title: 'What your team *sees*', items: [
        ['New enquiry', 'A request comes in and someone takes ownership.'],
        ['In discussion', 'The team records what the customer needs, including any missing details.'],
        ['Quote sent', 'A follow-up date is set and the last offer is easy to find.'],
        ['Decision', 'A sale triggers handover. If the prospect declines, staff record the reason and close the task.']] },
      { t: 'text', title: 'What we *set up*', p: 'We review your records, agree on the fields staff need, configure access, connect forms and build a dashboard. Before handover, your team practises entering, finding and updating a record.' },
      { t: 'related', items: ['retention-flows', 'ai-automation-for-follow-up', 'online-visibility-checklist'] },
    ],
    faq: [['Do we need a new platform?', 'We’ll look at your current tools first. A shared tracker may suit a small team. More complex permissions and reporting may call for a dedicated CRM.']],
    band: ['Show us how you manage enquiries', 'Walk us through what happens to the last five enquiries you received.', 'Show us how you manage enquiries', '/contact#quote'],
  },
  {
    route: 'services/whatsapp-sms', title: 'WhatsApp & SMS | RetainLabs', crumb: [...S, ['WhatsApp & SMS']],
    desc: 'Organise WhatsApp Business, quick replies and timely SMS updates so customer conversations keep moving.',
    h1: 'Keep customer conversations *moving*',
    lead: 'When enquiries arrive during a busy day, your team needs an easy way to answer common questions and spot the ones that need a personal reply.',
    cta: ['Review my messaging setup', '/contact#quote'],
    blocks: [
      { t: 'cards', title: 'Make the *first reply useful*', items: [
        ['Make the first reply useful', 'We organise your WhatsApp Business profile, catalogue and quick replies around common questions about price, delivery, location and availability.'],
        ['Make the next message timely', 'Choose which events need a message. Examples include a confirmed appointment, an order ready for collection and a requested restock alert.']] },
      { t: 'chat', title: 'Sample *conversation*', items: [['Customer', 'Do you deliver to Ilesa?'], ['Team', 'Yes, we do. Which area in Ilesa and how many items would you like? I’ll confirm the delivery fee before you pay.'], ['Customer', 'Two, to Oke-Ooye.'], ['Team', 'Thank you. I’ll check with dispatch and send the total here.']] },
      { t: 'text', title: 'What about *larger campaigns?*', p: 'We’ll review your channel permissions, messaging provider and costs before setup. Your team gets templates, follow-up rules and instructions for handling opt-outs.' },
      { t: 'related', items: ['email-sms-orchestration', 'retention-flows', 'ai-automation-for-follow-up'] },
    ],
    band: ['Discuss WhatsApp and SMS', 'Tell us what customers ask you most often.', 'Discuss WhatsApp and SMS', '/contact#quote'],
  },
  {
    route: 'services/consulting', title: 'Consulting | RetainLabs', crumb: [...S, ['Consulting']],
    desc: 'Decide what to fix before buying another tool: a process review with a phased plan.',
    h1: 'Decide what to fix *before buying another tool*',
    lead: 'If several departments use different systems and still prepare reports by hand, the first question is where the work gets stuck.',
    cta: ['Request a process review', '/contact#quote'],
    blocks: [
      { t: 'text', title: 'Bring us *a decision*', p: 'Should we replace our CRM? Which tasks are suitable for AI? How can two branches share updates without duplicating records?' },
      { t: 'text', title: 'How the review *works*', p: 'We speak with the people doing the work, follow a task across departments and compare the process with the reports managers need. We identify duplicated effort, missing decisions and training needs.' },
      { t: 'text', title: 'What you *receive*', p: 'A map of the current process, a shortlist of options and a phased plan with responsibilities, dependencies and measures of progress. Where software is needed, we flag licensing, integration and staff training costs.' },
    ],
    faq: [['Can our own team implement the plan?', 'Yes. We can brief your internal team, support a pilot or quote separately for implementation.']],
    band: ['Tell us about the decision you’re facing', 'Share the choice in front of you and we will say how we would approach it.', 'Tell us about the decision you’re facing', '/contact#quote'],
  },

  /* ---------------- TRAINING ---------------- */
  {
    route: 'team-training', title: 'Corporate Training | RetainLabs', crumb: [['Corporate Training']],
    desc: 'Practical corporate training in AI, sales, CRM, digital marketing and administration, built around a task your team needs to handle better.',
    h1: 'What should your team *be able to do after training?*',
    lead: 'Start with a task your employees need to handle better. We build a practical session around that task and give participants time to practise with guidance.',
    cta: ['Request a training proposal', '/contact#quote'],
    blocks: [
      { t: 'cards', title: 'Choose a *programme*', items: [
        ['AI for workplace productivity', 'Turn meeting notes into a checked action list and draft a weekly report.', '/team-training/ai-tools-for-customer-teams'],
        ['Sales and customer service', 'Practise handling price enquiries, complaints and difficult handovers.', '/team-training/follow-up-crm-habits'],
        ['CRM and follow-up', 'Update a shared pipeline and plan the next contact.', '/team-training/follow-up-crm-habits'],
        ['Digital marketing', 'Plan a campaign from the audience and offer to the response you’ll measure.', '#digital-marketing'],
        ['AI for educators', 'Develop a lesson activity and check the output for accuracy and suitability.', '#educators'],
        ['Digital administration', 'Organise shared documents, forms and reporting routines.', '#administration']] },
      { t: 'dark', title: 'Choose a *format*', p: 'A half-day workshop suits one focused skill. A full day allows for guided practice and feedback. For several departments, we can spread sessions over multiple days.', items: ['Virtual delivery', 'On-site facilitation', '30 days of follow-up support'] },
      { t: 'text', title: 'What participants *take away*', p: 'An example they have completed, a template they can reuse and a short checklist for applying the skill at work.' },
      { t: 'html', html: '<span id="digital-marketing"></span>' },
      { t: 'cards', title: 'Digital marketing *your team can measure*', intro: 'For founders, marketing officers and sales teams planning a campaign together.', items: [
        ['Build a campaign in one session', 'Choose one audience, define a specific offer and write the page or message where customers respond. Decide whether an enquiry, appointment or paid order will count as success.'],
        ['Your practical assignment', 'Plan a week of promotion for an open day, product launch or service. Write the first invitation and follow-up, then set up a tracker for replies and outcomes.', '/contact#quote', 'Request digital marketing training']] },
      { t: 'html', html: '<span id="educators"></span>' },
      { t: 'cards', title: 'AI for *educators*', intro: 'For teachers and school leaders who want practical ways to prepare learning materials and review AI-generated content.', items: [
        ['From learning objective to classroom activity', 'Choose a topic, draft an explanation at the right level and adapt the activity for pupils who need more practice. Check factual claims against your approved materials.'],
        ['Your practical assignment', 'Create a lesson activity, a short assessment and a marking guide. Use fictional examples and keep pupil information out of public tools.', '/contact#quote', 'Request educator training']] },
      { t: 'html', html: '<span id="administration"></span>' },
      { t: 'cards', title: 'Digital *administration*', items: [
        ['Turn requests into tasks', 'Turn requests from a shared inbox into a task list with owners and deadlines. Practise file naming, version control and weekly reporting using a sample department folder.', '/contact#quote', 'Request administrative training']] },
      { t: 'html', html: `<section class="rv" style="max-width:1240px;margin:0 auto;padding:24px 24px 8px;box-sizing:border-box"><div style="display:flex;flex-wrap:wrap;gap:40px;align-items:center"><div style="flex:1 1 420px;height:360px;border-radius:30px;overflow:hidden"><img src="/img/training-1.jpg" alt="Dorcas Oni facilitating a training session" style="width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block"></div><div style="flex:1 1 420px;display:flex;flex-direction:column;gap:14px"><div style="font-size:13px;font-weight:700;letter-spacing:.08em;color:#4F7A00">YOUR FACILITATOR</div><h2 style="margin:0;font-size:34px;line-height:1.1;letter-spacing:-0.03em">Led by an educator who works in digital growth.</h2><p style="margin:0;font-size:16.5px;line-height:1.7;color:#4A6063">Dorcas Oni studied Education and Biology at Obafemi Awolowo University, has more than six years in digital marketing and has helped about 150 people develop practical digital skills through the Nexus Team. That teaching experience shapes every session.</p><a href="/about#founder" style="font-weight:600;color:#4F7A00">More about Dorcas →</a></div></div></section>` },
    ],
    band: ['Build a programme for my team', 'Tell us the department, the number of participants and one task staff find difficult.', 'Build a programme for my team', '/contact#quote'],
  },
  {
    route: 'team-training/workshops-for-teams', title: 'Workshops for Teams | RetainLabs', crumb: [...T, ['Team workshops']],
    desc: 'Bring one recurring problem to a workshop: recreate it with sample information, practise an improved approach and agree how staff will use it.',
    h1: 'Bring one recurring problem *to the workshop*',
    lead: 'Choose a process that slows your team down. We’ll recreate it with sample information, practise an improved approach and agree how staff will use it at work.',
    cta: ['Request a workshop outline', '/contact#quote'],
    blocks: [
      { t: 'steps', title: 'How it *runs*', items: [
        ['Before the session', 'Tell us the department, number of participants, tools available and a task staff find difficult. We’ll agree a learning objective and prepare a realistic exercise.'],
        ['During the session', 'Participants watch a demonstration, attempt the task in pairs and compare their work with a checklist. The facilitator gives feedback and helps the group agree on a common approach.'],
        ['After the session', 'Your team leaves with the completed tracker, sample replies and a routine the manager can review the following week.']] },
      { t: 'text', title: 'Example *exercise*', p: 'A school receives enquiries through WhatsApp, phone calls and its website. Participants enter sample enquiries into a shared tracker, assign an owner and prepare a reply for a parent who wants to visit.' },
    ],
    band: ['Tell us about your team', 'Who will attend, which tools do they use and what slows them down?', 'Tell us about your team', '/contact#quote'],
  },
  {
    route: 'team-training/follow-up-crm-habits', title: 'Sales & CRM Workshop | RetainLabs', crumb: [...T, ['Sales & CRM']],
    desc: 'For sales, reception and support staff who need to pick up a conversation without asking a colleague to explain the whole story.',
    h1: 'Make follow-up *a team habit*',
    lead: 'For sales, reception and support staff who need to pick up a conversation without asking a colleague to explain the whole story.',
    cta: ['Request a sales workshop', '/contact#quote'],
    blocks: [
      { t: 'rows', title: 'Practise *three customer situations*', items: [
        ['A price enquiry that goes quiet', 'A customer asks for a price and goes quiet. Decide when another message is helpful and write one that answers a likely question.'],
        ['A handover', 'A colleague takes over an open enquiry. Record the details they need to continue without making the customer repeat themselves.'],
        ['A complaint after delivery', 'A customer complains after delivery. Acknowledge the issue, assign responsibility and agree when to provide an update.']] },
      { t: 'text', title: 'What managers *can check*', p: 'Participants review a sample pipeline for unanswered requests, overdue tasks and records without an owner. They practise a short weekly review using the same dashboard.' },
      { t: 'text', title: 'What your team *takes back*', p: 'A shared enquiry tracker, response templates and a checklist for handing over open conversations.' },
    ],
    band: ['Get a tailored training outline', 'Tell us who attends and which situations matter most.', 'Get a tailored training outline', '/contact#quote'],
  },
  {
    route: 'team-training/ai-tools-for-customer-teams', title: 'AI Workshop | RetainLabs', crumb: [...T, ['AI at work']],
    desc: 'Use AI to draft faster and check the details: useful instructions, source checks and when to stop.',
    h1: 'Use AI to draft faster *and check the details*',
    lead: 'For employees who write replies, prepare summaries or turn conversations into tasks. Learn how to give an AI tool useful instructions and spot mistakes before anyone acts on its output.',
    cta: ['Request an AI workshop', '/contact#quote'],
    blocks: [
      { t: 'rows', title: 'Three *exercises*', items: [
        ['Exercise one · Write a reply', 'Use a fictional enquiry and an approved product sheet to draft a response. Check every price, date and promise against the source.'],
        ['Exercise two · Summarise a meeting', 'Turn sample notes into a list of decisions, owners and deadlines. Flag missing information instead of guessing.'],
        ['Exercise three · Agree when to stop', 'Compare routine requests with situations that require a manager. Practise removing sensitive details and escalating questions the tool cannot answer reliably.']] },
      { t: 'text', title: 'What you’ll *leave with*', p: 'Reusable prompts, a review checklist and examples of tasks that need human approval. We adapt the session to your organisation’s approved tools and policies.' },
      { t: 'related', items: ['ai-automation-for-follow-up'] },
    ],
    band: ['Plan a session for my department', 'Tell us which tools your team is allowed to use.', 'Plan a session for my department', '/contact#quote'],
  },

  /* ---------------- INDUSTRIES ---------------- */
  {
    route: 'industries', title: 'Industries | RetainLabs', crumb: [['Industries']],
    desc: 'Websites, workflows and staff training for schools, clinics, financial services, NGOs, retail, hospitality, real estate, professional services and SMEs.',
    h1: 'What does a good customer experience *look like in your industry?*',
    lead: 'Choose your sector to see examples of websites, workflows and staff training that fit the way your organisation operates.',
    cta: ['Discuss my organisation', '/contact#quote'],
    blocks: [
      { t: 'cards', title: 'People and *institutions*', items: [
        ['Education', 'Help parents move from an enquiry to a school visit.', '/industries/schools-education', 'Explore'],
        ['Healthcare', 'Make appointment requests and changes easier to manage.', '/industries/clinics-healthcare', 'Explore'],
        ['Financial services', 'Help staff route enquiries and communicate consistently.', '/industries/banking-financial-services', 'Explore'],
        ['NGOs', 'Keep applicants, volunteers and supporters informed.', '/industries/ngos-nonprofits', 'Explore']] },
      { t: 'cards', title: 'Commerce and *services*', items: [
        ['Retail', 'Help customers choose, purchase and return.', '/industries/ecommerce-retail', 'Explore'],
        ['Hospitality', 'Make direct bookings easier for guests and staff.', '/industries/hospitality', 'Explore'],
        ['Real estate', 'Follow up on viewings and track buyer preferences.', '/industries/real-estate', 'Explore'],
        ['Professional services', 'Qualify enquiries and organise client onboarding.', '/industries/professional-services', 'Explore'],
        ['SMEs', 'Set up the essentials for a growing team.', '/industries/smes-startups', 'Explore']] },
      { t: 'note', p: 'The scenarios on the sector pages illustrate proposed work, not client testimonials.' },
    ],
    band: ['Work in another sector?', 'Tell us about one task that takes too long or an enquiry that often gets missed. We’ll help you identify a starting point.', 'Discuss my organisation', '/contact#quote'],
  },
  industry('schools-education', 'Schools & Education', 'Make it easier for parents *to take the next step*',
    'A parent asks about admission on Saturday. By Monday, your team should know which class they asked about and whether they want a tour.',
    ['Plan our admissions process', '/contact#quote'],
    'An admissions page with requirements, dates and a visit request. A shared tracker gives each application an owner.',
    'A parent books a visit and receives directions. The admissions officer sees the request, confirms a time and records the next step.',
    'Run a mock admissions week with reception staff. Teachers can also practise preparing learning activities with AI.'),
  industry('clinics-healthcare', 'Clinics & Hospitals', 'Help patients find the right service *and request a visit*',
    'When patients call to check opening hours or directions, your front desk has less time for people already waiting.',
    ['Discuss our appointment process', '/contact#quote'],
    'Clear service pages, branch details and appointment requests routed to the right desk. Keep public forms limited to essential scheduling details.',
    'A patient requests an available time. Reception confirms it and sends a discreet reminder through an agreed channel, with an easy way to reschedule.',
    'Practise booking changes with fictional records and route medical questions to the appropriate clinician.'),
  industry('banking-financial-services', 'Financial Services', 'Give every branch *a consistent way to respond*',
    'A customer asks about opening an account. The answer should match the institution’s current guidance wherever the question arrives.',
    ['Request a departmental workshop', '/contact#quote'],
    'Approved response templates, enquiry routing and a dashboard for unresolved requests. Your team determines permissions and review requirements.',
    'A general question goes to the relevant desk. Account-specific matters move to an approved secure channel. Managers see what still needs attention.',
    'Use fictional cases to practise checking a draft against approved product information and escalating exceptions.'),
  industry('ecommerce-retail', 'E-commerce & Retail', 'Make the *second purchase easier*',
    'A customer who just ordered needs different information from someone deciding what to buy.',
    ['Review my store', '/contact#quote'],
    'Product pages, checkout improvements, email journeys and permission-based reminders for the products you sell.',
    'After delivery, a buyer gets care instructions. Customers who request a reminder hear from you near the likely refill date. Another purchase stops the reminder.',
    'Teach staff to distinguish order updates from promotions and measure repeat orders by product.'),
  industry('hospitality', 'Hospitality & Restaurants', 'Help guests *plan and book directly*',
    'Guests often need simple answers before they commit. Are rooms available? Can we reserve a table for eight? Where do we park?',
    ['Improve our booking process', '/contact#quote'],
    'Mobile-friendly menus or room pages, accurate map listings, booking requests and confirmation messages.',
    'A guest sends dates and party size. Staff check availability before confirming, then share arrival details and a contact for changes.',
    'Practise handling overlapping enquiries, special requests and cancellations across shifts.'),
  industry('real-estate', 'Real Estate', 'Keep track of buyers *from enquiry to viewing*',
    'A prospect asks about two properties and speaks with three agents. A shared record helps the next person pick up where the conversation ended.',
    ['Plan our property pipeline', '/contact#quote'],
    'Property pages, viewing requests and a pipeline organised by location, budget range and next appointment.',
    'An agent confirms a viewing. After the visit, they record feedback and schedule the next conversation or close the enquiry.',
    'Practise qualifying leads, recording preferences and handing over enquiries between agents.'),
  industry('professional-services', 'Professional Services', 'Help prospective clients *decide whether to book*',
    'People comparing advisers need to understand your expertise, who you serve and how the first conversation works.',
    ['Improve our client onboarding', '/contact#quote'],
    'Service pages, a short enquiry form, consultation requests and an onboarding checklist.',
    'A prospect selects a service and requests a call. The right adviser receives the enquiry and shares what to prepare through an appropriate channel.',
    'Agree how staff qualify requests, set expectations and hand new clients to the delivery team.'),
  industry('smes-startups', 'SMEs & Startups', 'Get your business online *and keep enquiries organised*',
    'If customers reach you through your personal phone, taking a day off can leave enquiries unanswered.',
    ['Explore the Online Visibility Pack', '/services/online-visibility-pack'],
    'A simple site, local search profile, WhatsApp Business setup and an enquiry tracker that another team member can use.',
    'Someone finds you on Google and asks for a quote. Your assistant can see who replied and when to follow up.',
    'Practise updating prices and hours, answering common questions and reviewing outstanding requests each Friday.'),
  industry('ngos-nonprofits', 'NGOs & Nonprofits', 'Keep participants and *supporters informed*',
    'Programme applicants need clear deadlines. Volunteers need logistics. Donors want to understand what their contribution supported.',
    ['Discuss our programme communications', '/contact#quote'],
    'Programme pages, registration forms and separate communication lists for each audience.',
    'An applicant receives a confirmation and next steps. Volunteers receive a briefing. Supporters who opted in receive an approved impact update.',
    'Practise drafting updates from verified programme figures and checking permissions before sharing stories.'),

  /* ---------------- ABOUT ---------------- */
  {
    route: 'about', title: 'About RetainLabs', crumb: [['About']],
    desc: 'RetainLabs builds the system and teaches the people who will use it. Meet founder Dorcas Oni.',
    h1: 'We build the system *and teach the people who’ll use it*',
    lead: 'A website can bring in a hundred enquiries. Someone still needs to answer them, organise the details and know who’s waiting. RetainLabs brings that work together.',
    cta: ['Work with us', '/contact#quote'], cta2: ['Invite Dorcas to train your team', '/team-training'],
    blocks: [
      { t: 'html', html: '<span id="mission"></span>' },
      { t: 'cards', title: 'Mission *and vision*', items: [
        ['Our mission', 'Help African businesses and organisations use technology to serve people better and make everyday work easier.'],
        ['Our vision', 'We want teams across Africa to have the skills and confidence to choose, use and improve the technology they rely on.']] },
      { t: 'html', html: '<span id="how"></span>' },
      { t: 'text', title: 'How we *work*', p: 'First, show us one real task. We’ll follow it from the customer’s first contact to the person who completes it. Together we’ll decide what to simplify, what to automate and what your team needs to learn. Before handover, we ask the people doing the work to try it. Their feedback shapes the final setup and the instructions they take away.' },
      { t: 'html', html: `<span id="founder"></span><section class="rv" style="max-width:1240px;margin:0 auto;padding:40px 24px;box-sizing:border-box"><div style="display:flex;flex-wrap:wrap;gap:40px;align-items:center"><div style="flex:1 1 380px;height:460px;border-radius:30px;overflow:hidden"><img src="/img/founder-portrait.jpg" alt="Dorcas Oni, founder of RetainLabs" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block"></div><div style="flex:1 1 460px;display:flex;flex-direction:column;gap:16px"><div style="font-size:13px;font-weight:700;letter-spacing:.08em;color:#4F7A00">MEET DORCAS ONI</div><h2 style="margin:0;font-size:36px;line-height:1.1;letter-spacing:-0.03em">Two parts of a career, brought together.</h2><p style="margin:0;font-size:17px;line-height:1.7;color:#4A6063">Dorcas founded RetainLabs to bring two parts of her career together. She studied Education and Biology at Obafemi Awolowo University and has spent more than six years working in digital marketing with international clients. She has completed 200+ projects, including email work for brands such as Odevie Genève.</p><p style="margin:0;font-size:17px;line-height:1.7;color:#4A6063">Alongside client work, she has helped about 150 people develop practical digital skills through training initiatives with the Nexus Team. That teaching experience shapes every workshop and project handover at RetainLabs. She placed third in the 2026 National Essay Competition.</p></div></div></section>` },
    ],
    band: ['Work with us', 'Tell us about one task you would like to make easier, or invite Dorcas to train your team.', 'Work with us', '/contact#quote'],
  },

  /* ---------------- PRICING ---------------- */
  {
    route: 'pricing', title: 'Pricing | RetainLabs', crumb: [['Pricing']],
    desc: 'How RetainLabs pricing works: one-time projects, ongoing support and corporate training, confirmed in writing before work begins.',
    h1: 'What will your project *cost?*',
    lead: 'Use the starting points below to plan your budget. Tell us what you need and we’ll confirm the deliverables, timeline and total cost in writing before work begins.',
    cta: ['Request a quote', '/contact#quote'],
    blocks: [
      { t: 'cards', title: 'Compare the *options*', items: [
        ['One-time projects', 'A defined piece of work such as a website, email setup or CRM implementation. The proposal lists what we’ll build and hand over.'],
        ['Ongoing support', 'Regular campaigns, reporting or maintenance. Your quote specifies the monthly workload and what counts as additional work.'],
        ['Corporate training', 'Tell us the topic, location, delivery format, group size and preferred dates so we can price the session.']] },
      { t: 'text', title: 'What changes *the price?*', p: 'The number of pages, integrations, automations, participants and revisions can all affect the work involved. We’ll identify third-party fees such as hosting, messaging and software separately. Items without a published price are a custom quote.' },
    ],
    faq: [['Can we start small?', 'Yes. Choose a single service or ask for a phased proposal with the most urgent work first.'], ['Which currency will I pay in?', 'Your written quote will confirm the agreed currency, payment schedule and how long the quote is valid.']],
    band: ['Get a written estimate', 'Tell us what you need and we will confirm scope, timing and cost in writing.', 'Get a written estimate', '/contact#quote'],
  },

  /* ---------------- RESOURCES HUB ---------------- */
  {
    route: 'resources', title: 'Resources | RetainLabs', crumb: [['Resources']],
    desc: 'Short assessments, practical checklists and guides you can use with your team this week.',
    h1: 'Find one thing *you can improve today*',
    lead: 'Choose a short assessment, a practical checklist or a guide you can use with your team.',
    cta: ['Explore free tools', '/free-tools'], cta2: ['Browse the guides', '/resources/guides'],
    blocks: [
      { t: 'cards', title: '*Tools*', items: [
        ['Follow-Up Leak Check', 'Answer eight questions to find the first customer enquiry your team should investigate.', '/leak-check', 'Start the three-minute check'],
        ['Repeat order calculator', 'Try different order values and purchase rates to see how the estimate changes.', '/free-tools#calculator', 'Try the calculator']] },
      { t: 'text', title: 'Guides and *checklists*', p: 'Start with online visibility, website enquiries or AI-assisted follow-up. If you run an online store, explore our longer guides on repeat sales. <a href="/resources/guides" style="font-weight:600;color:#4F7A00">Browse the guides →</a>' },
      { t: 'cards', title: 'From the *blog*', items: [['What to do after Black Friday', 'What should happen after Black Friday? A two-week plan for helping first-time buyers and learning what to improve next.', '/blog/what-to-do-after-black-friday', 'Read the article']] },
    ],
    band: ['Free tools for your next team meeting', 'Check how your team handles enquiries or explore a repeat-order scenario. Use the result to choose one change to test.', 'Start the three-minute check', '/leak-check'],
  },
];
