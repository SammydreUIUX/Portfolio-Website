'use client';

import React from 'react';
import Link from 'next/link';

const SW_BG = '#FAFAF8';
const SW_CARD = '#FFFFFF';
const SW_INK = '#111111';
const SW_GRAY = '#6E6E6B';
const SW_LINE = '#E4E3DE';
const FF_ORANGE = '#FF6B00';

const IMG = '/images/fourth-frame';

/* ------------------------------------------------------------------ */
/*  Icon primitives                                                     */
/* ------------------------------------------------------------------ */
function Icon({ path, className = 'w-5 h-5' }: { path: string; className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
    </svg>
  );
}
const ICONS = {
  arrowLeft: 'M10 19l-7-7m0 0l7-7m-7 7h18',
  arrowRight: 'M14 5l7 7m0 0l-7 7m7-7H3',
  eye: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  image: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  chart: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  film: 'M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z',
  sparkle: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  shield: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
};

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="sw-label mb-3 text-center" style={{ color: SW_GRAY }}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Framed 16:9 thumbnail with an optional caption                     */
/* ------------------------------------------------------------------ */
function Thumb({ src, alt, label, sub }: { src: string; alt: string; label?: string; sub?: string }) {
  return (
    <figure className="border p-3" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
      <div className="overflow-hidden border" style={{ borderColor: SW_LINE }}>
        <img src={src} alt={alt} className="w-full h-auto" loading="lazy" />
      </div>
      {(label || sub) && (
        <figcaption className="mt-3 px-1">
          {label && <p className="font-medium text-sm mb-1" style={{ color: SW_INK }}>{label}</p>}
          {sub && <p className="text-sm leading-relaxed" style={{ color: SW_GRAY }}>{sub}</p>}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  Horizontal flow diagram                                            */
/* ------------------------------------------------------------------ */
function Flow({ steps }: { steps: { title: string; sub?: string }[] }) {
  return (
    <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-start lg:gap-0">
      {steps.map((step, i) => (
        <React.Fragment key={step.title}>
          <div className="flex-1 border p-4 text-center" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
            <p className="sw-label mb-1.5" style={{ color: SW_GRAY }}>{String(i + 1).padStart(2, '0')}</p>
            <p className="font-medium mb-1" style={{ color: SW_INK }}>{step.title}</p>
            {step.sub && <p className="text-sm" style={{ color: SW_GRAY }}>{step.sub}</p>}
          </div>
          {i < steps.length - 1 && (
            <div className="flex items-center justify-center px-1 py-1 lg:py-0 lg:self-center">
              <Icon path={ICONS.arrowRight} className="h-4 w-4 rotate-90 lg:rotate-0" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Before / after pair                                                */
/* ------------------------------------------------------------------ */
function BeforeAfter({ title, before, after, note }: {
  title: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  note: string;
}) {
  return (
    <div>
      <p className="font-medium text-center mb-6">{title}</p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-start">
        {[{ tag: 'Before', ...before }, { tag: 'After', ...after }].map((shot) => (
          <div key={shot.tag} className="border p-4" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
            <p className="sw-label mb-3 text-center" style={{ color: SW_GRAY }}>{shot.tag}</p>
            <div className="overflow-hidden border" style={{ borderColor: SW_LINE }}>
              <img src={shot.src} alt={shot.alt} className="w-full h-auto" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-sm max-w-2xl mx-auto" style={{ color: SW_GRAY }}>{note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Card grid (hairline dividers)                                      */
/* ------------------------------------------------------------------ */
function CardGrid({ items, cols = 'sm:grid-cols-2 lg:grid-cols-3' }: {
  items: { title: string; body: string; icon?: string }[];
  cols?: string;
}) {
  return (
    <div className={`grid grid-cols-1 gap-px ${cols}`} style={{ backgroundColor: SW_LINE }}>
      {items.map((c) => (
        <div key={c.title} className="flex flex-col gap-3 p-6" style={{ backgroundColor: SW_CARD }}>
          {c.icon && (
            <div className="flex h-9 w-9 items-center justify-center border" style={{ borderColor: SW_LINE }}>
              <Icon path={c.icon} className="h-4.5 w-4.5" />
            </div>
          )}
          <h4 className="font-medium">{c.title}</h4>
          <p className="text-sm leading-relaxed" style={{ color: SW_GRAY }}>{c.body}</p>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, muted = false }: { items: string[]; muted?: boolean }) {
  const color = muted ? SW_GRAY : SW_INK;
  return (
    <ul className="space-y-2.5 text-sm">
      {items.map((s) => (
        <li key={s} className="flex items-start gap-3" style={{ color }}>
          <span className="mt-2 h-1 w-1 flex-shrink-0" style={{ backgroundColor: color }} />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/*  Annotated thumbnail: numbered markers over the image               */
/* ------------------------------------------------------------------ */
const ANNOTATIONS = [
  { n: 1, x: 4, y: 11, title: 'Headline in the top band', body: 'A short, all-caps question read first, on clean white so nothing competes with it.' },
  { n: 2, x: 94, y: 5, title: 'One highlighted word', body: 'Only the word that carries the hook sits on a colour bar. Here, “MODEL?” in red on yellow.' },
  { n: 3, x: 5, y: 34, title: 'Foreground faces', body: 'Two cast members cut out at large scale, left and right, so expression reads at phone size.' },
  { n: 4, x: 50, y: 80, title: 'The premise, at a glance', body: 'The full line-up sits small in the middle: six people, one of them a model. The image states the game.' },
  { n: 5, x: 72, y: 20, title: 'White space for contrast', body: 'A bright, uncluttered studio background keeps the people and type separated in a busy feed.' },
  { n: 6, x: 76, y: 93, title: 'Brand mark, same corner', body: 'The fourthframe logo sits low in a corner on every thumbnail: present, but never the subject.' },
];

function AnnotatedThumb() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 items-start">
      <div className="lg:col-span-3">
        <div className="relative overflow-hidden border" style={{ borderColor: SW_LINE }}>
          <img
            src={`${IMG}/mvnm-3.jpg`}
            alt="Who’s the Model? thumbnail: headline across the top with MODEL? on a yellow bar, two cast members large in the foreground, the six-person line-up in the middle and the fourthframe logo bottom right"
            className="w-full h-auto"
            loading="lazy"
          />
          {ANNOTATIONS.map((a) => (
            <span
              key={a.n}
              aria-hidden="true"
              className="absolute flex h-6 w-6 sm:h-7 sm:w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold"
              style={{ left: `${a.x}%`, top: `${a.y}%`, backgroundColor: FF_ORANGE, borderColor: '#FFFFFF', color: '#FFFFFF' }}
            >
              {a.n}
            </span>
          ))}
        </div>
        <p className="sw-label mt-4 text-center" style={{ color: SW_GRAY }}>Who&apos;s the Model? · Annotated</p>
      </div>
      <ol className="lg:col-span-2 space-y-5">
        {ANNOTATIONS.map((a) => (
          <li key={a.n} className="flex gap-4">
            <span
              className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold"
              style={{ backgroundColor: FF_ORANGE, color: '#FFFFFF' }}
            >
              {a.n}
            </span>
            <div>
              <p className="font-medium mb-1">{a.title}</p>
              <p className="text-sm leading-relaxed" style={{ color: SW_GRAY }}>{a.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ==================================================================== */
/*  MAIN PAGE                                                            */
/* ==================================================================== */
export default function FourthFrameMediaCaseStudy() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: SW_BG, color: SW_INK }}>

      {/* ============================= HERO ============================= */}
      <section className="py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-10">
            <Link href="/#featured-work" className="inline-flex items-center transition-colors hover:opacity-60" style={{ color: SW_GRAY }}>
              <Icon path={ICONS.arrowLeft} className="w-5 h-5 mr-2" />
              Back to Projects
            </Link>
          </div>

          <div className="mx-auto mb-10 inline-flex items-center justify-center border px-8 py-5" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
            <img
              src={`${IMG}/logo.png`}
              alt="fourthframe logo: four black triangles forming a frame, then fourth in black and frame in orange"
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </div>

          <p className="sw-label mb-6" style={{ color: SW_GRAY }}>Fourth Frame Media &middot; Formerly Guava TV</p>
          <h1 className="sw-display text-4xl md:text-6xl mb-8">
            Designing Visual Experiences That Drive Audience Engagement
          </h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-14" style={{ color: SW_GRAY }}>
            Creating a cohesive, scalable and performance-driven visual experience for a digital entertainment brand,
            through visual identity, audience insights, creative experimentation and data-informed design decisions.
          </p>

          <div className="grid grid-cols-2 gap-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-10 text-sm">
            <div className="flex flex-col items-center">
              <span className="sw-label mb-1" style={{ color: SW_GRAY }}>Role</span>
              <span className="font-medium">Visual Experience Designer</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="sw-label mb-1" style={{ color: SW_GRAY }}>Industry</span>
              <span className="font-medium">Media &amp; Entertainment</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="sw-label mb-1" style={{ color: SW_GRAY }}>Timeline</span>
              <span className="font-medium">2026 to Present</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="sw-label mb-1" style={{ color: SW_GRAY }}>Platforms</span>
              <span className="font-medium">YouTube · Social · Digital Channels</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero thumbnail */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="overflow-hidden border" style={{ borderColor: SW_LINE }}>
            <img
              src={`${IMG}/mvnm-hero.jpg`}
              alt="Model vs Non Model thumbnail: a red-haired cast member glowing pink on the left with a camera sticker, a cast member glowing blue on the right with a phone sticker, and the line-up between them"
              className="w-full h-auto"
            />
          </div>
          <p className="sw-label mt-4 text-center" style={{ color: SW_GRAY }}>Model vs Non Model · YouTube Thumbnail</p>
        </div>
      </section>

      {/* ============================= BACKGROUND & ROLE ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-3xl mx-auto">
          <SectionEyebrow>Project Background</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-8">A Rebrand, and a Chance to Rethink the Experience</h2>
          <p className="text-lg leading-relaxed text-center mb-6" style={{ color: SW_INK }}>
            Fourth Frame Media is a creative media company focused on digital entertainment, visual storytelling and
            content production. It previously operated as Guava TV, and the move to a new name opened up its visual
            identity, audience experience and digital presence for a rethink.
          </p>
          <p className="leading-relaxed text-center" style={{ color: SW_GRAY }}>
            As Visual Experience Designer, I translate the company&apos;s creative ambitions into one cohesive visual
            experience across its touchpoints. That goes beyond making assets look good: I consider how audiences
            discover content, read visual information, decide what to watch and engage with the brand, and I connect
            those choices to content performance and business goals.
          </p>
        </div>
      </section>

      {/* ============================= THE CHALLENGE ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>The Challenge</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Standing Out in an Attention Economy</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-16" style={{ color: SW_GRAY }}>
            Audiences are shown competing content all the time, and the visual is often what decides what they pick.
            Fourth Frame Media needed a recognisable presence of its own, and a clean break from Guava TV&apos;s
            lemon-green look.
          </p>
          <div className="mb-16">
            <CardGrid
              items={[
                { icon: ICONS.shield, title: 'An Independent Identity', body: 'Establish a visual identity that stands on its own, not as a recoloured Guava TV.' },
                { icon: ICONS.layers, title: 'Consistency Across Platforms', body: 'Keep YouTube, social and promotional channels feeling like one brand.' },
                { icon: ICONS.image, title: 'Thumbnails That Get Picked', body: 'Design thumbnails that encourage discovery in crowded recommendation feeds.' },
                { icon: ICONS.eye, title: 'Visuals and Behaviour', body: 'Understand how specific visual decisions change what audiences do.' },
                { icon: ICONS.film, title: 'Cinematic, but Clear', body: 'Balance storytelling atmosphere with communication that reads in a second.' },
                { icon: ICONS.chart, title: 'Measure, Then Decide', body: 'Use performance insights, not taste alone, to shape the next design.' },
              ]}
            />
          </div>

          <div className="max-w-3xl mx-auto text-center border p-8 md:p-10" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
            <p className="sw-label mb-4" style={{ color: SW_GRAY }}>The Design Question</p>
            <p className="sw-serif italic text-2xl md:text-3xl leading-snug">
              How might we create a distinctive, scalable and data-informed visual experience that strengthens brand
              recognition, captures attention and encourages meaningful engagement?
            </p>
          </div>
        </div>
      </section>

      {/* ============================= RESPONSIBILITIES ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-5xl mx-auto">
          <SectionEyebrow>My Role</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Where Design, Content and Audience Meet</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            I look at the whole visual experience, from the moment someone discovers a piece of content to how they
            interact with the brand afterwards.
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border p-6" style={{ borderColor: SW_LINE }}>
              <p className="mb-4 font-bold">STRATEGY &amp; DIRECTION</p>
              <BulletList
                items={[
                  'Contributing to visual strategy and the brand transformation',
                  'Developing creative concepts and visual directions',
                  'Defining consistent visual design principles',
                  'Connecting design decisions to audience and business goals',
                  'Collaborating with creative and production stakeholders',
                ]}
              />
            </div>
            <div className="border p-6" style={{ borderColor: SW_LINE }}>
              <p className="mb-4 font-bold">DESIGN &amp; ANALYSIS</p>
              <BulletList
                items={[
                  'Designing thumbnails with audience engagement in mind',
                  'Designing entertainment and promotional assets',
                  'Analysing click-through rate and content performance',
                  'Finding opportunities for visual optimisation',
                  'Supporting storytelling across static and motion formats',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================= AUDIENCE JOURNEY ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>Understanding the Audience Experience</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">The Experience Starts Before the Video</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            A thumbnail, title, poster or social post is often the first interaction someone has with the content. I
            treat these as decision-making interfaces, not decoration.
          </p>
          <Flow
            steps={[
              { title: 'Discovery', sub: 'Content appears in recommendations, search, social or a campaign' },
              { title: 'Attention', sub: 'Composition, colour, faces, contrast and type compete for a glance' },
              { title: 'Consideration', sub: 'The viewer reads the visual and judges if it’s for them' },
              { title: 'Engagement', sub: 'They click, watch or interact' },
              { title: 'Retention', sub: 'The video confirms or breaks the promise the visual made' },
            ]}
          />
        </div>
      </section>

      {/* ============================= DATA-INFORMED ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-5xl mx-auto">
          <SectionEyebrow>Data-Informed Visual Design</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Moving Beyond &ldquo;I Like This One&rdquo;</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            A striking design doesn&apos;t guarantee engagement. To see how visuals perform in the real feed, I analyse
            content performance, starting with thumbnail click-through rate.
          </p>

          <div className="border-2 p-6 md:p-8 mb-14 text-center" style={{ borderColor: SW_INK }}>
            <p className="sw-label mb-4" style={{ color: SW_GRAY }}>Impressions Click-Through Rate</p>
            <p className="text-lg md:text-2xl font-medium leading-snug mb-4">
              CTR = Views from counted impressions ÷ Counted impressions × 100
            </p>
            <p className="text-sm max-w-xl mx-auto" style={{ color: SW_GRAY }}>
              The share of eligible thumbnail impressions that turn into a view. It shows how well a video&apos;s
              visual and title together persuade someone to watch. I use it as one indicator among several, not a
              verdict on its own.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border p-6" style={{ borderColor: SW_LINE }}>
              <p className="mb-4 font-bold">WHAT I ANALYSE</p>
              <BulletList
                items={[
                  'Thumbnail impressions',
                  'Impressions click-through rate',
                  'Views and traffic sources',
                  'Audience retention and average view duration',
                  'Performance across content types',
                  'Changes in performance after a visual update',
                ]}
              />
            </div>
            <div className="border p-6" style={{ borderColor: SW_LINE }}>
              <p className="mb-4 font-bold" style={{ color: SW_GRAY }}>WHAT ELSE MOVES THE NUMBER</p>
              <BulletList
                muted
                items={[
                  'The video’s title',
                  'Subject matter',
                  'Audience size',
                  'Distribution and where it was surfaced',
                  'Publication timing',
                ]}
              />
              <p className="mt-5 text-sm" style={{ color: SW_GRAY }}>
                Accounting for these keeps me from crediting, or blaming, the thumbnail for every change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= THUMBNAILS AS INTERFACES ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>Thumbnails as Decision-Making Interfaces</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Every Element Has a Job</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-16" style={{ color: SW_GRAY }}>
            A thumbnail has a small space and a split second to say why the video is worth watching. I design it the
            way I&apos;d design an interface: clear hierarchy, readable on a phone, and nothing that doesn&apos;t earn its
            place.
          </p>

          <div className="mb-20">
            <AnnotatedThumb />
          </div>

          <CardGrid
            cols="sm:grid-cols-2 lg:grid-cols-4"
            items={[
              { title: 'Visual Hierarchy', body: 'One clear focal point, so the eye knows where to land.' },
              { title: 'Emotional Communication', body: 'Expressions, gestures and positioning signal the tone of the episode.' },
              { title: 'Contrast & Colour', body: 'Separation between people, background and type, so it survives a crowded feed.' },
              { title: 'Typography & Readability', body: 'Headlines legible at mobile thumbnail size, not just on a desktop monitor.' },
              { title: 'Composition', body: 'Fewer elements, arranged to tell one story.' },
              { title: 'Curiosity, Honestly', body: 'Enough intrigue to make people click, without misrepresenting the video.' },
              { title: 'Brand Recognition', body: 'Each episode gets its own personality, inside a recognisable family.' },
              { title: 'One Premise', body: 'The central graphic (line-up, equaliser, buzzer) explains the game before the title does.' },
            ]}
          />
        </div>
      </section>

      {/* ============================= PROCESS ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>My Performance-Driven Design Process</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Design, Measure, Refine, Repeat</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            Thumbnail optimisation isn&apos;t a one-off creative task. It&apos;s a loop between visual design and
            measurable audience behaviour.
          </p>
          <div className="mb-14">
            <Flow
              steps={[
                { title: 'Analyse', sub: 'Review how audiences responded; compare higher and lower performers' },
                { title: 'Identify', sub: 'Spot unclear focal points, clutter, weak contrast or poor readability' },
                { title: 'Hypothesise', sub: 'e.g. a simpler composition with one focal point will read faster' },
                { title: 'Design & Explore', sub: 'Alternative compositions, type, imagery, contrast and story' },
                { title: 'Measure', sub: 'CTR and supporting metrics, compared under similar conditions' },
                { title: 'Refine', sub: 'Carry what worked into the next episode' },
              ]}
            />
          </div>
          <p className="text-center text-sm max-w-2xl mx-auto" style={{ color: SW_GRAY }}>
            Where controlled testing is available, alternatives are compared under comparable conditions, so the
            difference can be traced to the design and not to timing or distribution.
          </p>
        </div>
      </section>

      {/* ============================= EXPLORATION ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>The Process in Practice</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Six Directions for One Episode</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-16" style={{ color: SW_GRAY }}>
            For <em>Model vs Non Model</em>, I explored one variable at a time against a shared base: same studio, same
            line-up, same brand mark. That makes each direction a testable hypothesis rather than a mood.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-24">
            <Thumb
              src={`${IMG}/mvnm-1.jpg`}
              alt="Model vs Non Model: two cast members in the foreground, line-up in the middle"
              label="01 · The Baseline"
              sub="The format’s name as the headline, “NON MODEL” in red. Two cast members frame the line-up."
            />
            <Thumb
              src={`${IMG}/mvnm-2.jpg`}
              alt="Who’s NOT a Model? with NOT highlighted in magenta"
              label="02 · Reframe as a Question"
              sub="“Who’s NOT a model?” invites the viewer to play along. The negation gets the colour."
            />
            <Thumb
              src={`${IMG}/mvnm-3.jpg`}
              alt="Who’s the Model? with MODEL? highlighted on a yellow bar"
              label="03 · Flip the Question"
              sub="The same game asked the other way. A warmer yellow bar and different foreground cast."
            />
            <Thumb
              src={`${IMG}/mvnm-4.jpg`}
              alt="Model vs Non Model with NON MODEL reversed out of a red bar"
              label="04 · Heavier Highlight"
              sub="“NON MODEL” reversed out of a solid red bar for more weight at small sizes."
            />
            <Thumb
              src={`${IMG}/mvnm-5.jpg`}
              alt="Model vs Non Model with an ICON magazine cover and a dark runway stage"
              label="05 · Add Props"
              sub="A magazine cover and a runway stage make the stakes literal: who belongs on the cover?"
            />
            <Thumb
              src={`${IMG}/mvnm-6.jpg`}
              alt="Model vs Non Model with a spotlit catwalk leading to one cast member"
              label="06 · One Spotlight"
              sub="A catwalk and spotlights lead the eye to a single person. The strongest focal point of the set."
            />
          </div>

          <h3 className="sw-display text-2xl md:text-3xl text-center mb-4">A Different Game, the Same Grammar</h3>
          <p className="text-center max-w-2xl mx-auto mb-12" style={{ color: SW_GRAY }}>
            For <em>Guess the Song</em> the central graphic changes to fit the premise (an equaliser, a play button,
            headphones with a question mark, a buzzer and a countdown) while the structure stays the same.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-24">
            <Thumb src={`${IMG}/gts-equalizer.jpg`} alt="Guess the Song: two cast members either side of a rainbow equaliser with music notes" label="Equaliser" sub="Colour and rhythm say “music” before a word is read." />
            <Thumb src={`${IMG}/gts-play.jpg`} alt="Guess the Song: two cast members either side of a sound wave and a red play button" label="Play Button" sub="A familiar control as the focal point: press play, name the song." />
            <Thumb src={`${IMG}/gts-headphones.jpg`} alt="What Song Is This?: headphones around a large question mark between two cast members" label="Headphones & Question" sub="The headline becomes a question and the graphic repeats it." />
            <Thumb src={`${IMG}/gts-buzzer.jpg`} alt="What Song Is This?: a red buzzer and a 0:05 countdown between two cast members covering their faces" label="Buzzer & Countdown" sub="Pressure, not music: a 0:05 timer and hands over faces." />
            <Thumb src={`${IMG}/gts-everyone.jpg`} alt="Guess the Song: the whole cast together over coloured bars" label="The Whole Cast" sub="Testing a group shot against the two-person format." />
            <Thumb src={`${IMG}/gts-hands-on-head.jpg`} alt="Guess the Song: a cast member with hands on head beside a play button" label="Swap the Reaction" sub="Same layout, a more stressed expression on the right." />
          </div>

          <div className="max-w-5xl mx-auto space-y-20">
            <BeforeAfter
              title="Men vs Women: From Six Faces to One Face-Off"
              before={{ src: `${IMG}/mvw-before.jpg`, alt: 'Men vs Women, first version: all six cast members scowling at the camera' }}
              after={{ src: `${IMG}/mvw-after.jpg`, alt: 'Men vs Women, final: a man in a purple cap mid-argument on the left, a woman with red braids looking back at him on the right, the six-person line-up between them and a crack splitting the floor' }}
              note="In the first version all six people pull the same angry face, so no one leads and the eye has nowhere to land. The final version moves to the series template: one man and one woman face off in the foreground, the full cast stands small in the middle, and a crack in the floor shows the divide. Two focal points, one story."
            />
            <BeforeAfter
              title="Guess the Song: Colour for Separation"
              before={{ src: `${IMG}/gts-equalizer.jpg`, alt: 'Guess the Song with the cast member on the right in a muted brown top' }}
              after={{ src: `${IMG}/gts-equalizer-purple.jpg`, alt: 'Guess the Song with the same cast member’s top recoloured purple' }}
              note="The muted brown top sank into the composition. Recolouring it purple separates her from the background, balances the dark shirt on the left, and picks up the equaliser’s palette."
            />
          </div>
        </div>
      </section>

      {/* ============================= ANALYSIS ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-5xl mx-auto">
          <SectionEyebrow>Performance Analysis &amp; Design Insights</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Asking Why, Not Just Which</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            When comparing thumbnails, I look for the link between their visual characteristics and the data, using
            the same questions every time.
          </p>

          <div className="border mb-16 overflow-hidden" style={{ borderColor: SW_LINE }}>
            {[
              ['Composition', 'Is the primary subject immediately recognisable?'],
              ['Typography', 'Can the message be understood on smaller screens?'],
              ['Colour', 'Does the thumbnail stand out against competing content?'],
              ['Emotional expression', 'Does the imagery communicate a compelling narrative?'],
              ['Visual complexity', 'Are unnecessary elements competing for attention?'],
              ['Content relevance', 'Does the thumbnail accurately represent the video?'],
              ['Brand consistency', 'Is it visually connected to Fourth Frame Media?'],
            ].map(([el, q], i) => (
              <div
                key={el}
                className={`grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-6 px-5 py-4 ${i > 0 ? 'border-t' : ''}`}
                style={{ borderColor: SW_LINE }}
              >
                <p className="font-medium">{el}</p>
                <p className="sm:col-span-2 text-sm sm:text-base" style={{ color: SW_GRAY }}>{q}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center">
            <div>
              <p className="sw-label mb-3" style={{ color: SW_GRAY }}>Looking Beyond CTR</p>
              <h3 className="sw-display text-2xl md:text-3xl mb-4">A Click Is a Promise</h3>
              <p className="mb-4" style={{ color: SW_INK }}>
                A high click-through rate alone doesn&apos;t mean the visual worked. If people click and then leave
                quickly, the thumbnail set an expectation the video didn&apos;t meet.
              </p>
              <p style={{ color: SW_GRAY }}>
                So I read CTR alongside retention, watch time and engagement. The aim isn&apos;t the most clicks;
                it&apos;s attracting the right audience with an accurate expectation.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px" style={{ backgroundColor: SW_LINE }}>
              {[
                { k: 'High CTR · High retention', v: 'The promise was kept' },
                { k: 'High CTR · Low retention', v: 'The promise was oversold' },
                { k: 'Low CTR · High retention', v: 'Great video, weak entry point' },
                { k: 'Low CTR · Low retention', v: 'Rethink the concept' },
              ].map((q) => (
                <div key={q.k} className="p-5" style={{ backgroundColor: SW_BG }}>
                  <p className="sw-label mb-2" style={{ color: SW_GRAY }}>{q.k}</p>
                  <p className="font-medium text-sm">{q.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================= BRAND TRANSFORMATION ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>Brand Transformation</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">From Guava TV to Fourth Frame Media</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-16" style={{ color: SW_GRAY }}>
            Rather than swapping one logo for another, I considered how the identity could support a whole
            entertainment ecosystem. It needed to feel expressive, contemporary, cinematic and adaptable.
          </p>

          <div className="mb-20">
            <CardGrid
              cols="sm:grid-cols-2 lg:grid-cols-5"
              items={[
                { title: 'Bold', body: 'A strong presence that can compete for attention.' },
                { title: 'Cinematic', body: 'Reflects the company’s roots in entertainment and storytelling.' },
                { title: 'Contemporary', body: 'A visual language that feels current to digital audiences.' },
                { title: 'Adaptable', body: 'Works across genres, campaigns and formats.' },
                { title: 'Recognisable', body: 'Cohesive across every touchpoint.' },
              ]}
            />
          </div>

          {/* Brand mark */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-center mb-20">
            <div>
              <p className="sw-label mb-3" style={{ color: SW_GRAY }}>Brand Mark</p>
              <h3 className="sw-display text-2xl md:text-3xl mb-4">Four Frames, One Name</h3>
              <p className="mb-4" style={{ color: SW_INK }}>
                Four triangles turn around a centre to form a frame, the &ldquo;fourth frame&rdquo;. The wordmark
                splits the name: &ldquo;fourth&rdquo; in black, &ldquo;frame&rdquo; in orange, with a play-button
                cut into the &ldquo;a&rdquo;.
              </p>
              <p style={{ color: SW_GRAY }}>
                A white version exists for dark backgrounds, and the triangle mark works alone as an icon where the
                full wordmark is too small to read.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-px" style={{ backgroundColor: SW_LINE }}>
              <div className="flex items-center justify-center p-10" style={{ backgroundColor: SW_CARD }}>
                <img src={`${IMG}/logo.png`} alt="fourthframe full logo on white" className="h-10 sm:h-12 w-auto" loading="lazy" />
              </div>
              <div className="flex items-center justify-center p-10" style={{ backgroundColor: '#0F0F0F' }}>
                <img src={`${IMG}/logo-white.png`} alt="fourthframe white logo on near-black" className="h-10 sm:h-12 w-auto" loading="lazy" />
              </div>
              <div className="grid grid-cols-2 gap-px" style={{ backgroundColor: SW_LINE }}>
                <div className="flex items-center justify-center p-8" style={{ backgroundColor: SW_CARD }}>
                  <img src={`${IMG}/icon.png`} alt="fourthframe triangle icon" className="h-14 w-14" loading="lazy" />
                </div>
                <div className="flex items-center justify-center p-8" style={{ backgroundColor: FF_ORANGE }}>
                  <img src={`${IMG}/icon.png`} alt="fourthframe triangle icon on orange" className="h-14 w-14" loading="lazy" />
                </div>
              </div>
            </div>
          </div>

          {/* Colour */}
          <div className="mb-20">
            <p className="sw-label mb-3 text-center" style={{ color: SW_GRAY }}>Colour System</p>
            <h3 className="sw-display text-2xl md:text-3xl text-center mb-4">Leaving Lemon Green Behind</h3>
            <p className="text-center max-w-2xl mx-auto mb-10" style={{ color: SW_GRAY }}>
              One warm brand orange against black and white, which sits well next to cinematic imagery. Each episode
              then borrows a loud highlight colour for its headline, so formats can be told apart while the brand
              stays constant.
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="border p-6" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
                <p className="mb-4 font-bold text-center">BRAND</p>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'Frame Orange', hex: '#FF6B00', fg: '#FFFFFF' },
                    { name: 'Ink', hex: '#0F0F0F', fg: '#FFFFFF' },
                    { name: 'White', hex: '#FFFFFF', fg: SW_INK },
                  ].map((c) => (
                    <div key={c.name}>
                      <div className="h-20 border flex items-end p-2" style={{ backgroundColor: c.hex, borderColor: SW_LINE }}>
                        <span className="text-xs font-medium" style={{ color: c.fg }}>{c.hex}</span>
                      </div>
                      <p className="text-xs mt-2" style={{ color: SW_GRAY }}>{c.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border p-6" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
                <p className="mb-4 font-bold text-center">HEADLINE HIGHLIGHTS</p>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { name: 'Yellow', hex: '#FFD400' },
                    { name: 'Red', hex: '#E8202A' },
                    { name: 'Magenta', hex: '#E5157A' },
                    { name: 'Purple', hex: '#7B3FE4' },
                    { name: 'Blue', hex: '#2F8CF0' },
                  ].map((c) => (
                    <div key={c.name}>
                      <div className="h-20 border" style={{ backgroundColor: c.hex, borderColor: SW_LINE }} />
                      <p className="text-xs mt-2" style={{ color: SW_GRAY }}>{c.name}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs mt-4" style={{ color: SW_GRAY }}>Highlight colours are approximate, sampled from the thumbnails.</p>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="grid grid-cols-1 gap-px md:grid-cols-3" style={{ backgroundColor: SW_LINE }}>
            {[
              { label: 'Thumbnail Headlines', sample: 'WHO’S THE MODEL?', style: { fontWeight: 900, fontSize: '1.5rem', letterSpacing: '-0.01em' }, body: 'Heavy, all-caps sans with one word on a colour bar. Built to read at phone thumbnail size.' },
              { label: 'Shorts Captions', sample: 'She’s a natural.', style: { fontWeight: 900, fontSize: '1.5rem', fontFamily: 'Montserrat, sans-serif' }, body: 'Montserrat Black, white with a black stroke, the active word in orange.' },
              { label: 'Interface Labels', sample: 'Full episode ▶', style: { fontWeight: 700, fontSize: '1.25rem', fontFamily: 'Inter, sans-serif' }, body: 'Inter Bold for name tags, pills and the subscribe card: plain and functional.' },
            ].map((t) => (
              <div key={t.label} className="p-6" style={{ backgroundColor: SW_CARD }}>
                <p className="sw-label mb-4" style={{ color: SW_GRAY }}>{t.label}</p>
                <p className="mb-4" style={t.style}>{t.sample}</p>
                <p className="text-sm leading-relaxed" style={{ color: SW_GRAY }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= SCALABLE SYSTEM ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-6xl mx-auto">
          <SectionEyebrow>Designing a Scalable Visual System</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">Consistency Without Creative Restriction</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-16" style={{ color: SW_GRAY }}>
            A rigid system would make every episode look the same; no system would weaken recognition. I set
            reusable rules instead, so each format keeps its own personality inside one family.
          </p>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-start mb-24">
            <div>
              <p className="sw-label mb-3" style={{ color: SW_GRAY }}>The Thumbnail Template</p>
              <h3 className="sw-display text-2xl md:text-3xl mb-6">Fixed Structure, Flexible Story</h3>
              <div className="border" style={{ borderColor: SW_LINE }}>
                {[
                  ['Fixed', 'Bright white studio background'],
                  ['Fixed', 'Headline across the top, one word on a colour bar'],
                  ['Fixed', 'Two cast members cut out large, left and right'],
                  ['Fixed', 'fourthframe logo low in a corner'],
                  ['Varies', 'The central graphic that explains the game'],
                  ['Varies', 'Highlight colour and headline wording'],
                  ['Varies', 'Which cast members, and their expressions'],
                ].map(([k, v], i) => (
                  <div key={v} className={`flex items-center gap-4 px-5 py-3 ${i > 0 ? 'border-t' : ''}`} style={{ borderColor: SW_LINE }}>
                    <span
                      className="sw-label w-16 flex-shrink-0"
                      style={{ color: k === 'Fixed' ? SW_INK : FF_ORANGE }}
                    >
                      {k}
                    </span>
                    <span className="text-sm">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Thumb src={`${IMG}/mvnm-1.jpg`} alt="Model vs Non Model thumbnail" />
              <Thumb src={`${IMG}/gts-play-alt.jpg`} alt="Guess the Song thumbnail with a play button" />
              <Thumb src={`${IMG}/mvw-after.jpg`} alt="Men vs Women thumbnail with a crack splitting the floor between the two sides" />
              <Thumb src={`${IMG}/gts-buzzer-purple.jpg`} alt="What Song Is This? thumbnail with a buzzer" />
            </div>
          </div>

          {/* Shorts template */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 items-start">
            <div className="lg:col-span-3">
              <p className="sw-label mb-3" style={{ color: SW_GRAY }}>Motion &amp; Video</p>
              <h3 className="sw-display text-2xl md:text-3xl mb-4">A Template for Every Short</h3>
              <p className="mb-8" style={{ color: SW_GRAY }}>
                To turn long-form episodes into 60-second vertical Shorts (1080 × 1920) with the same structure and
                branding every time, I built a reusable Shorts template. It reframes each shot around the person
                speaking, adds word-by-word captions, and mixes audio to −14 LUFS, the level YouTube Shorts plays at.
              </p>
              <div className="border" style={{ borderColor: SW_LINE }}>
                {[
                  ['0 to ~5s', 'Hook', 'The most gripping moment, with a slow push-in'],
                  ['~0.5s', 'Rewind', 'A reversed, glitched tail with a “◀◀ REWIND” badge'],
                  ['~3s', 'Title', 'Typewriter title on orange highlight bars'],
                  ['…', 'Story', 'The build-up, cut tight, with name tags on first appearance'],
                  ['0:30', 'Subscribe', 'A branded subscribe card, mid-story'],
                  ['…', 'Escalation', 'Votes, reactions, the turn'],
                  ['last ~5s', 'Payoff → Loop', 'Ends just before the hook, so the replay runs straight into it'],
                ].map(([t, beat, what], i) => (
                  <div key={beat} className={`grid grid-cols-4 gap-3 px-4 py-3 text-sm ${i > 0 ? 'border-t' : ''}`} style={{ borderColor: SW_LINE }}>
                    <span style={{ color: SW_GRAY }}>{t}</span>
                    <span className="font-medium">{beat}</span>
                    <span className="col-span-2" style={{ color: SW_GRAY }}>{what}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm mt-5" style={{ color: SW_GRAY }}>
                The logo sits top-right throughout and switches to its white version over dark shots. A
                &ldquo;Full episode on fourthframe ▶&rdquo; pill closes every Short, pointing back to the long-form video.
              </p>
            </div>
            <div className="lg:col-span-2 flex flex-col items-center">
              <div className="w-full max-w-[260px] overflow-hidden rounded-[28px] border-[6px]" style={{ borderColor: SW_INK }}>
                <img
                  src={`${IMG}/short-frame.jpg`}
                  alt="A vertical Short from Episode 2: two cast members in the studio with the fourthframe logo top right"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="sw-label mt-4 text-center" style={{ color: SW_GRAY }}>Episode 2 Short · 9:16</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= COLLABORATION ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-5xl mx-auto">
          <SectionEyebrow>Collaboration &amp; Creative Alignment</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">From Preference to Rationale</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            I work with creative and production stakeholders so visual decisions serve both the episode&apos;s story
            and the company&apos;s goals. When we compare directions, I try to move the conversation from &ldquo;which do
            you like?&rdquo; to audience needs, communication goals and the data we have.
          </p>
          <CardGrid
            items={[
              { title: 'Start From the Goal', body: 'Understand each episode’s and campaign’s objective before designing.' },
              { title: 'Explain the Why', body: 'Share the reasoning behind each direction, not just the options.' },
              { title: 'Fold In Feedback', body: 'Incorporate stakeholder input without losing the system.' },
              { title: 'Expression vs Function', body: 'Balance creative ambition with what has to read in a second.' },
              { title: 'Bring the Numbers', body: 'Use performance insights to ground design discussions.' },
              { title: 'Hold the Line', body: 'Keep consistency across every creative output.' },
            ]}
          />
        </div>
      </section>

      {/* ============================= OUTCOMES ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
        <div className="max-w-5xl mx-auto">
          <SectionEyebrow>Outcomes &amp; Impact</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-6">A Performance-Informed Visual Experience</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto text-center mb-14" style={{ color: SW_GRAY }}>
            This is ongoing work. So far it has given the brand a distinct visual identity and a more intentional,
            repeatable way of presenting its content.
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 mb-10">
            <div className="border-2 p-6" style={{ borderColor: SW_INK }}>
              <p className="mb-4 text-center font-bold">IMPACT SO FAR</p>
              <BulletList
                items={[
                  'An independent visual direction, separate from Guava TV',
                  'Cohesive brand communication across formats',
                  'Thumbnail design connected to performance analysis',
                  'A repeatable thumbnail structure across episodes',
                  'A reusable Shorts template for consistent motion output',
                  'Creative decisions tied more closely to business goals',
                ]}
              />
            </div>
            <div className="border p-6" style={{ borderColor: SW_LINE }}>
              <p className="mb-4 text-center font-bold" style={{ color: SW_GRAY }}>HOW SUCCESS IS MEASURED</p>
              <BulletList
                muted
                items={[
                  'Impressions click-through rate',
                  'Content discovery and views',
                  'Audience retention and average view duration',
                  'Watch time',
                  'Audience engagement',
                  'Brand consistency across touchpoints',
                ]}
              />
            </div>
          </div>
          <p className="text-xs italic text-center" style={{ color: SW_GRAY }}>
            No CTR or view figures are claimed here yet. They&apos;ll be added once there&apos;s enough data to
            report them fairly.
          </p>
        </div>
      </section>

      {/* ============================= REFLECTION ============================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: SW_LINE }}>
        <div className="max-w-4xl mx-auto">
          <SectionEyebrow>Reflection &amp; Learnings</SectionEyebrow>
          <h2 className="sw-display text-3xl md:text-4xl text-center mb-10">Visual Design Is Creative and Analytical</h2>
          <p className="text-lg leading-relaxed mb-16 max-w-3xl mx-auto text-center" style={{ color: SW_INK }}>
            Fourth Frame Media has reinforced that effective visual experience design takes more than aesthetic
            judgement. It takes an understanding of how people perceive information, make decisions and engage.
          </p>

          <div className="mb-20">
            <CardGrid
              cols="sm:grid-cols-2"
              items={[
                { title: 'Data informs creativity, not replaces it', body: 'Metrics need reading alongside audience context, creative goals and content quality.' },
                { title: 'Every touchpoint is part of an experience', body: 'A thumbnail or poster isn’t an isolated asset; it shapes how people see the brand.' },
                { title: 'Systems enable scale', body: 'Consistent principles let the brand grow across platforms without losing itself.' },
                { title: 'Publishing isn’t the end', body: 'Each release is a chance to watch behaviour, evaluate and improve.' },
              ]}
            />
          </div>

          <div className="border p-6 md:p-8 mb-20" style={{ borderColor: SW_LINE, backgroundColor: SW_CARD }}>
            <p className="sw-label mb-5 text-center" style={{ color: SW_GRAY }}>Future Opportunities</p>
            <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              <BulletList
                items={[
                  'Expand thumbnail performance analysis',
                  'Run structured thumbnail experiments',
                  'Build reusable visual design templates',
                  'Write comprehensive brand guidelines',
                ]}
              />
              <div className="mt-2.5 sm:mt-0">
                <BulletList
                  items={[
                    'Explore a motion identity and animated brand elements',
                    'Design a dedicated content discovery experience',
                    'Create a visual performance reporting framework',
                    'Tie audience insights more closely to creative strategy',
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center mb-16">
            <Icon path={ICONS.sparkle} className="w-6 h-6 mx-auto mb-6" />
            <p className="sw-serif italic text-2xl md:text-3xl leading-snug mb-6">
              I don&apos;t just design for how an experience looks. I design for how it communicates, how people
              interact with it and how effectively it performs.
            </p>
            <p className="text-sm" style={{ color: SW_GRAY }}>
              By combining visual storytelling with performance analysis, the aim is work that does more than capture
              attention: it communicates value and sets honest expectations.
            </p>
          </div>

          <div className="text-center">
            <Link href="/#featured-work" className="sw-btn sw-btn-primary inline-flex">
              <Icon path={ICONS.arrowLeft} className="mr-2 h-5 w-5" />
              Back to Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
