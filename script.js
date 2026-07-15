/* ==========================================================================
   Creatosaurus Playbook — script.js
   Single source of truth (SECTIONS) drives both the sidebar nav and the
   main content. Each section is an ordered array of reusable "blocks"
   (callout, accordion, table, cards, steps, checklist, stats, badges,
   heading) — add new content by composing these, not by inventing new
   one-off markup per section.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Icons (inline SVG strings, reused across nav + callouts)            */
  /* ------------------------------------------------------------------ */

  const ICONS = {
    home:        '<svg viewBox="0 0 16 16" fill="none"><path d="M2 7.5L8 2l6 5.5M3.5 6.5V14h9V6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    rocket:      '<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5c2 1 3.5 3.5 3.5 6.5 0 1.5-.5 3-1 4l-2.5 2-2.5-2c-.5-1-1-2.5-1-4C4.5 5 6 2.5 8 1.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="8" cy="7" r="1.1" stroke="currentColor" stroke-width="1.2"/></svg>',
    spark:       '<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5l1.4 4.1L13.5 7l-4.1 1.4L8 12.5l-1.4-4.1L2.5 7l4.1-1.4L8 1.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    key:         '<svg viewBox="0 0 16 16" fill="none"><circle cx="5.5" cy="9.5" r="2.7" stroke="currentColor" stroke-width="1.3"/><path d="M7.5 7.5 13 2m-3 3 1.5 1.5M11.5 3.5 13 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    handshake:   '<svg viewBox="0 0 16 16" fill="none"><path d="M2 7l3-2 3 2 3-2 3 2M2 7v3l3 2 2-1.5 2 1.5 3-2V7" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    shield:      '<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5 13 3.5v4c0 3.5-2.2 5.7-5 7-2.8-1.3-5-3.5-5-7v-4L8 1.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    scale:       '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2v11M4.5 4h7M3 4l-2 4h4L3 4Zm10 0l-2 4h4l-2-4Z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wrench:      '<svg viewBox="0 0 16 16" fill="none"><path d="M10.5 2.5a3 3 0 0 0-3.8 3.6L2 11l1.5 1.5 4.9-4.7a3 3 0 0 0 3.6-3.8l-1.9 1.9-1.6-.4-.4-1.6 1.9-1.9Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    layers:      '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2 2 5l6 3 6-3-6-3ZM2 8l6 3 6-3M2 11l6 3 6-3" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    help:        '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.3"/><path d="M6.2 6.3a1.8 1.8 0 1 1 2.7 1.6c-.6.4-.9.7-.9 1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".15" fill="currentColor" stroke="currentColor"/></svg>',
    escalate:    '<svg viewBox="0 0 16 16" fill="none"><path d="M2 13V9l4-2v6H2Zm6 0V6l4-2v9H8Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    info:        '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/><path d="M10 9v4.5M10 6.6v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    warning:     '<svg viewBox="0 0 20 20" fill="none"><path d="M10 3 18 16H2L10 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 8.3v3.4M10 14v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    success:     '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/><path d="M6.8 10.2l2.1 2.1 4.3-4.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron:     '<svg viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search:      '<svg viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.4"/><path d="M11 11L14.5 14.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    compass:     '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.3" stroke="currentColor" stroke-width="1.3"/><path d="M10.3 5.7 9 9l-3.3 1.3L7 7l3.3-1.3Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>',
    arrow:       '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h9.5M8.5 4l4.5 4-4.5 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const CALLOUT_META = {
    info:    { icon: ICONS.info,    label: 'Note' },
    warning: { icon: ICONS.warning, label: 'Warning' },
    success: { icon: ICONS.success, label: 'Success' }
  };

  /* ------------------------------------------------------------------ */
  /* Single source of truth: sections data                               */
  /* ------------------------------------------------------------------ */

  const SECTIONS = [
    {
      id: 'home', title: 'Home', icon: 'home', group: 'Overview',
      eyebrow: 'Welcome',
      intro: 'This is the Creatosaurus Operations Manual — the one place Schbang teams go to onboard a client, defend Partner Access on a call, explain a confusing number on a report, or find out exactly who to escalate to. It exists so that getting unblocked never depends on which senior teammate happens to be free.',
      blocks: [
        {
          type: 'callout',
          items: [
            { type: 'info', title: 'Purpose', text: 'Creatosaurus connects with every account Schbang runs — reporting, competitor tracking, audience intel, publishing. This manual turns the knowledge currently sitting in a few people\u2019s heads into something anyone can search in under 10 seconds, any time of day.' }
          ]
        },
        { type: 'heading', text: 'Who should use this' },
        {
          type: 'cards',
          items: [
            { icon: 'rocket',    title: 'Executives',        text: 'New to an account, connecting a client\u2019s Instagram for the first time, or reading their first competition report.' },
            { icon: 'handshake', title: 'Account Managers',   text: 'Fielding client questions live on a call — security objections, discrepancy questions, "why do we need this."' },
            { icon: 'wrench',    title: 'Operations',         text: 'Working the queue of connection requests, permission errors, and data-mismatch tickets.' },
            { icon: 'shield',    title: 'Client-facing teams', text: 'Anyone who needs to sound confident about Partner Access, reporting, or a client\u2019s specific number without pinging a senior first.' }
          ]
        },
        { type: 'heading', text: 'How to use this playbook' },
        {
          type: 'steps',
          items: [
            { title: 'Justifying the tool', text: 'Start with \u201cWhy Creatosaurus\u201d if you need to explain the value to yourself or a skeptical client.' },
            { title: 'Getting access', text: 'Go to \u201cPartner Access\u201d the moment a client asks about security, passwords, or "why do you need admin on our page."' },
            { title: 'Before you escalate', text: 'Check \u201cData Discrepancies\u201d or \u201cTroubleshooting\u201d before raising a ticket — most number-mismatch questions are already answered there.' }
          ]
        },
        { type: 'heading', text: 'Quick links' },
        {
          type: 'cards',
          items: [
            { icon: 'spark',     title: 'Why Creatosaurus',        text: 'Business case, capabilities, and what it replaces.', href: '#why-creatosaurus' },
            { icon: 'key',       title: 'Partner Access',          text: 'Business Manager, permissions, and security objections.', href: '#partner-access' },
            { icon: 'handshake', title: 'Client Onboarding SOP',   text: 'Step-by-step connection checklist.', href: '#client-onboarding-sop' },
            { icon: 'scale',     title: 'Objection Handling',      text: 'Internal and client pushback, scripted.', href: '#objection-handling' },
            { icon: 'layers',    title: 'Data Discrepancies',      text: 'Why two reports never show the same number.', href: '#data-discrepancies' },
            { icon: 'wrench',    title: 'Troubleshooting',         text: 'Issue \u2192 cause \u2192 fix \u2192 escalation.', href: '#troubleshooting' },
            { icon: 'escalate',  title: 'Escalation Matrix',       text: 'Exactly who owns what, in order.', href: '#escalation-matrix' },
            { icon: 'help',      title: 'FAQs',                    text: 'Fast answers, grouped by audience.', href: '#faqs' }
          ]
        },
        {
          type: 'callout',
          items: [
            { type: 'success', title: 'Search tips', text: 'Press "/" anywhere on this site to jump into search. It matches section titles, FAQ questions, and table content — try pasting the client\u2019s actual question ("can you post content for us") before writing a fresh answer from scratch.' }
          ]
        }
      ]
    },
    {
      id: 'getting-started', title: 'Getting Started', icon: 'rocket', group: 'Overview',
      eyebrow: 'Onboarding',
      intro: `Before you touch a live client account, get these four things done. This isn't the full manual \u2014 it's what makes the rest of it make sense.`,
      blocks: [
        { type: 'checklist', label: 'Day one checklist', items: [
          `Get your Creatosaurus login from Ops and confirm you are added to the appropriate client workspace and can see at least one live client account.`,
          `Read \u201cWhy Creatosaurus\u201d and \u201cPartner Access\u201d \u2014 together they answer most of what a client asks on a first call.`,
          `Shadow one live client onboarding call before you run one solo.`,
          `Know Schbang\u2019s Business ID by heart \u2014 you\u2019ll be asked for it on nearly every connection call.`
        ]},
        { type: 'callout', items: [
          { type: 'info', title: 'You don\u2019t need to memorize everything', text: `Nobody expects a full metric glossary memorized in week one. What you need is to know <em>which section of this playbook</em> to open live on a call \u2014 that\u2019s the entire point of it existing.` }
        ]}
      ]
    },
    {
      id: 'why-creatosaurus', title: 'Why Creatosaurus', icon: 'spark', group: 'Overview',
      eyebrow: 'Positioning',
      intro: `Creatosaurus is Schbang\u2019s integrated social analytics layer \u2014 reporting, competitor tracking, audience intelligence and publishing, sitting on top of Meta\u2019s own data. This is your answer key for \u201cwhy are we doing this,\u201d whether it\u2019s a client, a colleague, or yourself at 11pm before a report is due.`,
      blocks: [
        {
          type: 'callout',
          items: [
            { type: 'info', title: 'Positioning', text: `Creatosaurus is Schbang\u2019s integrated social analytics layer \u2014 reporting, competitor tracking, audience intelligence and publishing, sitting on top of Meta\u2019s own data. It also covers Inbox, MCP, and API access \u2014 not just the reporting layer most people think of first.` }
          ]
        },
        {
          type: 'callout',
          items: [
            { type: 'warning', title: 'This isn\u2019t optional tooling', text: `Creatosaurus is required internally at Schbang \u2014 it feeds NSM tracking and CSAT monitoring across every account, and gives leadership one comparable view of brand health instead of each team\u2019s own spreadsheet. An account that isn\u2019t connected is invisible to that view.` }
          ]
        },
        { type: 'heading', text: 'Objections you\u2019ll hear first' },
        {
          type: 'accordion', label: 'Talking points',
          items: [
            { q: 'Why do we need this when Meta Insights already exists?', a: `Meta Insights is native but siloed to one account at a time, tracks no competitors, and Meta itself limits the metrics and insights available. Creatosaurus sits on the same Meta API \u2014 same source data \u2014 and adds a full set of tracking metrics, competitor tracking, longer history, audience intelligence, Inbox, API and MCP access, plus a consistent reporting layer that outputs client-ready PDF/Excel/PPT without anyone screenshotting a dashboard. Just as important: secure, scalable account access. Instead of giving individual Schbang team members admin-level access, clients share their Business Portfolio ID as a partner at a partial access level \u2014 so Schbang\u2019s team can work on the account without ever holding the username/password or admin permissions.` },
            { q: 'Why should we spend time connecting this?', a: `The connection itself is a one-time, client-side task that takes about 15 minutes (see the Client Onboarding SOP). Every month after that, it removes the hours a team would otherwise spend pulling screenshots and rebuilding charts by hand.` },
            { q: 'Why can\u2019t we continue with manual reports?', a: `Manual reports don\u2019t scale past a handful of accounts, drift in format from person to person and client to client, Meta doesn\u2019t show the full set of metrics, and they leave no audit trail if a client challenges a number weeks later. A Creatosaurus report pulls from the same dataset every time \u2014 last month\u2019s numbers don\u2019t quietly change.` },
            { q: 'Why is this mandatory for Schbang?', a: `Because NSM and CSAT tracking run centrally across every account, not account-by-account. An account that isn\u2019t on Creatosaurus can\u2019t be scored or benchmarked the same way in a leadership review as one that is. Account access also becomes standardized, following industry-standard partner access guidelines \u2014 which keeps Schbang\u2019s team updated with data and analytics across both clients and the internal team.` },
            { q: 'How does this help NSM?', a: `NSM needs a consistent, comparable metric set across accounts. Creatosaurus standardizes that data collection so NSM tracking isn\u2019t dependent on whichever format one account team happens to use.` },
            { q: 'How does this help CSAT?', a: `It gives everyone on the account team a fast, credible way to show a client progress \u2014 and to catch a performance dip before the client notices it first. Both move CSAT.` },
            { q: 'How does this improve brand health tracking?', a: `Competitor data and audience intelligence sit right next to the client\u2019s own numbers, so \u201cbrand health\u201d isn\u2019t just \u201cdid our followers go up\u201d \u2014 it\u2019s \u201cdid we grow relative to the category, and is our audience actually engaging.\u201d` },
            { q: 'How much time does this save every month?', a: `Meaningfully less manual report-building time per account. <em>TODO: Ops to confirm a specific hours-saved figure before quoting an exact number to a client \u2014 keep this qualitative until then.</em>` },
            { q: 'What happens if a client never connects Creatosaurus?', a: `The account runs on manual reporting only \u2014 no competitor data, no centralized NSM/CSAT visibility, and every report takes longer to build and is harder to defend if a client questions a number.` }
          ]
        },
        { type: 'heading', text: 'What you get' },
        {
          type: 'cards',
          items: [
            { icon: 'layers',    title: 'Reporting',           text: 'Automated Account (profile-level), Content (post-level) and Audience (demographics) reports \u2014 no manual screenshotting.' },
            { icon: 'scale',     title: 'Competitor Analysis', text: 'Followers, posting cadence, content mix and engagement across competitor accounts, refreshed on the same schedule as your own report.' },
            { icon: 'compass',   title: 'Historical Data',     text: 'Pull performance trends back up to 2+ years \u2014 well beyond what most native platform dashboards retain. More than 2 years can be provided on custom request.' },
            { icon: 'rocket',    title: 'Growth Analysis',     text: 'Follower growth, gained vs lost followers, and day-wise trend lines for views, reach, interactions and engagement.' },
            { icon: 'shield',    title: 'Audience Insights',   text: 'Age, gender, geography and activity-time breakdowns for both your total follower base and your engaged audience specifically.' },
            { icon: 'handshake', title: 'Exports',             text: 'Every report is available as PDF, Excel, or PPT \u2014 hand the client the format they\u2019ll actually open.' }
          ]
        },
        {
          type: 'stats',
          items: [
            { value: '2+ yrs', label: 'of historical data available' },
            { value: '30,000+', label: 'users across the platform (vendor-reported)' },
            { value: '70', label: 'countries using Creatosaurus' },
            { value: '4.7/5', label: 'rated on Product Hunt & G2' }
          ]
        },
        {
          type: 'table', label: 'Which analytics tab to use',
          data: {
            headers: ['Tab', 'Data type', 'Provided by', 'Best for'],
            rows: [
              ['Account', 'Account/profile level (reporting period)', 'Official Meta', 'Tracking overall account performance within a specific date range'],
              ['Content', 'Content/post level (lifetime)', 'Official Meta', 'Benchmarking individual posts against each other'],
              ['Audience', 'Demographics', 'Official Meta', 'Understanding who the audience actually is'],
              ['Competitor', 'Regular competitor data (lifetime)', 'Official Meta', 'Cross-checking against Meta Business Suite\u2019s own competitor view']
            ]
          }
        },
        {
          type: 'callout',
          items: [
            { type: 'success', title: 'The one-line version for a client', text: `\u201cThis gives you the same Meta data you already trust, plus a full set of additional metrics that Meta doesn\u2019t offer, plus competitor tracking and 2+ years of history \u2014 delivered in one consistent report instead of four separate screenshots.\u201d` }
          ]
        }
      ]
    },
    {
      id: 'partner-access', title: 'Partner Access', icon: 'key', group: 'Operations',
      eyebrow: 'Access & Permissions',
      intro: `This is the section clients push back on hardest \u2014 and the one your credibility rides on. Nothing here requires a password. Read it before your first Partner Access call, not during it.`,
      blocks: [
        {
          type: 'callout',
          items: [
            { type: 'warning', title: 'The one thing to get right', text: `We never ask for Instagram or Facebook login credentials. We ask for <strong>Partner Access</strong> \u2014 a scoped, revocable grant inside the client\u2019s own Meta Business Manager. The client\u2019s ownership of their assets never changes.` }
          ]
        },
        { type: 'heading', text: 'The 4 assets, in plain language' },
        {
          type: 'cards',
          items: [
            { icon: 'layers',    title: 'Business Manager (FBM)', text: 'The central account at business.facebook.com that owns and organizes all of a brand\u2019s Pages, ad accounts and Instagram profiles.' },
            { icon: 'handshake', title: 'Facebook Page',          text: 'The brand\u2019s public presence on Facebook. Required for most ad placements and for linking Instagram.' },
            { icon: 'spark',     title: 'Instagram Account',      text: 'The brand\u2019s Instagram profile \u2014 must be a Professional account, connected for placements and creative.' },
            { icon: 'key',       title: 'Business ID',            text: 'A unique number identifying the client\u2019s Business Manager. Sharing Schbang\u2019s own Business ID is the only \u201ccredential\u201d exchanged \u2014 it\u2019s a public identifier, not a secret.' }
          ]
        },
        { type: 'heading', text: 'What the client actually has to do' },
        {
          type: 'steps',
          items: [
            { title: 'Share Schbang\u2019s Business ID with the client POC', text: 'This is the only identifier exchanged \u2014 it isn\u2019t a password and can\u2019t be used to log into anything.' },
            { title: 'Client gives Schbang partner access to 4 asset types', text: 'Facebook Pages, Ad account (important \u2014 this is what enables the organic vs paid split in reports), Apps, and Instagram account.' },
            { title: 'Client assigns Partial Access to all four \u2014 not Full Control', text: 'See the comparison below for exactly what Partial Access does and doesn\u2019t allow.' }
          ]
        },
        { type: 'heading', text: 'Partial Access vs Full Control' },
        {
          type: 'table', label: 'What Partial Access actually grants',
          data: {
            headers: ['Permission', 'What it lets us do', 'Included in Partial Access?'],
            rows: [
              ['Content', 'Create, manage or delete posts, stories and more as the Page', 'Yes'],
              ['Community activity', 'Review and respond to comments, remove unwanted content, report activity', 'Yes'],
              ['Messages and calls', 'Send and respond to messages and calls as the Page', 'Yes'],
              ['Ads', 'Create, manage and delete ads for the Page; manage ad partnerships', 'Yes'],
              ['Insights', 'See how the Page, content and ads perform', 'Yes'],
              ['Revenue', 'View and export Page monetization and earnings data', 'Optional \u2014 rarely needed']
            ]
          }
        },
        {
          type: 'callout',
          items: [
            { type: 'info', title: 'Why Partial Access, never Full Control', text: `Full Control would let us add or remove other admins, delete the Page itself, and manage billing \u2014 none of which Schbang needs to do the job. Partial Access grants every permission required to report, publish and manage ads, with zero ability to take the asset away from the client.` }
          ]
        },
        { type: 'heading', text: 'Security assurances \u2014 safe to repeat to a client verbatim' },
        {
          type: 'checklist', label: 'Sourced directly from Creatosaurus\u2019s security documentation',
          items: [
            'Connects via official OAuth only \u2014 verified on Meta, LinkedIn, Google, X, Pinterest and YouTube\u2019s own developer platforms.',
            'We never see social media passwords. Tokens are scoped, encrypted, and revocable by the client at any time.',
            'Creatosaurus acts as a data processor only \u2014 client data is never sold, never shared between organizations, never used outside the product.',
            'Analytics and inbox data are pulled in real time, not stored on Creatosaurus servers after the session ends.',
            'Indian customer data resides on AWS Mumbai Region, fully compliant with the DPDP Act \u2014 with ISO 27001, SOC 1/2/3 and PCI DSS certifications, 24/7 SOC monitoring and independent penetration testing multiple times a year.'
          ]
        },
        { type: 'heading', text: 'Client objections \u2014 security' },
        {
          type: 'accordion', label: 'Client-facing',
          items: [
            { q: 'We don\u2019t share access with agencies.', a: `<strong>Short:</strong> You\u2019re not sharing access to your account \u2014 you\u2019re granting scoped permissions inside your own Business Manager, which you control and can revoke instantly. <strong>Detailed:</strong> Partner Access is Meta\u2019s own recommended structure for agencies; nothing changes hands outside Meta\u2019s system, and your Business Manager stays the sole owner of every asset.` },
            { q: 'Can this delete our assets?', a: `<strong>Short:</strong> No \u2014 Partial Access doesn\u2019t include the ability to delete the Page, remove the Business Manager, or transfer ownership. <strong>Detailed:</strong> Those actions require Full Control or Admin-level ownership, which we never request. Content can be created or edited under Partial Access; the asset itself cannot be removed.` },
            { q: 'Can you post content on our behalf?', a: `<strong>Short:</strong> Yes, that\u2019s the point \u2014 but only the content permission is granted, and it\u2019s auditable and revocable at any time from your side. <strong>Detailed:</strong> Posting is part of the agreed scope of work; it\u2019s not a side-effect of a broader grant. You can review or pull this permission whenever you want without affecting anything else.` },
            { q: 'Can you access our passwords?', a: `<strong>Short:</strong> No \u2014 we never see or store your password. <strong>Detailed:</strong> Connection happens through official OAuth only. We receive a scoped, encrypted token from Meta, not your login credentials, and that token can be revoked by you at any time.` },
            { q: 'Our IT team won\u2019t allow this.', a: `<strong>Short:</strong> Ask your IT team to review Meta\u2019s own Business Manager Partner Access model \u2014 it\u2019s the same structure Meta recommends for every agency relationship, not a Schbang-specific integration. <strong>Detailed:</strong> Offer to loop IT into a short call; most objections here resolve once IT sees this is a native Meta permission tier, not a third-party plugin requesting broad OAuth scopes.` },
            { q: 'Our legal team needs to review this first.', a: `<strong>Short:</strong> Completely fair \u2014 share the Privacy & Security Assurance points above and Creatosaurus\u2019s documentation with legal. <strong>Detailed:</strong> This is a reasonable, low-risk ask for a client of any size. Don\u2019t push back on the review; just make sure legal has the actual documentation rather than a verbal summary.` },
            { q: 'What if we stop working with Schbang?', a: `<strong>Short:</strong> You revoke our Partner Access from your Business Manager in a few clicks \u2014 nothing on our end can block that. <strong>Detailed:</strong> Because ownership always stays with the client, offboarding is a client-side action, not something that requires Schbang\u2019s cooperation.` },
            { q: 'What if the employee who granted access leaves?', a: `<strong>Short:</strong> Access lives with the Business Manager, not with the individual who set it up \u2014 so nothing breaks when they leave. <strong>Detailed:</strong> This is actually one of the strongest arguments <em>for</em> Partner Access over ad-hoc personal logins: there\u2019s no single point of failure tied to one employee\u2019s account.` },
            { q: 'What if Meta changes its policies?', a: `<strong>Short:</strong> Creatosaurus connects through Meta\u2019s official, versioned developer platform, so it adapts alongside Meta\u2019s own policy changes. <strong>Detailed:</strong> This is a vendor-management question more than a client one \u2014 flag any breaking Meta policy change to Ops so the connection method can be updated centrally rather than account-by-account.` },
            { q: 'We already have another agency connected \u2014 won\u2019t this conflict?', a: `<strong>Short:</strong> No \u2014 multiple partners can hold access to the same Business Manager at once with no conflict. <strong>Detailed:</strong> Each partner\u2019s access is independent and scoped separately; adding Schbang doesn\u2019t remove or interfere with any existing partner\u2019s permissions.` }
          ]
        },
        { type: 'heading', text: 'Internal team objections' },
        {
          type: 'accordion', label: 'Internal team',
          items: [
            { q: '"I don\u2019t understand Business Manager well enough to explain it."', a: `<strong>Why it\u2019s said:</strong> Business Manager is genuinely unfamiliar to anyone who hasn\u2019t set one up. <strong>Why it\u2019s not a blocker:</strong> You don\u2019t need to explain how Business Manager works \u2014 you need the 3-step flow above and the 4-assets cards. <strong>Response:</strong> Walk the client through the steps on this page, live, sharing your screen. <strong>Escalate?</strong> No \u2014 self-serve from this section first.` },
            { q: '"I don\u2019t know who owns the client\u2019s Facebook Page."', a: `<strong>Why it\u2019s said:</strong> Ownership is often unclear on the client side too, especially with legacy pages set up by a past employee or another agency. <strong>Why it\u2019s not a blocker:</strong> This is exactly what \u201cNo FBM\u201d / \u201cNo Facebook Page\u201d edge cases exist for. <strong>Response:</strong> Ask the client directly \u2014 \u201cwho manages your Facebook Page today?\u201d \u2014 and check the Edge Cases section for the specific missing-asset scenario. <strong>Escalate?</strong> Only if the client genuinely cannot identify who has admin access \u2014 escalate to Account Manager.` },
            { q: '"The client asked something technical I couldn\u2019t answer."', a: `<strong>Why it\u2019s said:</strong> Happens to everyone in the first few calls. <strong>Why it\u2019s not a blocker:</strong> \u201cLet me confirm that and follow up today\u201d is a completely acceptable answer \u2014 guessing is not. <strong>Response:</strong> Note the exact question, check FAQs and Data Discrepancies, and follow up same day. <strong>Escalate?</strong> Only if the FAQ/Troubleshooting sections don\u2019t cover it \u2014 then loop in your Account Manager before replying to the client.` },
            { q: '"We don\u2019t have bandwidth for this right now."', a: `<strong>Why it\u2019s said:</strong> Connection can feel like an extra task on top of active deliverables. <strong>Why it\u2019s incorrect:</strong> The client-side setup takes about 15 minutes once and saves hours every month after \u2014 the bandwidth cost is almost entirely front-loaded. <strong>Response:</strong> Book a 15-minute slot with the client POC directly rather than treating it as an open-ended task. <strong>Escalate?</strong> No.` },
            { q: '"We\u2019ve managed fine without this so far."', a: `<strong>Why it\u2019s said:</strong> Manual reporting has \u201cworked\u201d in the sense that reports got sent. <strong>Why it\u2019s incorrect:</strong> \u201cWorked\u201d and \u201cvisible to NSM/CSAT tracking\u201d are different things \u2014 an unconnected account has no centralized record. <strong>Response:</strong> Reframe as a compliance/visibility requirement, not a nice-to-have. <strong>Escalate?</strong> No, unless there\u2019s active resistance from the account lead \u2014 then Account Manager.` },
            { q: '"The client won\u2019t agree to this."', a: `<strong>Why it\u2019s said:</strong> Often said before the client has actually been asked, based on an assumption. <strong>Why it\u2019s incorrect:</strong> Most security objections dissolve once the client sees the Partial Access permission list and security assurances above \u2014 ask before assuming. <strong>Response:</strong> Use the Client Objections accordion above verbatim on the actual call. <strong>Escalate?</strong> Only if the client has explicitly declined after seeing the documentation \u2014 then Account Manager.` },
            { q: '"The client already gets reports \u2014 why do we need this too?"', a: `<strong>Why it\u2019s said:</strong> Confuses "a report gets sent" with "the account is tracked the same way every other account is." <strong>Why it\u2019s incorrect:</strong> Manual reports aren\u2019t visible to NSM/CSAT and don\u2019t include competitor data. <strong>Response:</strong> Point back to \u201cWhy Creatosaurus\u201d for the NSM/CSAT explanation. <strong>Escalate?</strong> No.` },
            { q: '"This isn\u2019t a priority right now."', a: `<strong>Why it\u2019s said:</strong> Usually said when there\u2019s a more urgent deliverable due. <strong>Why it\u2019s incorrect:</strong> It\u2019s a one-time 15-minute client task \u2014 it doesn\u2019t compete with deliverable time the way it\u2019s framed to. <strong>Response:</strong> Schedule it alongside an existing client call rather than as a separate ask. <strong>Escalate?</strong> No, unless it\u2019s been deprioritized for more than one full reporting cycle \u2014 then Account Manager.` }
          ]
        },
        {
          type: 'checklist', label: 'Before you hand off to the account team',
          items: [
            'Business ID confirmed with the client',
            'All assets sit under one Business Manager',
            'Partner roles assigned (Partial Access, not Full Control)',
            '10-minute client call done to walk them through what they just granted'
          ]
        }
      ]
    },
    {
      id: 'client-onboarding-sop', title: 'Client Onboarding SOP', icon: 'handshake', group: 'Operations',
      eyebrow: 'Standard Operating Procedure',
      intro: `The connection flow, start to finish. Follow this in order \u2014 skipping the verification step is the single most common cause of a "why is my report empty" ticket a week later.`,
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Kickoff call \u2014 confirm scope and identify the POC', text: 'Confirm which platforms are in scope (Instagram at minimum) and who on the client side can grant Business Manager access.' },
            { title: 'Share Schbang\u2019s Business ID', text: 'Send it directly to the POC \u2014 this is the only identifier they need from Schbang.' },
            { title: 'Client grants Partner Access to 4 asset types', text: 'Facebook Pages, Ad account, Apps, and Instagram account \u2014 all as Partial Access, per the Partner Access section.' },
            { title: 'Verify the assets landed correctly', text: 'Under Business Settings \u2192 Partners \u2192 Schbang, confirm the Page and Instagram account both show under "Assets that you assigned."' },
            { title: 'Pull a first Account report', text: 'Confirm data is actually flowing before telling the client the connection is complete \u2014 an accepted invite doesn\u2019t always mean data is syncing yet.' },
            { title: 'Walk the client through their first report', text: 'A short call here prevents most first-month "why don\u2019t these numbers match Meta" tickets \u2014 see Data Discrepancies for the script.' }
          ]
        },
        {
          type: 'table', label: 'What "connected" should look like, per asset',
          data: {
            headers: ['Asset', 'Requirement', 'How to verify'],
            rows: [
              ['Instagram', 'Must be a Professional/Business account, linked to a Facebook Page', 'Appears under Instagram accounts in Business Settings with Schbang listed as a partner'],
              ['Facebook Page', 'Connecting person needs Admin or Editor access on the Page', 'Page appears under Pages in Business Settings, owned by the client\u2019s FBM'],
              ['Ad account', 'Needed for organic vs paid data split', 'Ad account appears under Ad accounts with Schbang partner access assigned'],
              ['Business Manager', 'Must exist and actively own the Page + Instagram', 'Business ID is visible and locatable under Business Info']
            ]
          }
        },
        {
          type: 'checklist', label: 'Completion checklist',
          items: [
            'Business ID confirmed with the client',
            'All assets sit under one Business Manager',
            'Partner roles assigned (Partial Access, not Full Control)',
            '10-minute client call done to walk them through what they just granted'
          ]
        },
        {
          type: 'callout',
          items: [
            { type: 'warning', title: 'If any asset is missing', text: `If the client doesn\u2019t have a Facebook Page, a Business Manager, or an Instagram account connected yet, don\u2019t try to improvise \u2014 the exact fix for each of those three situations is documented step-by-step in <a href="#edge-cases">Edge Cases</a>.` }
          ]
        }
      ]
    },
    {
      id: 'objection-handling', title: 'Objection Handling', icon: 'scale', group: 'Operations',
      eyebrow: 'Sales & Support',
      intro: `Security objections specific to Partner Access live in that section. This page covers the broader pushback \u2014 from your own team and from clients \u2014 about the platform and process generally.`,
      blocks: [
        { type: 'heading', text: 'Internal team objections' },
        {
          type: 'accordion', label: 'Internal team',
          items: [
            { q: '"We don\u2019t have bandwidth."', a: `<strong>Why said:</strong> Feels like one more task on an already full plate. <strong>Why incorrect:</strong> The task is mostly client-side and one-time; the ongoing Schbang effort is lower than manual reporting, not higher. <strong>Response:</strong> "This replaces time you\u2019re already spending building reports by hand \u2014 it doesn\u2019t add to it." <strong>Action:</strong> Book the 15-minute client call this week. <strong>Escalate?</strong> No.` },
            { q: '"We\u2019ll do it later."', a: `<strong>Why said:</strong> No immediate deadline pressure. <strong>Why incorrect:</strong> "Later" accounts are the ones missing from NSM/CSAT reviews when leadership asks for account-level data. <strong>Response:</strong> Tie it to the next reporting cycle deadline, not an open-ended "later." <strong>Action:</strong> Set a specific date with the Account Manager. <strong>Escalate?</strong> If it slips past two reporting cycles, yes \u2014 Account Manager.` },
            { q: '"The client won\u2019t agree."', a: `<strong>Why said:</strong> Assumption, often untested. <strong>Why incorrect:</strong> Most objections dissolve once the client actually sees the security documentation \u2014 see Partner Access. <strong>Response:</strong> Ask before assuming; use the scripted client answers verbatim. <strong>Action:</strong> Send the Partner Access security summary directly to the client POC. <strong>Escalate?</strong> Only after an explicit decline post-documentation.` },
            { q: '"This isn\u2019t important."', a: `<strong>Why said:</strong> Genuinely unaware Creatosaurus feeds NSM/CSAT. <strong>Why incorrect:</strong> See "Why Creatosaurus" \u2014 it\u2019s a Schbang-wide tracking requirement, not a nice-to-have per account. <strong>Response:</strong> Share the "Why Creatosaurus" section directly. <strong>Action:</strong> None beyond that \u2014 self-serve. <strong>Escalate?</strong> No.` },
            { q: '"The client already gets reports."', a: `<strong>Why said:</strong> Conflates "a report exists" with "the account is tracked centrally." <strong>Why incorrect:</strong> Manual reports aren\u2019t visible to NSM/CSAT and carry no competitor data. Reporting is one thing; standardized NSM/CSAT tracking is a different thing entirely. There\u2019s also a day-to-day angle: if the internal Schbang account team doesn\u2019t have regular access to analytics, how do you close the feedback loop or course-correct based on data between report cycles? Creatosaurus makes analytics accessible to every account team member at Schbang\u2019s end, not just whoever builds the report. <strong>Response:</strong> "This isn\u2019t a replacement report \u2014 it\u2019s what makes this account visible company-wide, and it\u2019s what lets our own team stay on top of your numbers day-to-day, not just on report day." <strong>Action:</strong> None. <strong>Escalate?</strong> No.` },
            { q: '"We\u2019ve managed without this."', a: `<strong>Why said:</strong> Reports have historically gone out on time. <strong>Why incorrect:</strong> "Managed" isn\u2019t the same as "benchmarked" \u2014 without Creatosaurus there\u2019s no audit trail or competitor context. <strong>Response:</strong> Reframe as a visibility gap, not a performance failure. <strong>Action:</strong> None. <strong>Escalate?</strong> No.` },
            { q: '"I don\u2019t know how to answer security questions."', a: `<strong>Why said:</strong> Security/legal questions feel outside an executive\u2019s comfort zone. <strong>Why incorrect:</strong> The full scripted answer set is in Partner Access \u2014 it doesn\u2019t require improvising. <strong>Response:</strong> "Let me pull that up" is fine mid-call. <strong>Action:</strong> Bookmark the Partner Access section. <strong>Escalate?</strong> Only for questions the accordion genuinely doesn\u2019t cover.` },
            { q: '"The client asked something technical."', a: `<strong>Why said:</strong> Metric definitions or Meta-specific behavior can go deep fast. <strong>Why incorrect:</strong> Data Discrepancies and the FAQ cover the vast majority of these. <strong>Response:</strong> "Let me confirm and follow up today" beats a guessed answer every time. <strong>Action:</strong> Check FAQs/Data Discrepancies before replying. <strong>Escalate?</strong> If not covered there, yes \u2014 Account Manager, same day.` },
            { q: '"I don\u2019t understand Business Manager."', a: `<strong>Why said:</strong> Genuinely unfamiliar territory for anyone who hasn\u2019t set one up personally. <strong>Why incorrect:</strong> You don\u2019t need deep Meta expertise \u2014 you need the 3-step flow and 4-asset cards in Partner Access. <strong>Response:</strong> Share your screen and walk through that section live. <strong>Action:</strong> Re-read Partner Access before the next call. <strong>Escalate?</strong> No.` },
            { q: '"I don\u2019t know who owns the page."', a: `<strong>Why said:</strong> Common with legacy pages set up by a past employee or prior agency. <strong>Why incorrect:</strong> This is exactly what the documented Edge Cases exist to solve. <strong>Response:</strong> Ask the client directly who currently manages the Page. <strong>Action:</strong> Check Edge Cases for the specific missing/misassigned-ownership scenario. <strong>Escalate?</strong> If the client genuinely can\u2019t identify an owner, yes \u2014 Account Manager.` }
          ]
        },
        { type: 'heading', text: 'Client objections' },
        {
          type: 'accordion', label: 'Client-facing',
          items: [
            { q: '"We\u2019ll need management approval."', a: `<strong>Short:</strong> Completely reasonable \u2014 send the Partner Access documentation for that approval process. <strong>Detailed:</strong> This is a normal internal process for any client; the fastest path through it is giving their management the actual security assurance points rather than a verbal summary.` },
            { q: '"Our IT team won\u2019t allow it."', a: `<strong>Short:</strong> Offer a short call with IT \u2014 this is Meta\u2019s own recommended agency access model, not a third-party integration. <strong>Detailed:</strong> Most IT objections resolve once they see it\u2019s a native Business Manager permission tier with OAuth-only connection, not a broad-scope plugin.` },
            { q: '"We don\u2019t share access."', a: `<strong>Short:</strong> You\u2019re not sharing access to your account \u2014 you\u2019re granting scoped, revocable permissions you control. <strong>Detailed:</strong> Nothing here transfers ownership; the client\u2019s Business Manager remains the sole owner of every asset at all times. Also worth asking back: without some form of access, how would the Schbang team actually do your reporting? Having access to your data and analytics is what lets us continuously improve and move the account forward \u2014 it brings clarity and transparency to everyone working on it, on both sides.` },
            { q: '"Our legal team needs to review."', a: `<strong>Short:</strong> Send Creatosaurus\u2019s security documentation directly to legal. <strong>Detailed:</strong> This is a fair, low-friction ask \u2014 don\u2019t push back, just make sure legal gets the actual documentation, not a paraphrase.` },
            { q: '"We already have another agency."', a: `<strong>Short:</strong> No conflict \u2014 multiple partners can hold independent access to the same Business Manager. <strong>Detailed:</strong> Adding Schbang doesn\u2019t remove or interfere with any existing partner\u2019s permissions; each grant is scoped separately.` },
            { q: '"We already have reports."', a: `<strong>Short:</strong> This isn\u2019t a replacement for those reports \u2014 it adds competitor data and centralized tracking they don\u2019t include. <strong>Detailed:</strong> Position it as additive, not redundant \u2014 see "Why Creatosaurus" for the specific gaps it closes. It also gives you a fuller set of metrics than what you\u2019re currently getting, with clear, standardized metric definitions across every report \u2014 not something that varies by whoever built it.` },
            { q: '"Can this delete my assets?"', a: `<strong>Short:</strong> No \u2014 Partial Access can\u2019t delete a Page or remove the Business Manager. <strong>Detailed:</strong> Those actions require Full Control or Admin ownership, which Schbang never requests.` },
            { q: '"Can you post content?"', a: `<strong>Short:</strong> Yes, that\u2019s part of the agreed scope \u2014 and it\u2019s auditable and revocable by you at any time. <strong>Detailed:</strong> Posting permission is a specific, visible line item in what\u2019s granted, not a side effect of a broader access level.` },
            { q: '"Can you access my passwords?"', a: `<strong>Short:</strong> No \u2014 we connect via OAuth and never see or store your password. <strong>Detailed:</strong> Meta issues us a scoped, encrypted token, which you can revoke yourself at any time without needing our involvement.` },
            { q: '"What if we stop working together?"', a: `<strong>Short:</strong> You remove our Partner Access from your Business Manager in a few clicks. <strong>Detailed:</strong> Because ownership always stays with you, offboarding is entirely a client-side action.` },
            { q: '"What if my employee leaves?"', a: `<strong>Short:</strong> Nothing breaks \u2014 access lives with the Business Manager, not the individual who set it up. <strong>Detailed:</strong> This is one of the strongest arguments for Partner Access over any informal, personal-login arrangement.` },
            { q: '"What if Meta changes?"', a: `<strong>Short:</strong> Creatosaurus connects through Meta\u2019s official developer platform and updates alongside Meta\u2019s own policy changes. <strong>Detailed:</strong> Flag any breaking change to Ops \u2014 it\u2019s handled centrally, not account by account.` },
            { q: '"What if we don\u2019t do this?"', a: `<strong>Short:</strong> The account runs on manual reporting only \u2014 slower, with no competitor data and no centralized tracking. <strong>Detailed:</strong> Nothing breaks immediately, but the account loses the NSM/CSAT visibility and benchmarking every connected account gets.` }
          ]
        }
      ]
    },
    {
      id: 'data-discrepancies', title: 'Data Discrepancies', icon: 'layers', group: 'Troubleshooting',
      eyebrow: 'Data Integrity',
      intro: `Two reports showing two different numbers for the same account, same month, does not mean either one is wrong. This is the single most common source of client tickets \u2014 read this before you escalate one.`,
      blocks: [
        {
          type: 'callout',
          items: [
            { type: 'info', title: 'The rule to internalize', text: `Every Creatosaurus tab answers a slightly different question. Account asks "how did the account perform in this exact date range." Content asks "how has this specific post performed since it went live." Neither is more correct \u2014 they\u2019re not measuring the same thing.` }
          ]
        },
        { type: 'heading', text: 'The 4 tabs, compared' },
        {
          type: 'table', label: 'Account vs Content vs Audience vs Competitor',
          data: {
            headers: ['Tab', 'Data type', 'Time range', 'What\u2019s included'],
            rows: [
              ['Account', 'Account/profile level', 'Reporting period only (your selected dates)', 'All engagement on all content posted in range, plus historical post activity, ads, boosted and other profile activity \u2014 the biggest number of the three'],
              ['Content', 'Content/post level', 'Lifetime (from publish date forward)', 'Organic + boosted engagement on content posted in range, tracked for its full life \u2014 medium-sized, can look smaller than Account'],
              ['Audience', 'Demographics', 'Lifetime', 'Audience composition only \u2014 not a performance number, so not directly comparable to the other tabs'],
              ['Competitor', 'Regular competitor data', 'Lifetime', 'Official Meta-provided competitor view, organic + boosted, feed/reels/collab/story']
            ]
          }
        },
        { type: 'heading', text: 'Lifetime vs Reporting Period, in one paragraph' },
        {
          type: 'diagram',
          label: 'What each tab actually includes',
          caption: 'Each tab is a smaller slice of the same underlying activity \u2014 Account is the widest scope, Competitor the narrowest.',
          html: `<svg viewBox="0 0 900 360" xmlns="http://www.w3.org/2000/svg">
            <g style="color:var(--accent)">
              <circle cx="150" cy="160" r="130" fill="currentColor" fill-opacity="0.10"/>
              <circle cx="150" cy="160" r="98"  fill="currentColor" fill-opacity="0.18"/>
              <circle cx="150" cy="160" r="66"  fill="currentColor" fill-opacity="0.28"/>
              <circle cx="150" cy="160" r="32"  fill="currentColor" fill-opacity="0.45"/>
            </g>
            <text x="150" y="42" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Profile + Ads + boosted +</text>
            <text x="150" y="55" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">historical posts + more</text>
            <text x="150" y="97" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Organic + Boosted</text>
            <text x="150" y="132" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">Content Posted</text>
            <text x="150" y="157" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Feed / Reel / Collab</text>
            <text x="150" y="169" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Story / Live</text>
            <text x="150" y="300" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Account tab</text>
            <text x="150" y="320" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">Profile/Account level</text>
            <text x="150" y="335" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">(Reporting Period) data</text>

            <g style="color:var(--accent)">
              <circle cx="450" cy="160" r="98" fill="currentColor" fill-opacity="0.18"/>
              <circle cx="450" cy="160" r="66" fill="currentColor" fill-opacity="0.28"/>
              <circle cx="450" cy="160" r="32" fill="currentColor" fill-opacity="0.45"/>
            </g>
            <text x="450" y="70" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Organic + Boosted</text>
            <text x="450" y="105" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">Content Posted</text>
            <text x="450" y="157" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Feed / Reel</text>
            <text x="450" y="169" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Collab / Story</text>
            <text x="450" y="300" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Content tab</text>
            <text x="450" y="320" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">Post-level</text>
            <text x="450" y="335" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">(Lifetime) data</text>

            <g style="color:var(--accent)">
              <circle cx="750" cy="160" r="66" fill="currentColor" fill-opacity="0.22"/>
              <circle cx="750" cy="160" r="32" fill="currentColor" fill-opacity="0.45"/>
            </g>
            <text x="750" y="105" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Organic only</text>
            <text x="750" y="163" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Feed / Reel</text>
            <text x="750" y="300" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Competitor tab</text>
            <text x="750" y="320" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">Limited, post-level</text>
            <text x="750" y="335" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">(organic, Lifetime) data</text>
          </svg>`
        },
        {
          type: 'callout',
          items: [
            { type: 'info', title: 'A concrete example', text: `Say two posts go live on June 30th. Pull a Reporting Period report on July 15th scoped to June, and it might show <strong>300 impressions</strong> \u2014 only what happened inside that date window. Pull a Lifetime report on the same posts the same day, and it might show <strong>500 impressions</strong> \u2014 because it includes the 200 additional views those posts picked up after June ended. Neither number is wrong; they\u2019re counting different things.` }
          ]
        },
        {
          type: 'callout',
          items: [
            { type: 'success', title: 'Engagement Rate is adjustable, not fixed', text: `ER is a derived formula, not a raw metric \u2014 its inputs (followers, views, or reach as the denominator) can be adjusted on request, so don\u2019t assume one client\u2019s ER definition automatically matches another\u2019s. For consistent month-over-month comparisons, pull Lifetime reports on the same date each month \u2014 older posts keep accumulating engagement, so the exact date you pull on affects the number.` }
          ]
        },
        {
          type: 'accordion', label: 'The distinction that explains 80% of tickets',
          items: [
            { q: 'Why do profile-level and post-level numbers show different totals for the same period?', a: `Reporting Period (profile-level) counts only what happened inside your selected dates. Lifetime (post-level) counts everything a post has earned since it went live \u2014 including engagement that happened after your reporting window closed. A post published on the 30th can still be earning likes when you pull a report two weeks later, and Lifetime data will include those.` },
            { q: 'Which one should I use for a campaign review with a strict start/end date?', a: `Reporting Period. It\u2019s the only one of the two that strictly respects your date boundaries.` },
            { q: 'Which one should I use to compare which post performed best overall?', a: `Lifetime. It captures a post\u2019s full engagement history regardless of when those interactions actually happened.` },
            { q: 'Why do my post metrics keep changing every time I pull the report?', a: `Because people keep engaging with older content. Lifetime numbers for a post will keep rising for as long as it keeps getting likes, comments or views \u2014 pull reports on the same date each month for consistent month-over-month comparisons.` },
            { q: 'Is there a daily breakdown available for post performance?', a: `Only within Reporting Period (profile-level) data. Lifetime reports show cumulative, grand-total numbers by design and don\u2019t break down day by day.` },
            { q: 'What do "post-level" and "profile-level" actually mean, in plain terms?', a: `<strong>Post-level:</strong> analytics linked directly to one piece of content, tracking its cumulative engagement over its entire lifespan (this is Lifetime data). <strong>Profile-level</strong> (or page-level): analytics aggregated for the whole account over a strictly defined date range \u2014 total reach, impressions or engagement across a specific month, for example (this is Reporting Period data).` }
          ]
        },
        { type: 'heading', text: 'A real example, from an actual Schbang export' },
        {
          type: 'callout',
          items: [
            { type: 'warning', title: 'Same account, same month, two different content totals', text: `A real June content export for this account contains two summary sheets: <em>"Content Summary \u2014 Post + Reels + Our Collab + Other Collab"</em> and <em>"Content Summary \u2014 Post + Reel + Our Collab."</em> They report different totals for the same period, because one includes both kinds of Collaboration posts and the other only counts our own collab posts. If a client points at two numbers from the same file and asks why they don\u2019t match, check which content types each summary actually includes before assuming something\u2019s broken.` }
          ]
        },
        { type: 'heading', text: 'Why Meta and Creatosaurus never match exactly' },
        {
          type: 'accordion', label: 'Common mismatch causes',
          items: [
            { q: 'In general, how does Creatosaurus data compare with Meta?', a: `Overall, Creatosaurus numbers match directly with the Meta dashboard \u2014 we\u2019ve previously matched every data point head-on, one by one, across all metrics, to confirm the numbers line up.` },
            { q: 'Organic vs Boosted vs Ads', a: `Meta\u2019s native dashboard sometimes blends organic and paid activity by default in some places, and shows a breakdown in others. Creatosaurus\u2019s Account tab lets you see organic + boosted combined, and also see the breakdown \u2014 both are available. Confirm which split each side is actually looking at before comparing numbers directly.` },
            { q: 'Reach vs Impressions', a: `Reach counts unique accounts that saw a post; impressions (or "views") count every time it was shown, including repeat views by the same account. A post can have far more views than reach \u2014 that\u2019s expected, not an error.` },
            { q: 'Missing posts', a: `Usually one of: the post was published before the account was connected (historical import gaps), the post was deleted after publishing but before the sync ran, or it\u2019s a content type (e.g. a Story) that a specific report tab doesn\u2019t track \u2014 check the "What\u2019s included" row for that tab first.` },
            { q: 'Delayed sync', a: `Meta\u2019s own API doesn\u2019t deliver data instantly \u2014 there\u2019s generally a 1\u20132 day delay from Meta\u2019s side (2 days is typical), and same-day numbers can be incomplete for several hours after a post goes live. If a client is checking a post from this morning, tell them to expect the number to still be settling.` },
            { q: 'Timezone differences', a: `Meta reports some metrics in UTC / PST / PDT by default; if a report boundary looks off by a few hours right at midnight on the start or end date, timezone handling is the first thing to check, not a data bug.` },
            { q: 'Deleted posts', a: `A deleted post disappears from Lifetime, Content-level reporting going forward, but any Reporting Period totals that already counted its engagement while it was live are not retroactively changed \u2014 which is why a monthly Account-tab total can look "too high" for the posts currently visible on the profile.` },
            { q: 'Historical imports', a: `Historical data pulled in after an account connects can take about 2 days to fully sync and populate, and won\u2019t retroactively include activity from before the account existed on the platform at all \u2014 don\u2019t expect Year 1 numbers for an account that launched last quarter.` }
          ]
        },
        { type: 'heading', text: 'How to explain a discrepancy to a client in 3 lines' },
        {
          type: 'checklist', label: 'The script',
          items: [
            '"These two numbers are answering slightly different questions \u2014 one is scoped to this date range only, the other tracks the post\u2019s full lifetime."',
            '"Neither number is wrong \u2014 they\u2019re just not meant to be compared directly."',
            '"Here\u2019s which one to use going forward for [the specific thing they\u2019re trying to measure]."'
          ]
        }
      ]
    },
    {
      id: 'edge-cases', title: 'Edge Cases', icon: 'warning', group: 'Troubleshooting',
      eyebrow: 'Documented Failure Patterns',
      intro: `Beyond a clean connection, setup tends to fail in one of a handful of predictable ways. The first three are documented directly in Schbang\u2019s Meta Connection Guide; the rest are common patterns worth knowing before they surprise you.`,
      blocks: [
        { type: 'heading', text: 'The 3 documented Meta connection failures' },
        {
          type: 'table', label: 'From the Meta Connection Guide',
          data: {
            headers: ['Problem', 'What you\u2019ll see', 'Resolution', 'Escalation owner'],
            rows: [
              ['No Facebook Page', 'Instagram present in Business Settings; no Page listed under Pages; Page-linked ad objectives unavailable', 'Client creates a Public Page (Menu \u2192 Pages \u2192 Create Page \u2192 Public Page), fills in required fields, and publishes it \u2014 then links the existing Instagram to it', 'Executive, self-serve'],
              ['No Business Manager (FBM)', 'Business ID can\u2019t be located; Page & Instagram appear under a personal profile; the asset request has nowhere to route', 'Client signs up at facebook.com/business/tools/meta-business-suite, then adds the existing Page as "an existing Facebook Page" under Business Settings \u2192 Pages \u2192 Add', 'Executive, self-serve'],
              ['FBM exists but no Instagram connected', 'Page present under FBM; no Instagram under Instagram accounts; IG placements can\u2019t be selected in Ads Manager', 'Client goes to Business Settings \u2192 Instagram accounts \u2192 Add \u2192 Claim an Instagram account, then logs into the respective Instagram account to link it', 'Executive, self-serve']
            ]
          }
        },
        { type: 'heading', text: 'Other edge cases worth knowing' },
        {
          type: 'table', label: 'Not in the vendor documentation \u2014 based on common SaaS onboarding patterns',
          data: {
            headers: ['Problem', 'Likely reason', 'Resolution', 'Escalation owner'],
            rows: [
              ['Wrong Business Manager identified', 'Client has multiple FBMs (e.g. one per brand) and shares the wrong Business ID', 'Ask the client to confirm which FBM actually owns the specific Page/Instagram in question before re-sending the ID', 'Executive'],
              ['No one on the client side has Admin access', 'Original admin left the company without transferring ownership', 'Client must go through Meta\u2019s own account recovery / business verification process \u2014 this cannot be bypassed by Schbang', 'Account Manager \u2192 Meta Business Support'],
              ['Another agency already holds Partner Access', 'A previous or concurrent agency relationship left a partner grant in place', 'No conflict by default \u2014 Schbang\u2019s access is added alongside it, not instead of it; confirm scope with the client if unsure', 'Executive'],
              ['Business verification pending with Meta', 'Client\u2019s Business Manager itself is mid-verification with Meta, which can limit some ad-related permissions temporarily', 'Wait for Meta verification to complete before expecting full ad-account-level data \u2014 organic reporting is usually unaffected', 'Ops'],
              ['Permission mismatch (client granted Full Control instead of Partial Access)', 'Client clicked through the flow too quickly or misunderstood the permission screen', 'Ask the client to adjust the grant down to Partial Access in Business Settings \u2192 Partners \u2014 Schbang doesn\u2019t need or want Full Control', 'Executive'],
              ['Client\u2019s Instagram is still a Personal account, not Professional', 'Never converted, or reverted after a prior change', 'Client converts it to a Professional account from the Instagram app before it can be claimed into the Business Manager', 'Executive, self-serve']
            ]
          }
        }
      ]
    },
    {
      id: 'troubleshooting', title: 'Troubleshooting', icon: 'wrench', group: 'Troubleshooting',
      eyebrow: 'Support',
      intro: `General issues that show up after a connection is otherwise working \u2014 as opposed to the connection-time failures covered in Edge Cases.`,
      blocks: [
        {
          type: 'table', label: 'Issue triage',
          data: {
            headers: ['Issue', 'Possible cause', 'Resolution', 'Escalate to'],
            rows: [
              ['Report shows zero or near-zero engagement', 'Account was only just connected; historical data hasn\u2019t populated yet, or the date range predates the connection', 'Wait for the next sync cycle; confirm the report\u2019s date range starts on/after the connection date', 'Ops if still empty after 24\u201348 hours'],
              ['A specific post is missing from the report', 'Post was deleted after publishing, or falls under a content type that tab doesn\u2019t track (see Data Discrepancies)', 'Check the tab\u2019s "what\u2019s included" scope first before assuming a sync failure', 'Ops if the post is confirmed live and still missing'],
              ['Numbers don\u2019t match what the client sees on Meta directly', 'Organic vs boosted split, reach vs impressions, or reporting period vs lifetime mismatch', 'Use the Data Discrepancies section\u2019s explanation script', 'No escalation needed \u2014 self-serve first'],
              ['Client can\u2019t see themselves listed under Partners in Business Settings', 'Partner Access request was sent but never accepted, or accepted on the wrong Business Manager', 'Re-confirm the correct Business ID was used and re-send the invite', 'Executive, self-serve'],
              ['Ad account data is missing from the organic/paid split', 'Ad account access wasn\u2019t included in the original Partner Access grant', 'Ask the client to add Ad account under the same Partner Access flow', 'Executive, self-serve'],
              ['Competitor tab shows fewer competitors than expected', 'Competitor tracking is capped by what\u2019s configured for that report \u2014 not all accounts are added by default', 'Confirm with Ops which competitor accounts were configured for this report', 'Ops'],
              ['Report PDF/Excel/PPT export fails or looks broken', 'Temporary platform issue, or the report was generated mid-sync', 'Retry the export after a few minutes; if it persists, it\u2019s a platform-side issue', 'Creatosaurus support (via Ops)'],
              ['A previously-connected account suddenly shows no new data', 'Token expired or was revoked (e.g. an admin change on the client side), or Meta API access was interrupted', 'Ask the client whether anyone recently changed Business Manager admins or reviewed connected apps', 'Ops \u2192 re-establish Partner Access if the token was revoked'],
              ['Engagement Rate looks unrealistically high for one competitor', 'A single viral post is skewing an averaged rate \u2014 this is expected behavior, not a bug', 'Check that competitor\u2019s Best Performing Posts list; one outlier post explains most of these cases', 'No escalation needed'],
              ['Client asks why yesterday\u2019s post numbers are still changing', 'Meta\u2019s API has a sync delay \u2014 same-day numbers settle over several hours', 'Explain the delay; re-check the number the next day before treating it as wrong', 'No escalation needed']
            ]
          }
        }
      ]
    },
    {
      id: 'templates', title: 'Templates', icon: 'layers', group: 'Resources',
      eyebrow: 'Resources',
      intro: `Ready-to-copy email and WhatsApp templates for the most common Partner Access moments. Swap the bracketed placeholders and send.`,
      blocks: [
        {
          type: 'callout',
          items: [
            { type: 'warning', title: 'Confirm the Business ID before sending', text: `Schbang\u2019s Business ID has appeared as more than one value across internal documentation. <em>TODO: confirm the single current, correct Business ID with Ops</em> before it goes into any client-facing template \u2014 sending the wrong one sends a client\u2019s access request to the wrong entity.` }
          ]
        },
        { type: 'heading', text: 'Email' },
        {
          type: 'accordion', label: 'Copy-paste ready',
          items: [
            { q: 'Partner Access request', a: `<strong>Subject:</strong> Setting up Schbang\u2019s reporting access \u2014 one quick step<br><br>Hi [Client Name],<br><br>To get your account onto our reporting dashboard, we just need Partner Access inside your Meta Business Manager \u2014 a scoped, revocable permission, not a login or password.<br><br>What we\u2019ll need:<br>1. Add Schbang as a partner using our Business ID: [SCHBANG BUSINESS ID]<br>2. Grant Partial Access (not Full Control) to: Facebook Pages, Ad account, Apps, and Instagram account<br><br>This takes about 15 minutes and doesn\u2019t require sharing any credentials. Happy to hop on a quick call and walk through it live if that\u2019s easier.<br><br>Best,<br>[Your name]` },
            { q: 'Reminder (no response yet)', a: `<strong>Subject:</strong> Quick reminder \u2014 Partner Access setup<br><br>Hi [Client Name],<br><br>Following up on the Partner Access request from [date] \u2014 this is the one remaining step before we can get your reporting dashboard live.<br><br>Let us know if a specific asset (Page, Instagram, Ad account) is proving tricky and we\u2019ll help sort it \u2014 or happy to jump on a 10-minute call if that\u2019s faster.<br><br>Best,<br>[Your name]` },
            { q: 'Follow-up (post-connection)', a: `<strong>Subject:</strong> You\u2019re connected \u2014 here\u2019s what\u2019s next<br><br>Hi [Client Name],<br><br>Thanks for granting access \u2014 [Instagram handle] is now connected. Your first report will be ready by [date].<br><br>If any numbers look different from what you\u2019re used to seeing directly on Meta, that\u2019s usually expected \u2014 flag it and we\u2019ll walk you through why.<br><br>Best,<br>[Your name]` },
            { q: 'Missing permissions', a: `<strong>Subject:</strong> One asset still needs access \u2014 [specific asset]<br><br>Hi [Client Name],<br><br>We noticed [Facebook Page / Ad account / Instagram account] hasn\u2019t come through in the Partner Access grant yet. Could you add access to that specific asset when you get a chance? Everything else looks correctly connected on our end.<br><br>Best,<br>[Your name]` }
          ]
        },
        { type: 'heading', text: 'WhatsApp' },
        {
          type: 'accordion', label: 'Short-form',
          items: [
            { q: 'Initial ask', a: `Hi [Name] \u2014 quick one, could you grant Schbang partner access on your Meta Business Manager when you get a moment? Takes ~15 mins, no password needed. Happy to call and walk you through it if easier 🙂` },
            { q: 'Reminder', a: `Hey [Name], just following up on the Partner Access step from earlier this week \u2014 anything blocking it on your end?` },
            { q: 'Connection confirmed', a: `Hi [Name] \u2014 you\u2019re all connected! First report coming by [date] 🎉` },
            { q: 'Missing asset', a: `Hi [Name], looks like [asset] access is still missing from the Partner Access grant \u2014 could you add that one when you get a chance?` }
          ]
        }
      ]
    },
    {
      id: 'faqs', title: 'FAQs', icon: 'help', group: 'Resources',
      eyebrow: 'Frequently Asked',
      intro: `75 fast answers, grouped by topic. Press "/" to search instead of scrolling if you already know roughly what you\u2019re looking for.`,
      blocks: [
        { type: 'heading', text: 'Why Creatosaurus' },
        {
          type: 'accordion', label: 'General',
          items: [
            { q: 'What is Creatosaurus?', a: 'An integrated social analytics platform handling reporting, competitor tracking, audience insights and publishing in one system.' },
            { q: 'Is Creatosaurus a Schbang product?', a: 'No \u2014 it\u2019s a third-party platform Schbang uses. Schbang provides the strategy and client relationship on top of it.' },
            { q: 'Does every client need to be on Creatosaurus?', a: 'Yes \u2014 it\u2019s required internally for NSM and CSAT tracking across all accounts, and it also powers monthly client reporting and gives the internal Schbang team access to analytics.' },
            { q: 'What platforms does it connect to?', a: 'Meta (Facebook/Instagram), LinkedIn, Google, X, Pinterest and YouTube, via each platform\u2019s official developer connection.' },
            { q: 'How far back can I pull historical data?', a: 'Up to 2 years \u2014 well beyond most native platform dashboards. Can go beyond 2 years on custom request.' },
            { q: 'Can I export a report as PDF?', a: 'Yes \u2014 PDF, Excel and PPT are all supported.' },
            { q: 'Does it replace Meta Business Suite?', a: 'No \u2014 it sits on the same Meta data and adds competitor tracking, longer history and unified reporting Meta doesn\u2019t offer natively.' },
            { q: 'Can it track competitors who aren\u2019t Schbang clients?', a: 'Yes \u2014 competitor tracking works on any public account added to a report, client or not.' },
            { q: 'Does Creatosaurus post content automatically?', a: 'No, it doesn\u2019t post automatically. It can publish on Schbang\u2019s behalf within the agreed scope, permission and approval, using the same Partner Access permissions used for reporting.' },
            { q: 'Is there a cost to the client for using Creatosaurus?', a: '<em>TODO \u2014 confirm the commercial/billing model with Ops before answering a client directly.</em>' },
            { q: 'Can a client log into Creatosaurus themselves?', a: '<em>TODO \u2014 confirm whether client-facing logins are offered with Ops.</em>' },
            { q: 'What does NSM stand for and why does it matter?', a: 'Schbang\u2019s internal account-tracking framework \u2014 Creatosaurus is the data source feeding it.' },
            { q: 'How does this affect CSAT?', a: 'Faster, more credible reporting and earlier visibility into performance dips \u2014 both move client satisfaction scores.' },
            { q: 'What happens if we never connect a client?', a: 'The account runs on manual reporting only, with no competitor data and no NSM/CSAT visibility.' }
          ]
        },
        { type: 'heading', text: 'Partner Access & Security' },
        {
          type: 'accordion', label: 'Access & permissions',
          items: [
            { q: 'Do we ever need the client\u2019s password?', a: 'No \u2014 never. Connection is via OAuth only.' },
            { q: 'What\u2019s the difference between Partner Access and a personal admin login?', a: 'Partner Access is scoped to a business (Schbang), not an individual, and survives employee turnover on both sides.' },
            { q: 'What is a Business ID?', a: 'A public identifier for a Business Manager \u2014 not a secret, and unusable for logging into anything.' },
            { q: 'Can the client revoke access at any time?', a: 'Yes \u2014 instantly, from their own Business Manager, with no cooperation needed from Schbang.' },
            { q: 'Why Partial Access instead of Full Control?', a: 'Partial Access covers everything needed for reporting, publishing and ads; Full Control adds admin/deletion rights we don\u2019t need.' },
            { q: 'Does Partial Access let us delete the client\u2019s Page?', a: 'No.' },
            { q: 'Does Partial Access expose the client\u2019s password?', a: 'No \u2014 passwords are never exposed at any point in this flow.' },
            { q: 'Can the client still post on their own Page after granting access?', a: 'Yes \u2014 Partner Access is additive, not exclusive.' },
            { q: 'What if the client has another agency already connected?', a: 'No conflict \u2014 multiple partners can hold independent access on the same Business Manager.' },
            { q: 'Is the client\u2019s data ever sold or shared?', a: 'No \u2014 Creatosaurus acts as a data processor only.' },
            { q: 'Where is Indian customer data stored?', a: 'AWS Mumbai Region, DPDP Act compliant.' },
            { q: 'What security certifications does the infrastructure carry?', a: 'ISO 27001, SOC 1/2/3 and PCI DSS, inherited via AWS, with 24/7 SOC monitoring and regular penetration testing.' },
            { q: 'Does data get stored permanently on Creatosaurus\u2019s servers?', a: 'No \u2014 analytics and inbox data are pulled in real time and not retained after the session.' },
            { q: 'What happens to access if the employee who set it up leaves?', a: 'Nothing \u2014 access is tied to the Business Manager, not the individual.' },
            { q: 'Can Schbang add other admins to the client\u2019s Business Manager without permission?', a: 'No \u2014 Partial Access doesn\u2019t include the ability to manage other admins.' }
          ]
        },
        { type: 'heading', text: 'Reporting & Data Discrepancies' },
        {
          type: 'accordion', label: 'Metrics & numbers',
          items: [
            { q: 'Why don\u2019t my Account numbers match Meta\u2019s own dashboard?', a: 'Different tabs measure different scopes \u2014 see Data Discrepancies for the specific cause.' },
            { q: 'What\u2019s the difference between Reach and Views/Impressions?', a: 'Reach counts unique accounts reached; Views/Impressions count every time content was shown, including repeats.' },
            { q: 'Why did a post\u2019s likes go up after the reporting period closed?', a: 'Lifetime data keeps counting engagement after your date range ends; Reporting Period data doesn\u2019t.' },
            { q: 'Which report should I use for a strict campaign date range?', a: 'Reporting Period (profile-level) data.' },
            { q: 'Which report should I use to compare posts against each other?', a: 'Lifetime (post/content-level) data.' },
            { q: 'Why is Engagement Rate different across tabs?', a: 'ER is a derived formula whose inputs (which activities count, organic vs boosted) differ by tab \u2014 variance is expected.' },
            { q: 'Can I see day-by-day performance?', a: 'Only within Reporting Period (profile-level) reports \u2014 Lifetime data is cumulative only.' },
            { q: 'Why does a deleted post still show in a monthly total?', a: 'Reporting Period totals already counted its engagement while it was live; deleting it later doesn\u2019t retroactively remove that.' },
            { q: 'Why is a competitor\u2019s Engagement Rate absurdly high one month?', a: 'Usually one viral post skewing the average \u2014 check their Best Performing Posts list.' },
            { q: 'How many competitors can be tracked at once?', a: 'Depends on what\u2019s configured for that specific report \u2014 confirm with Ops if a client expects more.' },
            { q: 'Does the Content tab include boosted posts?', a: 'Yes \u2014 organic and boosted combined.' },
            { q: 'Why does the same account show two different "content" totals in one export?', a: 'Different summary sheets scope different content types (e.g. with vs without Collaboration posts) \u2014 check which types each includes.' },
            { q: 'Does timezone explain a boundary-date mismatch?', a: 'Yes \u2014 Meta reports some metrics in UTC / PST / PDT by default, which can shift numbers right at midnight on a start/end date.' },
            { q: 'Why hasn\u2019t today\u2019s post data settled yet?', a: 'Meta\u2019s API has a same-day sync delay \u2014 numbers can take several hours to stabilize.' },
            { q: 'Can historical data include activity from before an account existed?', a: 'No \u2014 historical imports can\u2019t create data that never existed.' }
          ]
        },
        { type: 'heading', text: 'Troubleshooting & Connection' },
        {
          type: 'accordion', label: 'Setup & sync issues',
          items: [
            { q: 'The client has no Facebook Page \u2014 what now?', a: 'They create a Public Page and link the existing Instagram to it \u2014 see Edge Cases.' },
            { q: 'The client has Facebook and Instagram but no Business Manager \u2014 what now?', a: 'They sign up for Meta Business Suite and add the existing Page as an existing Facebook Page.' },
            { q: 'FBM and Page exist but no Instagram is connected \u2014 what now?', a: 'They claim the Instagram account from Business Settings and log in to link it.' },
            { q: 'The client\u2019s Instagram is Personal, not Professional \u2014 what now?', a: 'They convert it to Professional from the Instagram app before it can be claimed.' },
            { q: 'A partner invite was sent but never accepted \u2014 what now?', a: 'Re-confirm the correct Business ID was used and re-send it.' },
            { q: 'The client granted Full Control by mistake \u2014 what now?', a: 'Ask them to adjust the grant down to Partial Access in Business Settings \u2192 Partners.' },
            { q: 'A report shows zero engagement right after connecting \u2014 is that a bug?', a: 'Usually not \u2014 historical data takes time to populate; confirm the date range starts on/after the connection date.' },
            { q: 'A specific post is missing from a report \u2014 why?', a: 'It may have been deleted, or it\u2019s a content type that tab doesn\u2019t track.' },
            { q: 'An export (PDF/Excel/PPT) fails to generate \u2014 what now?', a: 'Retry after a few minutes; if it persists, it\u2019s likely a platform-side issue \u2014 raise with Creatosaurus support via Ops.' },
            { q: 'A previously-connected account suddenly stops showing new data \u2014 why?', a: 'Likely a revoked or expired token, often from an admin change on the client\u2019s Business Manager.' },
            { q: 'Ad account data is missing from the organic/paid split \u2014 why?', a: 'Ad account access wasn\u2019t included in the original Partner Access grant.' },
            { q: 'Who do I ask if I don\u2019t know who owns a client\u2019s Page?', a: 'The client directly \u2014 ask who currently manages it, then check Edge Cases.' },
            { q: 'What if the client\u2019s Business Manager is mid-verification with Meta?', a: 'Ad-related permissions may be temporarily limited; organic reporting is usually unaffected.' },
            { q: 'What if I genuinely can\u2019t answer a client\u2019s technical question live?', a: 'Say you\u2019ll confirm and follow up the same day \u2014 don\u2019t guess.' },
            { q: 'Where do I check before raising a ticket for a "wrong number"?', a: 'Data Discrepancies and this FAQ \u2014 most mismatch questions are already answered there.' }
          ]
        },
        { type: 'heading', text: 'Process & Escalation' },
        {
          type: 'accordion', label: 'Ownership & workflow',
          items: [
            { q: 'Who owns the client relationship day to day?', a: 'The Account Manager assigned to that account.' },
            { q: 'Who do I go to for a connection issue I can\u2019t resolve myself?', a: 'Ops \u2014 see the Escalation Matrix.' },
            { q: 'Who do I go to for a platform-side bug?', a: 'Ops, who escalate to the Creatosaurus team directly.' },
            { q: 'When should an Executive escalate rather than self-serve?', a: 'Whenever the fix needs client-side action they can\u2019t perform, or it\u2019s a platform bug beyond Ops\u2019s control.' },
            { q: 'What should I do before escalating a data discrepancy?', a: 'Check Data Discrepancies and the FAQ first \u2014 most are explainable without escalation.' },
            { q: 'What should I have ready before escalating to Ops?', a: 'The client\u2019s Business ID, the specific asset affected, and what\u2019s already been tried.' },
            { q: 'How fast should a client email get a response?', a: '<em>TODO \u2014 confirm target response-time SLAs with Ops before quoting one to a client.</em>' },
            { q: 'Who approves exceptions to the Partial Access standard?', a: '<em>TODO \u2014 confirm the approval owner for any Full Control request with Ops/leadership.</em>' },
            { q: 'Who maintains this playbook?', a: '<em>TODO \u2014 confirm the designated owner and review cadence.</em>' },
            { q: 'What if a client asks a legal/compliance question beyond what\u2019s documented here?', a: 'Escalate to the Account Manager, who loops in legal/compliance as needed.' },
            { q: 'What if a client refuses Partner Access entirely?', a: 'Escalate to the Account Manager \u2014 this is a commercial/relationship decision, not a solo call.' },
            { q: 'Can I promise a client a specific reporting cadence?', a: 'Only what\u2019s already agreed in their scope of work \u2014 check with the Account Manager before committing to anything new.' },
            { q: 'What if two teammates give a client conflicting answers?', a: 'Whoever spoke to the client most recently should follow up and correct it directly.' },
            { q: 'Should I ever share this playbook externally?', a: 'No \u2014 it\u2019s internal only.' },
            { q: 'Where do I suggest a fix or missing topic in this playbook?', a: '<em>TODO \u2014 confirm the feedback channel with Ops.</em>' }
          ]
        }
      ]
    },
    {
      id: 'escalation-matrix', title: 'Escalation Matrix', icon: 'escalate', group: 'Resources',
      eyebrow: 'Escalation',
      intro: `Exactly who owns what, in order. When in doubt, escalate one level up rather than sitting on an unresolved client-facing issue.`,
      blocks: [
        {
          type: 'table', label: 'Executive \u2192 Account Manager \u2192 Ops \u2192 Creatosaurus Team',
          data: {
            headers: ['Level', 'Handles', 'Example issues', 'Escalate further if\u2026'],
            rows: [
              ['Executive', 'Day-to-day client comms, standard onboarding, self-serve edge cases, scripted objections', 'Connection walkthroughs, security FAQ answers, first-report walkthrough', 'Client declines after seeing documentation, a technical question isn\u2019t covered in this playbook, or Page ownership can\u2019t be identified'],
              ['Account Manager', 'Commercial/relationship decisions, client refusal, conflicting answers, legal/compliance questions', 'Client refuses Partner Access entirely, approval-level pushback, cadence/SLA commitments', 'The issue turns out to be a genuine platform bug or data pipeline failure, not a relationship issue'],
              ['Ops', 'Connection/token issues, revoked or expired access, missing ad account data, export failures, competitor tracking configuration', 'Previously-connected account stops syncing, export fails repeatedly, competitor list needs updating', 'Issue persists after standard fixes and looks like a Creatosaurus platform-side bug'],
              ['Creatosaurus Team', 'Platform bugs, API-level sync failures, feature requests, security incidents', 'Prolonged sync outage across multiple accounts, suspected data-integrity issue at the platform level', 'N/A \u2014 top of the chain']
            ]
          }
        },
        {
          type: 'callout',
          items: [
            { type: 'warning', title: 'Severity & response times', text: `<em>TODO: Ops to confirm severity tiers and target response-time SLAs for each level before this is treated as a hard commitment to clients.</em>` }
          ]
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------ */
  /* Render: sidebar nav                                                 */
  /* ------------------------------------------------------------------ */

  const navEl = document.getElementById('sidebarNav');
  const groups = [];
  SECTIONS.forEach((s) => {
    let g = groups.find((g) => g.name === s.group);
    if (!g) { g = { name: s.group, items: [] }; groups.push(g); }
    g.items.push(s);
  });

  navEl.innerHTML = groups.map((g) => `
    <div class="nav-group">
      <div class="nav-group__label">${g.name}</div>
      ${g.items.map((s) => `
        <a class="nav-link" href="#${s.id}" data-target="${s.id}">
          <span class="nav-link__icon">${ICONS[s.icon] || ''}</span>
          <span>${s.title}</span>
        </a>
      `).join('')}
    </div>
  `).join('');

  /* ------------------------------------------------------------------ */
  /* Render: main sections                                               */
  /* ------------------------------------------------------------------ */

  const buildCallout = (c) => {
    const meta = CALLOUT_META[c.type] || CALLOUT_META.info;
    return `
      <div class="callout callout--${c.type}">
        <span class="callout__icon">${meta.icon}</span>
        <div class="callout__body">
          <strong>${c.title || meta.label}</strong>
          <p>${c.text}</p>
        </div>
      </div>`;
  };

  const buildAccordion = (items, sectionId, label) => {
    if (!items || !items.length) return '';
    return `
      <div class="doc-block">
        <div class="doc-block__label">${label || 'Details'}</div>
        <div class="accordion" data-accordion>
          ${items.map((item, i) => `
            <div class="accordion-item">
              <button class="accordion-trigger" aria-expanded="false" id="${sectionId}-acc-${i}">
                <span>${item.q}</span>
                <span class="accordion-trigger__chevron">${ICONS.chevron}</span>
              </button>
              <div class="accordion-panel">
                <div class="accordion-panel__inner">
                  <div class="accordion-panel__content">${item.a}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;
  };

  const buildTable = (t, label) => {
    if (!t) return '';
    return `
      <div class="doc-block">
        <div class="doc-block__label">${label || 'Reference table'}</div>
        <div class="table-wrap">
          <table class="doc-table">
            <thead><tr>${t.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${t.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  };

  /* ------------------------------------------------------------------ */
  /* New reusable block builders (cards, steps, checklist, stats, badges)*/
  /* ------------------------------------------------------------------ */

  const buildSubheading = (text) => `<h3 class="doc-subheading">${text}</h3>`;

  const buildCards = (items) => {
    if (!items || !items.length) return '';
    return `
      <div class="doc-block">
        <div class="cards-grid">
          ${items.map((c) => `
            <${c.href ? 'a' : 'div'} class="doc-card"${c.href ? ` href="${c.href}"` : ''}>
              ${c.icon ? `<span class="doc-card__icon">${ICONS[c.icon] || ''}</span>` : ''}
              <div class="doc-card__title">${c.title}</div>
              <p class="doc-card__text">${c.text}</p>
              ${c.href ? `<span class="doc-card__arrow">${ICONS.arrow}</span>` : ''}
            </${c.href ? 'a' : 'div'}>
          `).join('')}
        </div>
      </div>`;
  };

  const buildSteps = (items, label) => {
    if (!items || !items.length) return '';
    return `
      <div class="doc-block">
        ${label ? `<div class="doc-block__label">${label}</div>` : ''}
        <ol class="steps">
          ${items.map((s, i) => `
            <li class="step">
              <span class="step__num">${i + 1}</span>
              <div class="step__body">
                <div class="step__title">${s.title}</div>
                ${s.text ? `<p class="step__text">${s.text}</p>` : ''}
              </div>
            </li>
          `).join('')}
        </ol>
      </div>`;
  };

  const buildChecklist = (items, label) => {
    if (!items || !items.length) return '';
    return `
      <div class="doc-block">
        ${label ? `<div class="doc-block__label">${label}</div>` : ''}
        <ul class="checklist">
          ${items.map((t) => `<li class="checklist__item"><span class="checklist__box">${ICONS.success}</span>${t}</li>`).join('')}
        </ul>
      </div>`;
  };

  const buildStats = (items) => {
    if (!items || !items.length) return '';
    return `
      <div class="doc-block">
        <div class="stats-grid">
          ${items.map((s) => `
            <div class="stat">
              <div class="stat__value">${s.value}</div>
              <div class="stat__label">${s.label}</div>
            </div>
          `).join('')}
        </div>
      </div>`;
  };

  const buildBadges = (items) => {
    if (!items || !items.length) return '';
    return `
      <div class="doc-block">
        <div class="badges">
          ${items.map((b) => `<span class="badge badge--${b.tone || 'neutral'}">${b.label}</span>`).join('')}
        </div>
      </div>`;
  };

  const buildDiagram = (html, label, caption) => {
    if (!html) return '';
    return `
      <div class="doc-block">
        ${label ? `<div class="doc-block__label">${label}</div>` : ''}
        <div class="diagram-wrap">${html}</div>
        ${caption ? `<p class="diagram-caption">${caption}</p>` : ''}
      </div>`;
  };

  const buildBlock = (block, sectionId, idx) => {
    switch (block.type) {
      case 'callout':
        return `<div class="doc-block">${block.label ? `<div class="doc-block__label">${block.label}</div>` : ''}${block.items.map(buildCallout).join('')}</div>`;
      case 'accordion':
        return buildAccordion(block.items, `${sectionId}-${idx}`, block.label);
      case 'table':
        return buildTable(block.data, block.label);
      case 'cards':
        return buildCards(block.items);
      case 'steps':
        return buildSteps(block.items, block.label);
      case 'checklist':
        return buildChecklist(block.items, block.label);
      case 'stats':
        return buildStats(block.items);
      case 'badges':
        return buildBadges(block.items);
      case 'diagram':
        return buildDiagram(block.html, block.label, block.caption);
      case 'heading':
        return buildSubheading(block.text);
      default:
        return '';
    }
  };

  const container = document.getElementById('sectionsContainer');
  container.innerHTML = SECTIONS.map((s, i) => `
    <section class="doc-section" id="${s.id}" style="--i:${i}" data-title="${s.title}">
      <div class="doc-section__eyebrow">${s.eyebrow}</div>
      <h2>${s.title}</h2>
      <p class="doc-section__intro">${s.intro}</p>
      ${s.draft ? '<span class="doc-section__placeholder-tag">Placeholder content — replace before publishing</span>' : ''}

      ${(s.blocks || []).map((b, bi) => buildBlock(b, s.id, bi)).join('')}
    </section>
  `).join('');

  /* ------------------------------------------------------------------ */
  /* Accordion behavior                                                  */
  /* ------------------------------------------------------------------ */

  container.addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const item = trigger.closest('.accordion-item');
    const isOpen = item.classList.contains('is-open');
    item.classList.toggle('is-open', !isOpen);
    trigger.setAttribute('aria-expanded', String(!isOpen));
  });

  /* ------------------------------------------------------------------ */
  /* Sidebar toggle (mobile)                                             */
  /* ------------------------------------------------------------------ */

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const toggleBtn = document.getElementById('sidebarToggle');

  const setSidebarOpen = (open) => {
    sidebar.classList.toggle('is-open', open);
    overlay.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => setSidebarOpen(!sidebar.classList.contains('is-open')));
  overlay.addEventListener('click', () => setSidebarOpen(false));

  // Close mobile sidebar after navigating
  navEl.addEventListener('click', (e) => {
    if (e.target.closest('.nav-link') && window.innerWidth <= 980) {
      setSidebarOpen(false);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Scroll spy — highlight active nav link + update breadcrumb          */
  /* ------------------------------------------------------------------ */

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  const sectionEls = Array.from(document.querySelectorAll('.doc-section'));

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.target === id);
    });
    const match = SECTIONS.find((s) => s.id === id);
    if (match) breadcrumbCurrent.textContent = match.title;
  };

  const observer = new IntersectionObserver((entries) => {
    // Choose the entry closest to the top of the viewport that's intersecting
    const visible = entries.filter((e) => e.isIntersecting);
    if (visible.length) {
      visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      setActive(visible[0].target.id);
    }
  }, {
    rootMargin: '-30% 0px -60% 0px',
    threshold: [0, 1]
  });

  sectionEls.forEach((el) => observer.observe(el));
  setActive(SECTIONS[0].id); // initial state

  /* ------------------------------------------------------------------ */
  /* Back to top                                                         */
  /* ------------------------------------------------------------------ */

  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 480);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------ */
  /* Search bar — UI only (focus shortcut, no query logic yet)           */
  /* ------------------------------------------------------------------ */

  const searchInput = document.getElementById('searchInput');

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
    if (e.key === '/' && !typing) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.blur();
    }
  });

  /* ------------------------------------------------------------------ */
  /* Smooth scroll offset correction for in-page anchor links            */
  /* (native CSS scroll-behavior handles the animation; this just        */
  /* ensures the URL hash updates without a jump on click)                */
  /* ------------------------------------------------------------------ */

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  });

})();
