import type { ReactNode } from 'react';
import { HeroStage, type HeroSlide } from '@/components/hero-stage';
import towersImg from '@/assets/onepark_homepage_05.jpg';
import gardenImg from '@/assets/onepark_amenities_02.jpg';
import livingImg from '@/assets/onepark_interiors_02.jpg';

// Hero 工廠 — H04 Split Screen. Header is fixed and transparent over the hero (h-20 / md:h-24),
// so the hero box = header + per-device target (Hero round 2 sizes):
// phone 80 + max(440, min(560, 100svh − 200)); tablet 96 + min(70svh, 640);
// laptop/desktop 96 + min(80svh, 750), capped at 100svh − 64 so the next section peeks, never under 556.
const HERO_H =
  'h-[max(520px,min(640px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+96px)] lg:h-[max(556px,min(calc(80svh+96px),846px,calc(100svh-64px)))]';

const INK = '#2a2622';
const GOLD = '#d4a67c';

type PanelProps = {
  side?: 'left' | 'right';
  eyebrow: string;
  title: ReactNode;
  body: string;
  main?: boolean;
  primary: [string, string];
  secondary?: [string, string];
  full?: boolean; // designed slide: panel fills the mobile view
};

function Panel({ side = 'left', eyebrow, title, body, main = false, primary, secondary, full = false }: PanelProps) {
  const H = main ? 'h1' : 'h2';
  const pos = side === 'left' ? 'lg:left-[-24px] lg:right-auto' : 'lg:right-[-24px] lg:left-auto';
  return (
    <div className="relative h-full">
      <div
        className={`absolute inset-x-0 bottom-0 ${full ? 'top-0' : 'top-auto'} flex flex-col justify-end lg:top-[-24px] lg:bottom-[-24px] lg:w-[calc(44%+24px)] lg:justify-center ${pos}`}
        style={{ background: full ? 'transparent' : 'rgba(42,38,34,0.94)' }}
      >
        <div
          className={`px-6 pb-20 pt-8 md:px-12 lg:pb-[84px] lg:pt-[120px] ${side === 'left' ? 'lg:pl-[calc(24px+5rem)] lg:pr-14 xl:pl-[calc(24px+8rem)]' : 'lg:pl-14 lg:pr-[calc(24px+5rem)] xl:pr-[calc(24px+8rem)]'}`}
        >
          <p data-hero-in className="text-label mb-4 md:mb-6 lg:[@media(max-height:800px)]:mb-3" style={{ color: GOLD }}>{eyebrow}</p>
          <H
            data-hero-title
            className="font-heading text-[clamp(34px,min(4.4vw,7.2svh),64px)] font-light leading-[1.05] tracking-[0.03em] text-[#f7f5f1]"
          >
            {title}
          </H>
          <div data-hero-in className="my-5 h-px w-12 md:my-7 lg:[@media(max-height:800px)]:my-4" style={{ background: GOLD }} />
          <p data-hero-in className="mb-7 max-w-[420px] font-body text-sm font-light leading-relaxed text-[#f7f5f1]/80 md:mb-9 md:text-base lg:[@media(max-height:800px)]:mb-5">
            {body}
          </p>
          <div data-hero-in className="flex flex-wrap gap-3">
            <a href={primary[1]} className="btn-outline border-[#f7f5f1] bg-[#f7f5f1] text-[#2a2622] hover:bg-transparent hover:text-[#f7f5f1]">
              {primary[0]}
            </a>
            {secondary && (
              <a href={secondary[1]} className="btn-outline border-[#f7f5f1]/50 text-[#f7f5f1] hover:bg-[#f7f5f1] hover:text-[#2a2622]">
                {secondary[0]}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Designed slide: brand panel on the left, oversized serif "Park" mark on the dot-field side.
function Cover() {
  return (
    <div className="relative h-full">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] items-center justify-center lg:flex">
        <div className="relative text-center">
          <span className="block font-heading text-[clamp(140px,17vw,260px)] font-light italic leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(212,166,124,0.7)]">
            Park
          </span>
          <span className="mt-6 block text-label text-[#f7f5f1]/60">Three towers · One private park</span>
        </div>
      </div>
      <Panel
        full
        main
        eyebrow="Richmond, British Columbia"
        title={<>You Will<br />Flourish Here</>}
        body="Three terraced towers encircling a private park in Central Richmond. Move-in ready 1, 2 & 3 bedroom homes."
        primary={['Register Now', '#contact']}
        secondary={['Explore', '#community']}
      />
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  { kind: 'designed', canvas: 'dots', reveal: 'fade', textFx: 'lines', content: <Cover /> },
  {
    kind: 'photo', src: towersImg, alt: 'One Park terraced towers in Central Richmond', reveal: 'shutters', textFx: 'chars',
    content: (
      <Panel
        eyebrow="01 · The Community"
        title={<>Three towers.<br />One private park.</>}
        body="A complete neighbourhood across the street from Richmond Centre, wrapped around its own green heart."
        primary={['Explore the Community', '#community']}
        secondary={['Location', '#location']}
      />
    ),
  },
  {
    kind: 'photo', src: gardenImg, alt: 'Landscaped gardens and pathways in the One Park courtyard', reveal: 'slices', textFx: 'blur',
    content: (
      <Panel
        side="right"
        eyebrow="02 · Live Well"
        title={<>A park at your<br />front door.</>}
        body="Landscaped gardens, meandering pathways, a gym, sauna and steam room — all built in."
        primary={['See Amenities', '#amenities']}
      />
    ),
  },
  {
    kind: 'photo', src: livingImg, alt: 'Bright One Park living room with panoramic windows', reveal: 'circle', textFx: 'words',
    content: (
      <Panel
        eyebrow="03 · Now Selling"
        title={<>Move-in ready.<br />Room to grow.</>}
        body="Large, livable 1, 2 & 3 bedroom floorplans, ready now. Register to book a private viewing."
        primary={['Register Now', '#contact']}
        secondary={['View Interiors', '#interiors']}
      />
    ),
  },
];

const HeroSection = () => (
  <HeroStage
    slides={SLIDES}
    className={`bg-[#2a2622] ${HERO_H}`}
    overlay="linear-gradient(180deg, rgba(30,26,22,.55) 0%, rgba(30,26,22,.08) 28%, rgba(30,26,22,.08) 55%, rgba(30,26,22,.35) 100%)"
    designedBg={`radial-gradient(110% 90% at 78% 45%, #3a332c 0%, ${INK} 55%, #1f1c19 100%)`}
    canvasColor="#c79a70"
    accent={GOLD}
  />
);

export default HeroSection;
