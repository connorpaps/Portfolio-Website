import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './reference.css';

const projects = [
  {
    slug: 'orbit-console',
    title: 'Orbit Console',
    category: 'Product system',
    year: '2025',
    summary: 'A calmer command center for teams coordinating complex launches across time zones.',
    role: 'Lead product designer',
    period: '6 months',
    art: 'orbit',
    indexImage: 'https://framerusercontent.com/images/2HTHDN8eW7g5iqyEs8KazcSCwUE.gif?scale-down-to=2048&width=2174&height=1636',
    number: '01',
    context: 'A growing launch team had information everywhere and confidence nowhere. Orbit Console was a proposal for bringing decisions, dependencies, and momentum into one clear working surface.',
    challenge: 'How might a team see the shape of a launch before the launch sees them?',
    problems: [
      ['Fragmented context', 'Important decisions lived across docs, chat threads, and half-maintained trackers.'],
      ['Invisible dependencies', 'Small changes could ripple across teams without a shared picture of what was at risk.'],
      ['Reactive rituals', 'Meetings were used to discover status instead of making the next decision.'],
    ],
    principles: [
      ['Make the next decision visible', 'The system should always answer what needs attention and why now.'],
      ['Show relationships, not just records', 'A launch is a living network of people, choices, and constraints.'],
      ['Let the interface breathe', 'Calm surfaces make room for complex work without flattening it.'],
    ],
    outcome: 'The final concept turned a wall of status into a shared instrument for making tradeoffs.',
  },
  {
    slug: 'signal-notes',
    title: 'Signal Notes',
    category: 'Research tool',
    year: '2024',
    summary: 'A research workspace that helps product teams move from scattered observations to durable insight.',
    role: 'Product designer',
    period: '4 months',
    art: 'signal',
    indexImage: 'https://framerusercontent.com/images/Su6fgjoTX8e7dPJQupHKfRU8Do.gif',
    number: '02',
    context: 'Signal Notes explored what a research tool could feel like when the priority is not collecting more notes, but helping teams notice the pattern underneath them.',
    challenge: 'How might synthesis become a shared practice rather than a final presentation?',
    problems: [
      ['The archive problem', 'Research was easy to save and hard to return to with a useful question.'],
      ['Thin collaboration', 'People reacted to findings after the fact instead of shaping them together.'],
      ['Premature certainty', 'Early signals were often turned into polished conclusions too soon.'],
    ],
    principles: [
      ['Keep the signal alive', 'Uncertainty is valuable when it remains legible to the team.'],
      ['Make contribution lightweight', 'A useful thought should take seconds to add, not a meeting to format.'],
      ['Connect evidence to action', 'Every insight should point toward a decision, a question, or a next probe.'],
    ],
    outcome: 'Signal Notes became a flexible model for turning qualitative evidence into a conversation that could keep changing.',
  },
  {
    slug: 'field-guide',
    title: 'Field Guide',
    category: 'Mobile experience',
    year: '2023',
    summary: 'A pocket-sized wayfinding companion for people exploring unfamiliar places with more intention.',
    role: 'Product designer',
    period: '3 months',
    art: 'field',
    indexImage: 'https://framerusercontent.com/images/Cv42sg19X7HdaHXGbC19Vdq6Wv8.png',
    number: '03',
    context: 'Field Guide imagined a travel companion that offered just enough structure to make a day feel open, without turning discovery into a checklist.',
    challenge: 'How might a map help someone be present in a place instead of optimizing their way through it?',
    problems: [
      ['Too much optimization', 'Existing tools made unfamiliar places feel like a sequence of transactions.'],
      ['Context without care', 'Recommendations rarely explained why a place mattered to the people around it.'],
      ['Navigation as noise', 'Directions competed with the moments they were meant to support.'],
    ],
    principles: [
      ['Invite, do not instruct', 'The product should open a door rather than prescribe the whole day.'],
      ['Put place first', 'Every suggestion needs a sense of context, texture, and local voice.'],
      ['Design for looking up', 'The best interface is the one that knows when to get out of the way.'],
    ],
    outcome: 'The resulting direction treated navigation as a gentle layer over the real world: useful, specific, and comfortable with leaving space.',
  },
  {
    slug: 'atlas-workspace',
    title: 'Atlas Workspace',
    category: 'Collaboration system',
    year: '2022',
    summary: 'A flexible workspace for teams turning ambiguous briefs into shared direction.',
    role: 'Product designer',
    period: '5 months',
    art: 'echo',
    number: '04',
    context: 'Atlas Workspace gave distributed teams a shared place to frame a problem, collect perspectives, and make the next decision visible.',
    challenge: 'How might collaboration feel more like building a point of view than filling in a template?',
    problems: [['Too many starting points', 'Teams entered projects from different contexts and spent too long aligning.'], ['Silent decisions', 'The reasoning behind a direction was easy to lose once the work accelerated.']],
    principles: [['Frame the question', 'A clear prompt gives a group something meaningful to respond to.'], ['Keep the thread visible', 'Decisions should carry their context forward.'], ['Make room for movement', 'A good system can change shape as the brief becomes clearer.']],
    outcome: 'Atlas became a proposal for making early product thinking more legible, collaborative, and easy to revisit.',
  },
  {
    slug: 'common-ground',
    title: 'Common Ground',
    category: 'Service experience',
    year: '2021',
    summary: 'A welcoming service layer that helps people find the right support without learning a new system.',
    role: 'Experience designer',
    period: '8 months',
    art: 'loom',
    number: '05',
    context: 'Common Ground explored how a complex public-facing service could feel more human at the exact moment someone needs help.',
    challenge: 'How might a service make the next step feel possible before it asks for more information?',
    problems: [['Language as friction', 'People had to understand internal categories before finding relevant help.'], ['Disconnected moments', 'Each handoff made the experience feel like starting over.']],
    principles: [['Start with intent', 'People should begin with what they need, not what the organization calls it.'], ['Respect the pause', 'Reassurance and clarity are part of the service.'], ['Connect the edges', 'Every transition should feel like continuity, not a referral.']],
    outcome: 'The concept connected discovery, guidance, and follow-through into one calmer service journey.',
  },
  {
    slug: 'north-star',
    title: 'North Star',
    category: 'Visual identity',
    year: '2020',
    summary: 'A small identity system for a studio building tools that help people make better decisions together.',
    role: 'Design lead',
    period: '10 weeks',
    art: 'arc',
    number: '06',
    context: 'North Star created a visual language that could hold ambitious product ideas without becoming louder than the work itself.',
    challenge: 'How might an identity feel confident while leaving room for the people using it?',
    problems: [['Inconsistent signals', 'Every touchpoint spoke in a slightly different voice.'], ['Brand before behavior', 'The identity was often present before the value was clear.']],
    principles: [['Make the mark useful', 'Identity should help people orient themselves.'], ['Use contrast with care', 'Energy works best when the system knows where to quiet down.'], ['Leave a little air', 'A flexible identity lets the product stay in focus.']],
    outcome: 'North Star became a compact visual system designed to support clarity, confidence, and a sense of possibility.',
  },
];

const referenceProjects = [
  {
    slug: 'search-labs',
    title: 'Google Search Labs',
    cardTitle: 'Search Labs',
    summary: 'A home for cutting-edge experimental features on Google Search.',
    role: 'UX Lead',
    period: '7 months',
    date: 'February 2024',
    accent: 'lavender',
    cardTilt: '1deg',
    cardTint: '#ffb3a6',
    image: 'https://framerusercontent.com/images/2HTHDN8eW7g5iqyEs8KazcSCwUE.gif?scale-down-to=2048&width=2174&height=1636',
    images: [
      'https://framerusercontent.com/images/E7nJcrRSX9L0POt1vi2qBb6YBnw.png',
      'https://framerusercontent.com/images/efgcko3BlzZ8vr97Y41EHjKdbI.png',
      'https://framerusercontent.com/images/3X2thsKsdZ5LmoFrWb0mlB2h9vo.gif?width=766&height=1636',
      'https://framerusercontent.com/images/S2fS5BXdggGpFKqJFLXhN7TUDU.gif',
      'https://framerusercontent.com/images/E7nJcrRSX9L0POt1vi2qBb6YBnw.png',
      'https://framerusercontent.com/images/gWhHVnCHk3rM2GHUUS21GD51eI.gif?width=2268&height=1602',
      'https://framerusercontent.com/images/E7nJcrRSX9L0POt1vi2qBb6YBnw.png',
      'https://framerusercontent.com/images/E7nJcrRSX9L0POt1vi2qBb6YBnw.png',
      'https://framerusercontent.com/images/E7nJcrRSX9L0POt1vi2qBb6YBnw.png',
      'https://framerusercontent.com/images/E7nJcrRSX9L0POt1vi2qBb6YBnw.png',
    ],
    contextTitle: 'New ways to interact with Search.',
    context: 'Search Labs initially launched after Google I/O 2023 as a place to try experimental Search features like AI Overviews, but as these tools got more popular, it was a clear opportunity to up-level the whole experience.',
    challenge: 'Transform Search Labs from a basic testing ground into a dynamic and engaging platform that invites users to explore the future of search.',
    problems: ['Overwhelming Choice', 'Unclear Value Proposition', 'Managing Expectations', 'Balancing Innovation with Familiarity'],
    principles: [['Clarity in Communication', 'Clearly communicate the purpose and functionality of each experiment.'], ['Responsible Innovation', 'Address potential biases, protect user privacy, and ensure transparency.'], ['Feedback Driven Integration', 'Let users report issues, share suggestions, and contribute to iteration.']],
    timelineTitle: 'The Experiment Hub',
    timelineBody: 'Initially designed as a simple entry point for a limited set of experiments, the Search Labs interface struggled to accommodate the growing number and diversity of features.',
    closing: 'As of May 2024, Search Labs user base has grown from 30 million monthly users to 40 MMU.',
  },
  {
    slug: 'stadia',
    title: 'Stadia Store Redesign',
    summary: 'A refreshed Storefront experience, enabling users to find & buy games they will love faster.',
    role: 'UX Lead',
    period: '7 months',
    date: 'February 2022',
    accent: 'pink',
    cardTilt: '1deg',
    cardTint: '#ffb3a6',
    image: 'https://framerusercontent.com/images/dhRa9aBe7TSkgo2MLX5nqGFTsvg.gif',
    images: [
      'https://framerusercontent.com/images/kg5p01UZsriDGkVQQUmmWLsz2s.png',
      'https://framerusercontent.com/images/9itkcPdAF0KGzzUuxrYuaYxkU8.png',
      'https://framerusercontent.com/images/i1DtB3ZSxNPnmxF7jHHC19JZgQ.png',
      'https://framerusercontent.com/images/tFfPjC4joXDG1Xujmbj1OFAsDs.png',
      'https://framerusercontent.com/images/kJIsUdxGvwdlx1J5I2TX2oSR47o.png',
      'https://framerusercontent.com/images/vjulRmuQ1dR8kYrPqWy2TxJPng.png',
      'https://framerusercontent.com/images/lk3mHvG3bOlnPNjENMXDXjEA58.png',
      'https://framerusercontent.com/images/eUBU4Patk903zLTfzGiNTNbXc8.png',
      'https://framerusercontent.com/images/IxDAXUp6kdS6nH65u1hccRQlirQ.png',
      'https://framerusercontent.com/images/1q0qi9kVcYk07tWIlK7bmprggk.png',
      'https://framerusercontent.com/images/7buWptjzxgJxEfqJZuBrB4zk6A.png',
      'https://framerusercontent.com/images/xHhpVz8VzVup1CCm78UpgwugCb4.png',
    ],
    contextTitle: 'An opportunity to level-up.',
    context: "As the Stadia SKU catalog grew, the store needed to evolve to accommodate the increasing number of games, bundles, & DLCs available, and provide a seamless user experience for discovering and purchasing them.",
    challenge: "Transform the overwhelming store experience into an intuitive and engaging storefront that guides users towards their next gaming adventure.",
    problems: ['Poor scalability', 'Unintuitive purchase flow', 'Hard to discover', 'Mixed pricing signals', 'Unfriendly to mobile'],
    principles: [['D-pad first', 'Prioritize navigation and interactions that feel natural and intuitive for controller users.'], ['Scaleable & Flexible', 'Ensure the storefront can adapt to new content, features, and user needs.'], ['Simplicity & Clarity', 'Minimize complexity and cognitive load with clear, digestible information.'], ['Consistency & Familiarity', 'Use established platform conventions to create a predictable experience.']],
    timelineTitle: 'Storefront',
    timelineBody: "Initially designed with a curated selection of games in mind, Stadia's storefront struggled to keep pace with the platform's rapidly expanding library.",
    closing: 'A 12% increase in SKU sales across the store one month after launch.',
  },
  {
    slug: 'ai-mode',
    title: 'Ask About',
    summary: 'Contextual ways to follow-up on content within an AI Mode response.',
    role: 'UX Lead',
    period: '3 months',
    date: 'April 2025',
    accent: 'blue',
    cardTilt: '-1deg',
    cardTint: '#f7f8ff',
    image: 'https://framerusercontent.com/images/Cv42sg19X7HdaHXGbC19Vdq6Wv8.png',
    images: [
      'https://framerusercontent.com/images/qPDtxztmOK4mubcj2JQnp7gh9H4.png',
      'https://framerusercontent.com/images/4gP8kimnvcLPykdELRhQYHDYtDA.png',
      'https://framerusercontent.com/images/6sC1Mk7VHIyZ61L7AH5ixgHGGuU.png',
      'https://framerusercontent.com/images/Qi25L24nCSUKZO7icIjvElmu2U.png',
      'https://framerusercontent.com/images/ysvkJROzZzTBRkgyCJXsrfMck.png',
    ],
    videos: ['https://framerusercontent.com/assets/JDb9YhLNZgeahuarV3m2e0kXZFs.mp4', 'https://framerusercontent.com/assets/ppSBzYQfDKN5SJlUSdCJHLgrao.mp4', 'https://framerusercontent.com/assets/KHPiw0qaAYfIUm3W733BB1VHKQ.mp4', 'https://framerusercontent.com/assets/XEzQvvYbiR9B52wN9Mb9r4BIx8.mp4', 'https://framerusercontent.com/assets/nupk9M8prWjA8Z42BRbmhxFyc.mp4'],
    contextTitle: 'TL;DR',
    context: 'In early user observation of AIM, we noticed a pattern of frustration. AI Mode would provide a great response listing different entities for a search like “What hotels near the Presidio in SF have free breakfast?” The user would read it, nod, and then… stop.',
    challenge: 'Lower the interaction cost to near-zero so people can move from reading an answer to conversational exploration.',
    problems: ['Users had to switch gears to the input field', 'Entity context had to be typed manually', 'The interaction model needed to scale without clutter'],
    principles: [['Hover for Intent', 'A subtle floating action appears when a user shows interest in a structured entity.'], ['Click to select', 'The action becomes a checkbox for multi-selection.'], ['The Bridge to Input', 'The selected entity becomes an interactive chip inside the main input plate.']],
    timelineTitle: 'Failed attempts & trade-offs',
    timelineBody: 'The team failed fast through several concepts. Drag & drop had poor discoverability; a viewport button disconnected the action from the content it affected.',
    closing: 'Ask About has contributed to an increase of 7% in follow-ups across AIM (millions of users).',
  },
  {
    slug: 'atlas-workspace',
    title: 'Atlas Workspace',
    cardTitle: 'Atlas Workspace',
    summary: 'A flexible workspace for teams turning ambiguous briefs into shared direction.',
    role: 'Product designer',
    period: '5 months',
    date: 'October 2023',
    accent: 'mint',
    cardTilt: '-1deg',
    cardTint: '#eff6f1',
    synthetic: true,
    art: 'echo',
    contextTitle: 'A shared place to find direction.',
    context: 'Atlas Workspace is a temporary visual study for how distributed teams might frame questions, collect perspectives, and make the next decision visible.',
    challenge: 'Make early product thinking easier to shape together.',
    problems: ['Too many starting points', 'Silent decisions', 'Context lost between meetings'],
    principles: [['Frame the question', 'A clear prompt gives a group something meaningful to respond to.'], ['Keep the thread visible', 'Decisions carry their context forward.'], ['Make room for movement', 'A useful system changes shape as the brief becomes clearer.']],
    timelineTitle: 'The shared brief',
    timelineBody: 'Temporary CSS-generated media stands in for future verified workshop artifacts and product screens.',
    closing: 'Replace this synthetic study with verified project context and evidence.',
    images: [],
  },
  {
    slug: 'common-ground',
    title: 'Common Ground',
    cardTitle: 'Common Ground',
    summary: 'A welcoming service layer that helps people find the right support without learning a new system.',
    role: 'Experience designer',
    period: '8 months',
    date: 'June 2022',
    accent: 'peach',
    cardTilt: '1deg',
    cardTint: '#f8f0ec',
    synthetic: true,
    art: 'loom',
    contextTitle: 'A calmer service journey.',
    context: 'Common Ground is a temporary visual study for a public-facing service that begins with what people need instead of internal categories.',
    challenge: 'Make the next step feel possible before asking for more information.',
    problems: ['Language as friction', 'Disconnected moments', 'Too much institutional vocabulary'],
    principles: [['Start with intent', 'People begin with what they need.'], ['Respect the pause', 'Reassurance and clarity are part of the service.'], ['Connect the edges', 'Every handoff should feel like continuity.']],
    timelineTitle: 'The service layer',
    timelineBody: 'Temporary CSS-generated media stands in for future verified service maps, research artifacts, and interface studies.',
    closing: 'Replace this synthetic study with verified project context and evidence.',
    images: [],
  },
  {
    slug: 'north-star',
    title: 'North Star',
    cardTitle: 'North Star',
    summary: 'A small identity system for a studio building tools that help people make better decisions together.',
    role: 'Design lead',
    period: '10 weeks',
    date: 'March 2021',
    accent: 'sky',
    cardTilt: '-1deg',
    cardTint: '#eef4f3',
    synthetic: true,
    art: 'arc',
    contextTitle: 'A compact visual language.',
    context: 'North Star is a temporary visual study for an identity system that supports clarity, confidence, and a little room to breathe.',
    challenge: 'Make the mark useful without making it louder than the work.',
    problems: ['Inconsistent signals', 'Brand before behavior', 'Too little room for the product'],
    principles: [['Make the mark useful', 'Identity should help people orient themselves.'], ['Use contrast with care', 'Energy works best when the system knows where to quiet down.'], ['Leave a little air', 'A flexible identity lets the product stay in focus.']],
    timelineTitle: 'The visual system',
    timelineBody: 'Temporary CSS-generated media stands in for future verified identity explorations and brand applications.',
    closing: 'Replace this synthetic study with verified project context and evidence.',
    images: [],
  },
];

function Arrow() {
  return <span className="arrow" aria-hidden="true"><span /></span>;
}

function Header({ detail = false }) {
  return (
    <header className={`reference-header ${detail ? 'detail-header' : 'index-header'}`}>
      <div className="header-inner">
        {detail ? <a className="case-header-home reference-button" href="/">Home</a> : <a className="reference-brand" href="/" aria-label="Alex Morgan home">Alex Morgan</a>}
        {!detail && <nav className="reference-nav" aria-label="Social links">
          <a href="https://twitter.com/shualucas">Twitter</a>
          <a href="https://www.linkedin.com/in/joshglucas/">LinkedIn</a>
          <a href="https://www.behance.net/shuakosh">Behance</a>
        </nav>}
      </div>
    </header>
  );
}

function ProjectMedia({ project, large = false }) {
  return (
    <div className={`project-media ${large ? 'project-media-large' : ''}`}>
      {project.indexImage && !large ? <img className="reference-card-image" src={project.indexImage} alt={`${project.title} project preview`} loading="lazy" decoding="async" referrerPolicy="no-referrer" /> : <div className={`media-art art-${project.art}`} aria-hidden="true">
        <span className="art-orb art-orb-one" />
        <span className="art-orb art-orb-two" />
        <span className="art-line art-line-one" />
        <span className="art-line art-line-two" />
        <span className="art-window"><i /><i /><i /></span>
        <span className="art-label">DEMO / {project.number} / {project.category}</span>
      </div>}
      <div className="media-caption"><span>{project.title}</span><span className="media-action">View <Arrow /></span></div>
    </div>
  );
}

function WorkCard({ project }) {
  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--tilt', `${((x - 0.5) * 2.1).toFixed(3)}deg`);
    event.currentTarget.style.setProperty('--media-x', `${((x - 0.5) * 1.4).toFixed(2)}px`);
    event.currentTarget.style.setProperty('--media-y', `${((y - 0.5) * 1.1).toFixed(2)}px`);
    event.currentTarget.style.setProperty('--window-x', `${((x - 0.5) * 0.8).toFixed(2)}px`);
  };
  const resetPointer = (event) => {
    event.currentTarget.style.setProperty('--tilt', '0deg');
    event.currentTarget.style.setProperty('--media-x', '0px');
    event.currentTarget.style.setProperty('--media-y', '0px');
    event.currentTarget.style.setProperty('--window-x', '0px');
  };
  return <a className="work-card" href={`/case-study/${project.slug}`} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>

    <ProjectMedia project={project} />
  </a>;
}

function Marquee() {
  const items = Array.from({ length: 6 }, (_, index) => <span key={index}>CASE STUDIES <b>|</b> DESIGN PROCESS</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-window">
        <div className="marquee-track">
          <div className="marquee-group">{items}</div>
          <div className="marquee-group">{items.map((item, index) => React.cloneElement(item, { key: `clone-${index}` }))}</div>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  const entries = [
    ['2023—Now', 'Independent product designer', 'Product systems, interaction design, and thoughtful digital experiences.', 'New York'],
    ['2019—2023', 'BFA Interaction Design', 'Design research, visual systems, and prototyping across screen and space.', 'Education'],
    ['2017—2019', 'BA Visual Communication', 'Typography, identity, and the foundations of designing for people.', 'Education'],
  ];
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="experience-heading"><span>Background</span><h2 id="experience-title">Experience &amp; education</h2></div>
      <div className="experience-list">
        {entries.map(([year, title, description, place]) => <article className="experience-row" key={`${year}-${title}`}><span className="experience-year">{year}</span><div><h3>{title}</h3><p>{description}</p></div><span className="experience-place">{place}</span></article>)}
      </div>
      <p className="content-note">Replace this sample timeline with your verified experience and education.</p>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer"><span>Alex Morgan / Product Designer</span><a className="footer-contact" href="mailto:hello@example.com">hello@example.com <small>pending</small></a><span>© 2026</span><a href="#top">Back to top <Arrow /></a></footer>;
}

function RemoteImage({ src, alt, className, loading = 'lazy', fallbackLabel = 'Reference media' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`${className} media-fallback`} role="img" aria-label={`${alt} unavailable`}>{fallbackLabel}</div>;
  return <img className={className} src={src} alt={alt} loading={loading} decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}

function ReferenceCard({ project }) {
  return <a className={`reference-card ${project.synthetic ? 'reference-card-synthetic' : ''}`} href={`/${project.slug}`} style={{ '--card-tilt': project.cardTilt || '1deg', '--card-tint': project.cardTint || '#ffb3a6' }}>
    <div className="reference-card-media">{project.synthetic ? <SyntheticMedia project={project} /> : <RemoteImage src={project.image} alt={`${project.title} project preview`} className="reference-card-image" fallbackLabel={project.cardTitle || project.title} />}</div>
    <div className="reference-card-caption"><div className="reference-card-copy"><span>{project.cardTitle || project.title}</span><small>{project.role} · {project.date || project.period}</small><span className="reference-card-summary">{project.summary}</span></div><Arrow /></div>
  </a>;
}

function SyntheticMedia({ project, large = false }) {
  return <div className={`synthetic-media synthetic-${project.art || project.accent} ${large ? 'synthetic-media-large' : ''}`} aria-label={`${project.title} temporary generated media`} role="img">
    <span className="synthetic-orb synthetic-orb-one" />
    <span className="synthetic-orb synthetic-orb-two" />
    <span className="synthetic-ring synthetic-ring-one" />
    <span className="synthetic-ring synthetic-ring-two" />
    <span className="synthetic-window"><i /><i /><i /></span>
    <span className="synthetic-caption">TEMP / {project.title}</span>
  </div>;
}

function ReferenceHome() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  return (
    <div className={`reference-page reference-index ${ready ? 'is-ready' : ''}`} id="top">
      <Header />
      <main>
        <section className="reference-manifesto">
          <h1>Alex is a product designer with a passion for creating beautiful yet intuitive experiences at scale.</h1>
          <div><span>New York</span><span>Independent</span></div>
        </section>
        <Marquee />
        <div className="reference-work-heading"><span>Reference study</span><p>Observed layout, interaction, and media treatment from the supplied reference.</p></div>
        <section className="reference-work-grid" aria-label="Selected case studies">
          {referenceProjects.filter((project) => !project.synthetic).slice(0, 3).map((project) => <ReferenceCard project={project} key={project.slug} />)}
          {referenceProjects.filter((project) => project.synthetic).slice(0, 3).map((project) => <ReferenceCard project={project} key={project.slug} />)}
        </section>
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

function ReferenceStory({ label, title, children }) {
  return <div className="reference-story-content"><span className="reference-story-label">{label}</span><div><h2>{title}</h2>{children}</div></div>;
}

function ReferenceMedia({ project, index, video = false }) {
  const src = video ? project.videos?.[index] : project.images?.[index];
  if (!src) return null;
  if (video) return <video className="reference-study-video" src={src} controls muted loop playsInline preload="metadata" referrerPolicy="no-referrer" aria-label={`${project.title} interaction recording`} />;
  return <RemoteImage src={src} alt={`${project.title} process artifact ${index + 1}`} className="reference-study-image" loading={index < 2 ? 'eager' : 'lazy'} fallbackLabel={`${project.title} process artifact ${index + 1}`} />;
}

function ReferenceCaseStudy({ project }) {
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setEnhanced(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  return (
    <div className={`reference-page reference-case-page reference-motion-page accent-${project.accent} ${enhanced ? 'reference-motion-ready' : ''}`}>
      <Header detail />
      <main>
        <section className="reference-case-intro">
          <span className="reference-study-kicker">Reference study / replace before launch</span>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className="reference-case-meta"><span>Observed reference</span><span>{project.period}</span><span>{project.date}</span><span>Reference role: {project.role}</span></div>
        </section>
        <div className="reference-case-hero">{project.synthetic ? <SyntheticMedia project={project} large /> : <RemoteImage src={project.image} alt={`${project.title} hero preview`} className="reference-study-image" loading="eager" fallbackLabel={`${project.title} hero preview`} />}</div>
        <ReferenceReveal className="reference-story"><ReferenceStory label="CONTEXT" title={project.contextTitle}><p>{project.context}</p></ReferenceStory></ReferenceReveal>
        <ReferenceReveal className="reference-story"><ReferenceStory label="PROBLEMS" title="More moving parts, more challenges."><p>The evolving nature of the work presented a unique set of UX hurdles:</p><ul>{project.problems.map((problem) => <li key={problem}>{problem}</li>)}</ul></ReferenceStory></ReferenceReveal>
        <ReferenceReveal className="reference-challenge"><span>CHALLENGE</span><h2>{project.challenge}</h2></ReferenceReveal>
        <ReferenceReveal className="reference-principles"><span>Design principles</span><div className="reference-principle-grid">{project.principles.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></ReferenceReveal>
        <ReferenceReveal className="reference-timeline"><span>PROJECT TIMELINE</span><h2>GROWING PAINS</h2><h3>{project.timelineTitle}</h3><p>{project.timelineBody}</p><div className="reference-gallery">{project.synthetic ? [0, 1, 2].map((index) => <SyntheticMedia project={project} key={index} />) : project.images?.slice(0, 3).map((_, index) => <ReferenceMedia project={project} index={index} key={index} />)}</div></ReferenceReveal>
        <ReferenceReveal className="reference-gallery-section">{project.synthetic ? [3, 4, 5].map((index) => <SyntheticMedia project={project} large key={index} />) : <>{project.images?.slice(3).map((_, index) => <ReferenceMedia project={project} index={index + 3} key={index} />)}{project.videos?.slice(0, 3).map((_, index) => <ReferenceMedia project={project} index={index} video key={`video-${index}`} />)}</>}</ReferenceReveal>
        <ReferenceReveal className="reference-closing"><span>LOOKING AHEAD</span><h2>{project.closing}</h2><p className="reference-disclaimer">{project.synthetic ? 'Temporary generated media and sample copy. Replace with verified evidence.' : 'Observed reference copy and public media are included for visual study only. Replace with verified evidence.'}</p><a className="reference-button" href="/">See all work <Arrow /></a></ReferenceReveal>
      </main>
    </div>
  );
}

function ReferenceReveal({ as: Element = 'section', className = '', initial = false, children }) {
  const [ref, revealed] = useScrollReveal(initial);
  return <Element ref={ref} className={`reference-reveal ${revealed ? 'is-revealed' : ''} ${className}`}>{children}</Element>;
}

function Home() {
  return <ReferenceHome />;
}

function LegacyHome() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const handleHeroPointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    event.currentTarget.style.setProperty('--hero-x', `${(x * 18).toFixed(2)}px`);
    event.currentTarget.style.setProperty('--hero-y', `${(y * 14).toFixed(2)}px`);
  };
  const resetHeroPointer = (event) => {
    event.currentTarget.style.setProperty('--hero-x', '0px');
    event.currentTarget.style.setProperty('--hero-y', '0px');
  };
  return (
    <div className={`reference-page home-page ${ready ? 'is-ready' : ''}`} id="top">
      <Header />
      <main>
        <section className="manifesto" onPointerMove={handleHeroPointerMove} onPointerLeave={resetHeroPointer}>
          <div className="manifesto-light manifesto-light-one" aria-hidden="true" />
          <div className="manifesto-light manifesto-light-two" aria-hidden="true" />
          <div className="manifesto-rings" aria-hidden="true"><i /><i /><i /></div>
          <p className="manifesto-copy">Alex is a product designer with a passion for creating thoughtful, intuitive experiences.</p>
          <div className="manifesto-foot"><span>New York</span><span>Independent</span></div>
        </section>
        <Marquee />
        <section className="work-grid" id="work" aria-label="Selected case studies">
          {projects.map((project) => <WorkCard project={project} key={project.slug} />)}
        </section>
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

function useScrollReveal(initial = false) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(initial);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.01, rootMargin: '0px 0px -9% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, revealed];
}

function RevealSection({ as: Element = 'section', className = '', initial = false, children }) {
  const [ref, revealed] = useScrollReveal(initial);
  return <Element ref={ref} className={`reveal-section ${revealed ? 'is-revealed' : ''} ${className}`}>{children}</Element>;
}

function CaseMeta({ project }) {
  return <div className="case-meta"><span className="case-meta-item">{project.category}</span><span className="case-meta-item">{project.period}</span><span className="case-meta-item">{project.year}</span><span className="case-meta-item">Role: {project.role}</span></div>;
}

function CaseStudy({ project }) {
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setEnhanced(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  return (
    <div className={`reference-page case-page ${enhanced ? 'reveal-enhanced' : ''}`}>
      <Header detail />
      <main>
        <RevealSection initial className="case-intro">
          <h1>{project.title}</h1>
          <p className="case-lede">{project.summary}</p>
          <CaseMeta project={project} />
        </RevealSection>
        <RevealSection as="div" className="case-hero-media"><ProjectMedia project={project} large /><span className="media-disclaimer">Synthetic demo visual. Replace with verified project imagery.</span></RevealSection>
        <CaseSection label="Context" title="A clearer way to see what is happening." body={project.context} />
        <CaseSection label="Problems" title="More moving parts, more room to lose the thread." body="The evolving nature of the work presented a set of connected UX hurdles." problems={project.problems} />
        <RevealSection className="case-challenge"><span>Challenge</span><h2>{project.challenge}</h2></RevealSection>
        <RevealSection className="case-principles"><span>Design principles</span><h2>The system should support the <em>thinking,</em> not compete with it.</h2><div className="principle-grid">{project.principles.map(([title, text], index) => <article className="stagger-item" key={title} style={{ '--stagger': `${index * 140}ms` }}><b>0{index + 1}</b><h3>{title}</h3><p>{text}</p></article>)}</div></RevealSection>
        <RevealSection className="case-timeline"><span>Project timeline</span><div className="timeline-head"><h2>Growing pains<br /><em>and a way forward.</em></h2><p>{project.context}</p></div><div className="timeline-art"><ProjectMedia project={project} large /></div><div className="timeline-copy"><h3>The working model</h3><p>To address a growing system, the work focused on creating a clearer hierarchy, a more discoverable surface, and a language that could flex with the product.</p></div></RevealSection>
        <RevealSection className="case-feature"><div className="feature-copy"><span>Looking ahead</span><h2>Useful, specific, and comfortable with leaving space.</h2><p>{project.outcome} Demo content is synthetic and should be replaced with verified evidence.</p></div><ProjectMedia project={project} large /></RevealSection>
        <RevealSection className="case-notes"><span>Final notes</span><h2>A good system keeps the important thing in view.</h2><p>This case study is a replaceable portfolio template. The structure is ready for real project context, process artifacts, outcomes, and measured proof.</p><a className="reference-button" href="/">See all work <Arrow /></a></RevealSection>
      </main>
    </div>
  );
}

function CaseSection({ label, title, body, problems }) {
  return <RevealSection className="case-standard"><span>{label}</span><div><h2>{title}</h2><p>{body}</p>{problems && <div className="problem-list">{problems.map(([problem, explanation], index) => <article className="stagger-item" key={problem} style={{ '--stagger': `${index * 110}ms` }}><h3>{problem}</h3><p>{explanation}</p></article>)}</div>}</div></RevealSection>;
}

function ContactPage() {
  return <div className="reference-page contact-page" id="top"><Header detail /><main>
    <section className="contact-hero"><span>Contact</span><h1>Let’s make something useful.</h1><p>For thoughtful product work, collaborations, or a good conversation about design.</p><div className="contact-meta"><span>New York</span><span>Independent</span></div></section>
    <section className="contact-panel"><span>Start a conversation</span><div className="contact-panel-copy"><h2>Say hello<br /><em>when you’re ready.</em></h2><p>This is a placeholder contact page. Replace the email and profile links with your verified details before launch.</p></div><div className="contact-links"><a href="mailto:hello@example.com"><small>Email</small><span>hello@example.com</span><b>pending</b></a><a href="https://www.linkedin.com/in/your-name/"><small>LinkedIn</small><span>linkedin.com/in/your-name</span><b>pending</b></a></div></section>
  </main><Footer /></div>;
}

function NotFound() {
  return <div className="reference-page"><Header detail /><main className="not-found"><span>404</span><h1>This project is not here.</h1><a href="/">Return home <Arrow /></a></main></div>;
}

function App() {
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const isCaseStudyPath = pathParts[0] === 'case-study';
  const isContactPath = pathParts[0] === 'contact';
  const referenceProject = referenceProjects.find((item) => item.slug === pathParts[0]);
  const slug = isCaseStudyPath ? pathParts[1] : null;
  const project = projects.find((item) => item.slug === slug);
  useEffect(() => {
    document.title = referenceProject ? `${referenceProject.title} | Alex Morgan` : project ? `${project.title} | Alex Morgan` : isContactPath ? 'Contact | Alex Morgan' : isCaseStudyPath ? 'Not found | Alex Morgan' : 'Alex Morgan | Product Designer';
  }, [referenceProject, project, isCaseStudyPath, isContactPath]);
  if (referenceProject) return <ReferenceCaseStudy project={referenceProject} />;
  if (isContactPath) return <ContactPage />;
  if (isCaseStudyPath && !project) return <NotFound />;
  return project ? <CaseStudy project={project} /> : <Home />;
}

createRoot(document.getElementById('root')).render(<App />);
