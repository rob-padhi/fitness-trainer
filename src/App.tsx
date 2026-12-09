import { useEffect, useState } from 'react';
import trainerPortrait from './assets/arjun-mehta-trainer.png';
import coachedSquat from './assets/coached-squat.png';
import cableRow from './assets/cable-row.png';
import goalStrength from './assets/goal-strength.png';
import goalFatLoss from './assets/goal-fat-loss.png';
import goalMobility from './assets/goal-mobility.png';
import goalWellbeing from './assets/goal-wellbeing.png';
import aboutPortrait from './assets/arjun-about-portrait.png';

const WHATSAPP_NUMBER = '919876543210';

const whatsappLink = (message = 'Hi Arjun, I’m interested in starting my fitness journey.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

type IconName =
  | 'arrow'
  | 'check'
  | 'home'
  | 'laptop'
  | 'strength'
  | 'heart'
  | 'mobility'
  | 'nutrition'
  | 'whatsapp';

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    check: <path d="m5 12 4 4L19 6" />,
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    laptop: (
      <>
        <rect x="4" y="4" width="16" height="12" rx="2" />
        <path d="M2 20h20M9 12l2 2 4-5" />
      </>
    ),
    strength: (
      <>
        <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />
      </>
    ),
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z" />,
    mobility: (
      <>
        <circle cx="12" cy="5" r="2" />
        <path d="m8 22 2-7-3-3 4-4 3 3 4 1M14 22l-1-6 3-2" />
      </>
    ),
    nutrition: (
      <>
        <path d="M12 22c4-3 7-7 7-12a4 4 0 0 0-7-2 4 4 0 0 0-7 2c0 5 3 9 7 12Z" />
        <path d="M12 8c0-3 1-5 4-6" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l1.8-5.3A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.3 7.7c.4 3.5 2.5 5.8 6 7.1M14.3 14.8l1.8-1.7M8.3 7.7l1.8-1.2" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function WhatsAppButton({
  children,
  message,
  variant = 'dark',
  className = '',
}: {
  children: React.ReactNode;
  message?: string;
  variant?: 'dark' | 'light' | 'outline';
  className?: string;
}) {
  const styles = {
    dark: 'bg-[#1b1d1a] text-white hover:bg-[#eb6b2c]',
    light: 'bg-white text-[#1b1d1a] hover:bg-[#f4e9dc]',
    outline: 'border border-[#1b1d1a]/20 text-[#1b1d1a] hover:border-[#eb6b2c] hover:text-[#eb6b2c]',
  };

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 text-[13px] font-bold tracking-[0.08em] uppercase transition-all ${styles[variant]} ${className}`}
    >
      {children}
      <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Header({ page, setPage }: { page: string; setPage: (page: 'home' | 'about') => void }) {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/15">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button className="flex items-center gap-3 text-left text-white" onClick={() => setPage('home')}>
          <span className="grid size-10 place-items-center rounded-full bg-[#eb6b2c] font-display text-xl">AM</span>
          <span>
            <span className="block text-[13px] font-extrabold tracking-[0.14em] uppercase">Arjun Mehta</span>
            <span className="block text-[9px] tracking-[0.22em] text-white/55 uppercase">Fitness coach</span>
          </span>
        </button>
        <nav aria-label="Main navigation" className="hidden items-center gap-10 md:flex">
          {(['home', 'about'] as const).map((item) => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className={`text-xs font-bold tracking-[0.16em] uppercase transition-colors hover:text-[#f1844e] ${
                page === item ? 'text-white' : 'text-white/55'
              }`}
            >
              {item}
            </button>
          ))}
          {page === 'home' && (
            <a href="#programs" className="text-xs font-bold tracking-[0.16em] text-white/55 uppercase hover:text-[#f1844e]">
              Programs
            </a>
          )}
        </nav>
        <a
          href={whatsappLink('Hi Arjun, I’d like to book a consultation.')}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[11px] font-extrabold tracking-[0.1em] text-[#1b1d1a] uppercase transition-colors hover:bg-[#eb6b2c] hover:text-white sm:px-5"
        >
          <Icon name="whatsapp" className="size-4" />
          <span className="hidden sm:inline">Book a call</span>
          <span className="sm:hidden">Book</span>
        </a>
      </div>
    </header>
  );
}

const goals = [
  {
    number: '01',
    icon: 'strength' as IconName,
    title: 'Build strength',
    text: 'Progressive resistance training to build a capable, powerful body that performs beyond the gym.',
    image: goalStrength,
    imageAlt: 'Indian gym member practising a barbell deadlift for strength',
    imagePosition: 'center 58%',
    duration: '12 weeks',
    cost: '₹12,500 / month',
    frequency: '3–4 sessions / week',
    benefits: ['Build lean muscle and total-body strength', 'Improve posture and joint resilience', 'Track measurable progress in key lifts'],
    approach: ['Movement and strength assessment', 'Progressive, technique-led workouts', 'Monthly performance review and plan update'],
  },
  {
    number: '02',
    icon: 'heart' as IconName,
    title: 'Lose body fat',
    text: 'Sustainable fat loss through intelligent training, daily movement and food you actually enjoy.',
    image: goalFatLoss,
    imageAlt: 'Indian woman completing an incline treadmill workout for fat loss',
    imagePosition: 'center 52%',
    duration: '12–16 weeks',
    cost: '₹11,500 / month',
    frequency: '3 sessions + activity plan / week',
    benefits: ['Reduce body fat without extreme dieting', 'Improve stamina, sleep and daily energy', 'Build habits that make results sustainable'],
    approach: ['Body composition and lifestyle review', 'Strength, conditioning and step targets', 'Indian meal guidance and weekly check-ins'],
  },
  {
    number: '03',
    icon: 'mobility' as IconName,
    title: 'Move pain-free',
    text: 'Restore mobility, improve posture and build the foundations to move with confidence every day.',
    image: goalMobility,
    imageAlt: 'Indian gym member performing a hip mobility lunge',
    imagePosition: 'center 60%',
    duration: '8–12 weeks',
    cost: '₹10,500 / month',
    frequency: '2–3 sessions / week',
    benefits: ['Move with less stiffness and discomfort', 'Improve mobility, balance and body control', 'Build confidence for everyday movement'],
    approach: ['Posture and movement screen', 'Mobility, stability and controlled strength', 'Short corrective routines for home'],
  },
  {
    number: '04',
    icon: 'nutrition' as IconName,
    title: 'Feel your best',
    text: 'Build energy, consistency and healthy routines designed around your real life—not a 30-day fix.',
    image: goalWellbeing,
    imageAlt: 'Indian woman building functional fitness with kettlebell carries',
    imagePosition: 'center 45%',
    duration: '8 weeks',
    cost: '₹9,500 / month',
    frequency: '3 sessions / week',
    benefits: ['Feel fitter and more energetic day to day', 'Create a consistent, enjoyable routine', 'Improve cardiovascular and functional fitness'],
    approach: ['Fitness and routine consultation', 'Full-body functional training', 'Weekly habit goals and accountability'],
  },
];

function HomePage({ setPage }: { setPage: (page: 'home' | 'about') => void }) {
  const bodyParts = [
    {
      id: 'upper',
      label: 'Upper body',
      title: 'Push, pull & carry',
      detail: 'Chest · Back · Shoulders · Arms',
      text: 'Balanced pushing and pulling patterns build posture, shoulder health and everyday upper-body strength.',
      exercises: ['Cable row', 'Incline press', 'Loaded carry'],
    },
    {
      id: 'core',
      label: 'Core',
      title: 'Stability before intensity',
      detail: 'Abs · Obliques · Lower back',
      text: 'Your core is trained to resist, brace and transfer force—creating a safer foundation for every movement.',
      exercises: ['Dead bug', 'Pallof press', 'Farmer carry'],
    },
    {
      id: 'lower',
      label: 'Lower body',
      title: 'Move from the ground up',
      detail: 'Glutes · Quads · Hamstrings · Calves',
      text: 'Squat, hinge and single-leg patterns create strong hips, resilient knees and athletic movement.',
      exercises: ['Goblet squat', 'Romanian deadlift', 'Split squat'],
    },
    {
      id: 'mobility',
      label: 'Mobility',
      title: 'Own your range',
      detail: 'Hips · Spine · Ankles · Shoulders',
      text: 'Purposeful mobility work restores usable range so strength can be built without compensations.',
      exercises: ['90/90 flow', 'T-spine rotation', 'Ankle rocks'],
    },
  ];
  const [activeBodyPart, setActiveBodyPart] = useState(bodyParts[0]);
  const [selectedGoal, setSelectedGoal] = useState<(typeof goals)[number] | null>(null);

  useEffect(() => {
    if (!selectedGoal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedGoal(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedGoal]);

  return (
    <>
      <section className="relative min-h-[760px] overflow-hidden bg-[#1b1d1a] text-white lg:min-h-[820px]">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[54%]">
          <img src={trainerPortrait} alt="Personal trainer Arjun Mehta in his Bengaluru studio" className="h-full w-full object-cover object-[50%_32%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1b1d1a] via-[#1b1d1a]/45 to-transparent lg:via-[#1b1d1a]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b1d1a] via-transparent to-black/20 lg:hidden" />
        </div>
        <div className="relative mx-auto flex min-h-[760px] max-w-[1400px] items-end px-5 pb-16 pt-36 sm:px-8 lg:min-h-[820px] lg:items-center lg:px-12 lg:pb-0">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#f1844e] uppercase">
              <span className="h-px w-10 bg-[#f1844e]" />
              INDA certified personal trainer
            </div>
            <h1 className="font-display max-w-[780px] text-[clamp(3.7rem,8vw,7.4rem)] leading-[0.87] tracking-[-0.045em]">
              Stronger body.
              <br />
              <span className="italic text-[#f1844e]">Stronger life.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/68 sm:text-lg">
              Personalised training that fits your goals, your schedule and your life. No shortcuts—just a smarter path to your strongest self.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <WhatsAppButton variant="light" message="Hi Arjun, I’m ready to start my fitness journey.">
                Start my journey
              </WhatsAppButton>
              <a
                href="#programs"
                className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-[13px] font-bold tracking-[0.08em] uppercase transition-colors hover:border-white hover:bg-white/10"
              >
                Explore programs
              </a>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 hidden border-t border-l border-white/15 bg-black/20 px-10 py-6 backdrop-blur-sm lg:block">
          <div className="flex items-center gap-10">
            <div><b className="font-display text-3xl">8+</b><span className="ml-2 text-xs text-white/55">Years coaching</span></div>
            <div className="h-8 w-px bg-white/15" />
            <div><b className="font-display text-3xl">250+</b><span className="ml-2 text-xs text-white/55">Lives transformed</span></div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4efe7] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">Train for your goal</p>
              <h2 className="section-title mt-4">Your goal.<br /><span className="italic text-[#eb6b2c]">Your program.</span></h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-[#62655e] lg:justify-self-end">
              Every body is different. We start with where you are, understand where you want to go, and build a plan that evolves with you.
            </p>
          </div>
          <div id="programs" className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {goals.map((goal) => (
              <button
                type="button"
                key={goal.title}
                onClick={() => setSelectedGoal(goal)}
                className="group overflow-hidden bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(31,35,29,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d85f29]"
                aria-label={`View ${goal.title} program details`}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={goal.image}
                    alt={goal.imageAlt}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    style={{ objectPosition: goal.imagePosition }}
                  />
                  <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/95 text-[#d85f29] shadow-sm">
                    <Icon name={goal.icon} className="size-5" />
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-[1.7rem]">{goal.title}</h3>
                    <span className="text-[10px] font-bold tracking-widest text-[#1b1d1a]/30">{goal.number}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#62655e]">{goal.text}</p>
                  <span className="mt-5 flex items-center justify-between border-t border-[#1b1d1a]/10 pt-4 text-[10px] font-extrabold tracking-[0.14em] text-[#d85f29] uppercase">
                    View program <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0e100e] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="pointer-events-none absolute -top-24 -right-20 font-display text-[28rem] leading-none text-white/[0.018]">A</div>
        <div className="relative mx-auto max-w-[1400px]">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#e9783f]">The Arjun Method · 04 pillars</p>
              <h2 className="font-display mt-5 max-w-5xl text-[clamp(3.6rem,7.2vw,7rem)] leading-[0.87] tracking-[-0.045em]">
                Built to move.<br /><span className="italic text-[#e9783f]">Ready for anything.</span>
              </h2>
            </div>
            <div className="border-l border-white/15 pl-6 lg:mb-2">
              <p className="text-sm leading-7 text-white/55">
                Your body never works in isolation. Every program connects strength, control and mobility—so performance inside the gym becomes confidence outside it.
              </p>
              <div className="mt-6 flex items-center gap-5 text-[9px] font-bold tracking-[0.18em] text-white/35 uppercase">
                <span>Strength</span><span className="size-1 rounded-full bg-[#e9783f]" /><span>Control</span><span className="size-1 rounded-full bg-[#e9783f]" /><span>Mobility</span>
              </div>
            </div>
          </div>

          <div className="mt-14 border border-white/12">
            <div className="grid grid-cols-2 bg-[#171a17] lg:grid-cols-4">
              {bodyParts.map((part, index) => (
                <button
                  key={part.id}
                  onClick={() => setActiveBodyPart(part)}
                  className={`group flex items-center justify-between border-r border-b border-white/10 px-5 py-5 text-left transition-all lg:border-b-0 lg:px-7 ${
                    activeBodyPart.id === part.id ? 'bg-[#e9783f] text-white' : 'text-white/45 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span className="text-[11px] font-extrabold tracking-[0.13em] uppercase">{part.label}</span>
                  <span className={`font-display text-xs ${activeBodyPart.id === part.id ? 'text-white/75' : 'text-[#e9783f]'}`}>0{index + 1}</span>
                </button>
              ))}
            </div>

            <div className="relative lg:min-h-[700px]">
              <div className="relative h-[420px] overflow-hidden sm:h-[560px] lg:absolute lg:inset-0 lg:h-auto">
                <img
                  src={cableRow}
                  alt="Athlete using coordinated upper body, core and lower body strength during cable training"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e100e]/85 via-transparent to-transparent" />
                <div className="absolute top-7 left-7 hidden items-center gap-3 rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-md sm:flex">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e9783f] opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-[#e9783f]" />
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.18em] uppercase">Integrated movement in action</span>
                </div>
                <div className="absolute bottom-7 left-7 hidden gap-8 sm:flex lg:bottom-10 lg:left-10">
                  {[
                    ['01', 'Assess'],
                    ['02', 'Train'],
                    ['03', 'Progress'],
                  ].map(([number, label]) => (
                    <div key={number} className="border-l border-white/30 pl-3">
                      <p className="font-display text-lg text-[#e9783f]">{number}</p>
                      <p className="text-[9px] font-bold tracking-[0.16em] text-white/65 uppercase">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative ml-auto flex min-h-[560px] flex-col justify-between bg-[#f4efe7] p-7 text-[#171a17] sm:p-10 lg:min-h-[700px] lg:w-[41%] lg:p-12">
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#d85f29] uppercase">Currently exploring</p>
                      <p className="mt-2 text-[10px] tracking-[0.12em] text-[#73766f] uppercase">{activeBodyPart.detail}</p>
                    </div>
                    <span className="font-display text-6xl leading-none text-[#d85f29]/15">
                      0{bodyParts.findIndex((part) => part.id === activeBodyPart.id) + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-14 text-4xl leading-[0.95] sm:text-5xl">{activeBodyPart.title}</h3>
                  <p className="mt-6 text-sm leading-7 text-[#62655e]">{activeBodyPart.text}</p>
                </div>
                <div className="mt-12">
                  <p className="text-[9px] font-extrabold tracking-[0.18em] text-[#777a73] uppercase">Movements we build</p>
                  <div className="mt-4 divide-y divide-[#1b1d1a]/12 border-y border-[#1b1d1a]/12">
                    {activeBodyPart.exercises.map((exercise, index) => (
                      <div key={exercise} className="group flex items-center justify-between py-4">
                        <span className="text-sm font-semibold">{exercise}</span>
                        <span className="grid size-7 place-items-center rounded-full border border-[#1b1d1a]/15 text-[9px] text-[#d85f29] transition-colors group-hover:border-[#d85f29] group-hover:bg-[#d85f29] group-hover:text-white">0{index + 1}</span>
                      </div>
                    ))}
                  </div>
                  <WhatsAppButton className="mt-8 w-full" message={`Hi Arjun, I’m interested in ${activeBodyPart.label.toLowerCase()} focused training.`}>
                    Build my program
                  </WhatsAppButton>
                </div>
              </div>
            </div>
          </div>

          <div className="grid border-x border-b border-white/12 sm:grid-cols-3">
            {[
              ['100%', 'Personalised to your movement'],
              ['04', 'Systems working together'],
              ['01', 'Stronger, more capable body'],
            ].map(([value, label]) => (
              <div key={label} className="flex items-center gap-4 border-b border-white/10 px-6 py-5 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0">
                <span className="font-display text-2xl text-[#e9783f]">{value}</span>
                <span className="text-[9px] font-bold leading-4 tracking-[0.13em] text-white/40 uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#f4efe7] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="section-title mt-4">From first conversation<br />to <span className="italic text-[#d85f29]">real progress.</span></h2>
            </div>
            <div className="lg:justify-self-end">
              <p className="max-w-lg text-sm leading-7 text-[#62655e]">
                No guesswork and no generic templates. A clear coaching journey that starts with understanding you and keeps evolving as you do.
              </p>
              <WhatsAppButton variant="outline" className="mt-6" message="Hi Arjun, I’d like to book my free fitness consultation.">
                Book your discovery call
              </WhatsAppButton>
            </div>
          </div>

          <div className="relative mt-14 h-[430px] overflow-hidden sm:h-[540px] lg:h-[620px]">
            <img src={coachedSquat} alt="Arjun assessing and coaching a client's squat movement" className="h-full w-full object-cover object-[58%_center]" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/10 to-transparent" />
            <div className="absolute top-7 left-7 max-w-[260px] text-white sm:top-10 sm:left-10">
              <span className="grid size-12 place-items-center rounded-full border border-white/30 bg-black/15 backdrop-blur-sm">
                <Icon name="check" className="size-5 text-[#f18a55]" />
              </span>
              <p className="mt-6 text-[10px] font-bold tracking-[0.2em] text-[#f18a55] uppercase">It starts with you</p>
              <p className="font-display mt-2 text-3xl leading-tight sm:text-4xl">Understand first.<br /><span className="italic">Train second.</span></p>
            </div>
            <div className="absolute right-5 bottom-5 bg-white px-5 py-4 sm:right-8 sm:bottom-8 sm:px-7 sm:py-5">
              <p className="text-[9px] font-extrabold tracking-[0.16em] text-[#777a73] uppercase">First step</p>
              <p className="mt-1 text-sm font-bold">Free 30-minute consultation</p>
            </div>
          </div>

          <div className="grid border-x border-b border-[#1b1d1a]/15 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Discover', 'Day 1', 'We unpack your goals, history, routine and what has held you back.'],
              ['02', 'Design', 'Within 48 hrs', 'Your training, nutrition and habit roadmap is built around real life.'],
              ['03', 'Coach', 'Every week', 'Focused sessions, expert form feedback and consistent accountability.'],
              ['04', 'Progress', 'Every 4 weeks', 'We measure what matters, celebrate wins and evolve your next phase.'],
            ].map(([number, title, timing, text], index) => (
              <article key={number} className={`group relative min-h-64 border-b border-[#1b1d1a]/15 p-7 last:border-b-0 md:p-8 lg:border-r lg:border-b-0 lg:last:border-r-0 ${index === 0 ? 'bg-[#d85f29] text-white' : 'bg-white/55'}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-display text-4xl ${index === 0 ? 'text-white/35' : 'text-[#d85f29]/25'}`}>{number}</span>
                  <span className={`text-[9px] font-extrabold tracking-[0.15em] uppercase ${index === 0 ? 'text-white/65' : 'text-[#777a73]'}`}>{timing}</span>
                </div>
                <h3 className="font-display mt-10 text-3xl">{title}</h3>
                <p className={`mt-4 text-sm leading-6 ${index === 0 ? 'text-white/75' : 'text-[#62655e]'}`}>{text}</p>
                <div className={`absolute right-0 bottom-0 left-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${index === 0 ? 'bg-white' : 'bg-[#d85f29]'}`} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111411] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-[#f1844e]">Train your way</p>
              <h2 className="section-title mt-4">One standard of coaching.<br /><span className="italic text-[#f1844e]">Two ways to train.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/50">
              Choose the format that fits your location and lifestyle. Both include a personal plan, direct support and coaching that knows your name.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            {[
              {
                number: '01',
                icon: 'home' as IconName,
                image: coachedSquat,
                imagePosition: '58% center',
                label: 'Bengaluru · In person',
                title: 'Home personal training',
                text: 'High-touch, private coaching delivered at your home. I bring the structure, essential equipment and complete attention.',
                bullets: ['60-minute 1:1 sessions', 'Form correction in real time', 'Morning and evening availability'],
                bestFor: 'Hands-on guidance & privacy',
                message: 'Hi Arjun, I’m interested in home personal training.',
              },
              {
                number: '02',
                icon: 'laptop' as IconName,
                image: cableRow,
                imagePosition: 'center',
                label: 'India & worldwide · Online',
                title: 'Online performance coaching',
                text: 'A complete training system in your pocket—personal programming, expert feedback and accountability wherever you train.',
                bullets: ['Personalised workout plan', 'Weekly video check-ins', 'Form review and WhatsApp support'],
                bestFor: 'Flexibility & independence',
                message: 'Hi Arjun, I’m interested in online fitness coaching.',
              },
            ].map((option) => (
              <article key={option.title} className="group relative min-h-[700px] overflow-hidden border border-white/12 sm:min-h-[740px]">
                <img
                  src={option.image}
                  alt={`${option.title} with Arjun Mehta`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.025]"
                  style={{ objectPosition: option.imagePosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f0d] via-[#0d0f0d]/58 to-black/10" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/15 p-6 sm:p-8">
                  <span className="flex items-center gap-3 text-[9px] font-bold tracking-[0.18em] text-white/70 uppercase">
                    <Icon name={option.icon} className="size-4 text-[#f1844e]" />{option.label}
                  </span>
                  <span className="font-display text-2xl text-white/30">{option.number}</span>
                </div>
                <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-9 lg:p-10">
                  <div className="mb-6 inline-flex items-center gap-3 border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-sm">
                    <span className="text-[9px] font-bold tracking-[0.14em] text-white/45 uppercase">Best for</span>
                    <span className="text-[10px] font-bold text-white">{option.bestFor}</span>
                  </div>
                  <h3 className="font-display max-w-xl text-4xl leading-[0.95] sm:text-5xl">{option.title}</h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">{option.text}</p>
                  <div className="mt-7 grid gap-3 border-y border-white/15 py-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    {option.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-start gap-2 text-xs leading-5 text-white/80">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-[#f1844e]" />{bullet}
                      </div>
                    ))}
                  </div>
                  <WhatsAppButton variant="light" message={option.message} className="mt-7">
                    Check availability
                  </WhatsAppButton>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 border border-white/12 px-6 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:px-8">
            <p>Not sure which format is right for you?</p>
            <a href={whatsappLink('Hi Arjun, I’m not sure whether home or online coaching suits me. Can you help?')} target="_blank" rel="noreferrer" className="group flex items-center gap-3 font-bold tracking-[0.12em] text-white uppercase">
              Let’s decide together <Icon name="arrow" className="size-4 text-[#f1844e] transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f4efe7] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Why train with Arjun</p>
            <h2 className="section-title mt-4">Coaching with <span className="italic text-[#eb6b2c]">care.</span><br />Results with rigour.</h2>
            <button onClick={() => setPage('about')} className="group mt-8 inline-flex items-center gap-3 text-xs font-extrabold tracking-[0.15em] uppercase">
              Meet your coach <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <div className="relative mt-10 hidden h-72 overflow-hidden lg:block">
              <img src={trainerPortrait} alt="Arjun Mehta in his personal training studio" className="h-full w-full object-cover object-[center_38%]" />
              <div className="absolute right-0 bottom-0 bg-[#eb6b2c] px-5 py-3 text-[10px] font-bold tracking-[0.14em] uppercase">Bengaluru · India</div>
            </div>
          </div>
          <div className="grid gap-px bg-[#1b1d1a]/15 sm:grid-cols-2">
            {[
              ['01', 'Certified expertise', 'INDA-certified coaching grounded in proven movement and training principles.'],
              ['02', 'Indian lifestyle aware', 'Practical nutrition that works with home food, travel, work and family life.'],
              ['03', 'Truly personalised', 'Your program reflects your body, schedule, preferences and starting point.'],
              ['04', 'Accountability that cares', 'Honest feedback, regular check-ins and support that keeps you moving forward.'],
            ].map(([number, title, text]) => (
              <div key={number} className="bg-[#f4efe7] p-7 sm:p-9">
                <span className="font-display text-sm text-[#eb6b2c]">{number}</span>
                <h3 className="font-display mt-8 text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#62655e]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#eb6b2c] px-5 py-20 text-[#1b1d1a] sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase">Your strongest chapter starts here</p>
            <h2 className="font-display mt-4 max-w-4xl text-[clamp(3.2rem,7vw,6.7rem)] leading-[0.9] tracking-[-0.04em]">Ready to show up<br /><span className="italic">for yourself?</span></h2>
          </div>
          <WhatsAppButton message="Hi Arjun, I’d like to book my free fitness consultation." className="shrink-0">Book free consultation</WhatsAppButton>
        </div>
      </section>

      {selectedGoal && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#11130f]/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="presentation"
          onMouseDown={() => setSelectedGoal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="goal-dialog-title"
            className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto bg-[#f6f2eb] shadow-2xl sm:max-h-[90vh]"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedGoal(null)}
              aria-label="Close program details"
              className="absolute top-4 right-4 z-20 grid size-11 place-items-center rounded-full bg-white text-xl leading-none shadow-md transition-colors hover:bg-[#d85f29] hover:text-white"
            >
              ×
            </button>
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-[320px] lg:min-h-[680px]">
                <img
                  src={selectedGoal.image}
                  alt={selectedGoal.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: selectedGoal.imagePosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute right-7 bottom-7 left-7 text-white">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#f18a55] uppercase">Personalised coaching program</p>
                  <h2 id="goal-dialog-title" className="font-display mt-2 text-4xl sm:text-5xl">{selectedGoal.title}</h2>
                </div>
              </div>
              <div className="p-6 sm:p-9 lg:p-12">
                <p className="text-sm leading-7 text-[#62655e]">{selectedGoal.text}</p>
                <div className="mt-7 grid grid-cols-3 border-y border-[#1b1d1a]/12 py-5">
                  <div>
                    <p className="detail-label">Duration</p>
                    <p className="mt-2 text-sm font-bold">{selectedGoal.duration}</p>
                  </div>
                  <div className="border-x border-[#1b1d1a]/12 px-4">
                    <p className="detail-label">Schedule</p>
                    <p className="mt-2 text-sm font-bold">{selectedGoal.frequency}</p>
                  </div>
                  <div className="pl-4">
                    <p className="detail-label">Investment</p>
                    <p className="mt-2 text-sm font-bold text-[#d85f29]">{selectedGoal.cost}</p>
                  </div>
                </div>
                <div className="mt-8">
                  <p className="detail-label">What you’ll gain</p>
                  <ul className="mt-4 space-y-3">
                    {selectedGoal.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-sm leading-6">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#d85f29] text-white">
                          <Icon name="check" className="size-3" />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <p className="detail-label">How we’ll do it</p>
                  <div className="mt-4 divide-y divide-[#1b1d1a]/10 border-y border-[#1b1d1a]/10">
                    {selectedGoal.approach.map((step, index) => (
                      <div key={step} className="flex items-center gap-4 py-3.5">
                        <span className="font-display text-xs text-[#d85f29]">0{index + 1}</span>
                        <span className="text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <WhatsAppButton
                  className="mt-8 w-full"
                  message={`Hi Arjun, I’m interested in the ${selectedGoal.title} program (${selectedGoal.duration}). Please share the next steps.`}
                >
                  Enquire about this program
                </WhatsAppButton>
                <p className="mt-3 text-center text-[10px] leading-4 text-[#62655e]">
                  Final plan and pricing may vary after your initial assessment.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="relative min-h-[820px] overflow-hidden bg-[#111411] text-white lg:min-h-[900px]">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[55%]">
          <img src={aboutPortrait} alt="Arjun Mehta, INDA-certified personal trainer in his Bengaluru studio" className="h-full w-full object-cover object-[48%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111411] via-[#111411]/60 to-transparent lg:via-[#111411]/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111411] via-transparent to-black/20 lg:hidden" />
        </div>
        <div className="relative mx-auto flex min-h-[820px] max-w-[1400px] items-end px-5 pb-20 pt-36 sm:px-8 lg:min-h-[900px] lg:items-center lg:px-12 lg:pb-0">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.22em] text-[#f1844e] uppercase">
              <span className="h-px w-10 bg-[#f1844e]" />The coach behind the method
            </div>
            <h1 className="font-display text-[clamp(4.6rem,9vw,8.6rem)] leading-[0.82] tracking-[-0.05em]">
              More than<br />a trainer.<br /><span className="italic text-[#f1844e]">A partner.</span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-8 text-white/62">
              I’m Arjun Mehta. I help busy people build strength that changes how they move, feel and show up in every part of life.
            </p>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 hidden bg-[#f4efe7] text-[#171a17] lg:grid lg:grid-cols-3">
          {[
            ['8+', 'Years coaching'],
            ['250+', 'People supported'],
            ['INDA', 'Certified'],
          ].map(([value, label]) => (
            <div key={value} className="min-w-44 border-r border-[#1b1d1a]/10 px-7 py-5 last:border-r-0">
              <p className="font-display text-3xl text-[#d85f29]">{value}</p>
              <p className="mt-1 text-[9px] font-bold tracking-[0.14em] text-[#74776f] uppercase">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-b border-[#1b1d1a]/12 bg-[#f4efe7] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] items-center gap-7 overflow-x-auto py-5 text-[9px] font-extrabold tracking-[0.18em] text-[#767970] uppercase sm:gap-12">
          <span className="text-[#d85f29]">About Arjun</span>
          <span>01 · Story</span>
          <span>02 · Philosophy</span>
          <span>03 · Experience</span>
          <span>04 · Promise</span>
        </div>
      </div>

      <section className="bg-[#f4efe7] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="eyebrow">01 · My story</p>
            <p className="font-display mt-8 text-3xl leading-[1.15] italic sm:text-4xl">“I know what it feels like to want change, but not know how to make it last.”</p>
            <div className="mt-10 h-px w-full bg-[#1b1d1a]/15" />
            <p className="mt-5 text-[10px] font-bold tracking-[0.16em] text-[#777a73] uppercase">From corporate desk to coaching floor</p>
          </div>
          <div>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-6xl">Fitness changed my life when it stopped being about punishment—and started being about <span className="italic text-[#d85f29]">possibility.</span></h2>
            <div className="mt-10 grid gap-6 text-[15px] leading-8 text-[#62655e] sm:grid-cols-2">
              <p>I didn’t grow up as the fittest person in the room. I found training while navigating a demanding corporate job, inconsistent routines and the constant feeling that I should be doing better.</p>
              <p>The turning point wasn’t a dramatic transformation or a restrictive diet. It was finally understanding how strength, movement, recovery and everyday habits work together.</p>
              <p>That curiosity became a calling. I earned my INDA certification, left the corporate path and committed to making expert coaching feel practical, personal and human.</p>
              <p>Today, I coach clients across Bengaluru and online throughout India—helping them build capability they can feel far beyond a workout.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[600px] overflow-hidden lg:min-h-[760px]">
              <img src={coachedSquat} alt="Arjun giving attentive movement coaching during a personal training session" className="absolute inset-0 h-full w-full object-cover object-[58%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute right-7 bottom-8 left-7 text-white sm:right-10 sm:bottom-10 sm:left-10">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#f1844e] uppercase">02 · Coaching philosophy</p>
                <p className="font-display mt-3 max-w-2xl text-4xl leading-[1] sm:text-5xl">Teach the person.<br /><span className="italic">Not just the exercise.</span></p>
              </div>
            </div>
            <div className="grid gap-px bg-[#1b1d1a]/12">
              {[
                ['01', 'Understand first', 'Your history, lifestyle and relationship with fitness matter. Listening comes before programming.'],
                ['02', 'Build with purpose', 'Every exercise earns its place. You understand what you are doing and why it moves you forward.'],
                ['03', 'Progress without pressure', 'We challenge your capacity without using shame, punishment or unsustainable expectations.'],
                ['04', 'Create independence', 'Great coaching should leave you more knowledgeable, capable and confident on your own.'],
              ].map(([number, title, text]) => (
                <article key={number} className="group bg-[#f4efe7] p-7 transition-colors hover:bg-[#d85f29] hover:text-white sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-sm text-[#d85f29] group-hover:text-white/60">{number}</span>
                    <span className="h-px w-10 bg-[#1b1d1a]/20 group-hover:bg-white/35" />
                  </div>
                  <h3 className="font-display mt-8 text-3xl">{title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-6 text-[#62655e] group-hover:text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#171a17] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-[#f1844e]">03 · The journey</p>
              <h2 className="font-display mt-5 text-5xl leading-[0.95] sm:text-6xl">Built through<br /><span className="italic text-[#f1844e]">experience.</span></h2>
              <p className="mt-7 max-w-sm text-sm leading-7 text-white/50">Credentials matter. So does the ability to turn knowledge into coaching that works in real life.</p>
            </div>
            <div className="border-t border-white/15">
              {[
                ['2016', 'The personal turning point', 'Started strength training while working a demanding corporate role in Bengaluru.'],
                ['2018', 'INDA certification', 'Completed professional personal training education and began coaching independently.'],
                ['2020', 'Coaching beyond the gym', 'Launched structured online coaching to support clients across India.'],
                ['Today', 'A method refined by people', 'More than 250 individual journeys, each shaping a more thoughtful coaching system.'],
              ].map(([year, title, text]) => (
                <div key={year} className="grid gap-4 border-b border-white/15 py-7 sm:grid-cols-[100px_1fr_1.2fr] sm:items-center">
                  <span className="font-display text-2xl text-[#f1844e]">{year}</span>
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="text-sm leading-6 text-white/48">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4efe7] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="eyebrow">04 · My promise</p>
              <h2 className="section-title mt-4">You will always be <span className="italic text-[#d85f29]">seen, heard</span> and coached as an individual.</h2>
            </div>
            <div className="border-l-2 border-[#d85f29] pl-7">
              <p className="font-display text-2xl leading-relaxed italic">No intimidation. No one-size-fits-all plans. No shortcuts sold as solutions.</p>
              <p className="mt-6 text-sm leading-7 text-[#62655e]">You can expect honest feedback, careful attention and a coach who is as invested in the process as the outcome.</p>
              <WhatsAppButton className="mt-8" message="Hi Arjun, I read your story and would like to discuss working together.">
                Start a conversation
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#d85f29] px-5 py-24 text-[#171a17] sm:px-8 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-8 -bottom-32 font-display text-[24rem] leading-none text-black/[0.04]">AM</div>
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase">The next chapter can be yours</p>
            <h2 className="font-display mt-5 max-w-4xl text-[clamp(3.7rem,7vw,7rem)] leading-[0.88] tracking-[-0.045em]">Let’s build strength<br />that <span className="italic">stays with you.</span></h2>
          </div>
          <WhatsAppButton className="shrink-0" message="Hi Arjun, I’d like to book a consultation and start my fitness journey.">
            Book free consultation
          </WhatsAppButton>
        </div>
      </section>
    </>
  );
}

function Footer({ setPage }: { setPage: (page: 'home' | 'about') => void }) {
  return (
    <footer className="bg-[#171916] px-5 py-12 text-white sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-9 border-b border-white/10 pb-10 md:flex-row md:items-end">
        <div>
          <p className="font-display text-3xl">Arjun Mehta</p>
          <p className="mt-2 text-xs tracking-[0.14em] text-white/40 uppercase">Personal training · Bengaluru & online</p>
        </div>
        <div className="flex gap-7 text-xs font-bold tracking-[0.12em] uppercase">
          <button onClick={() => setPage('home')} className="hover:text-[#f1844e]">Home</button>
          <button onClick={() => setPage('about')} className="hover:text-[#f1844e]">About</button>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:text-[#f1844e]">WhatsApp</a>
        </div>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1320px] flex-col justify-between gap-2 text-[11px] text-white/35 sm:flex-row">
        <p>© {new Date().getFullYear()} Arjun Mehta Fitness. All rights reserved.</p>
        <p>INDA Certified Personal Trainer</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPageState] = useState<'home' | 'about'>(() => (window.location.hash === '#about' ? 'about' : 'home'));

  const setPage = (next: 'home' | 'about') => {
    setPageState(next);
    window.history.pushState(null, '', next === 'home' ? '#home' : '#about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => setPageState(window.location.hash === '#about' ? 'about' : 'home');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#f4efe7] text-[#1b1d1a]">
      <Header page={page} setPage={setPage} />
      <main>{page === 'home' ? <HomePage setPage={setPage} /> : <AboutPage />}</main>
      <Footer setPage={setPage} />
    </div>
  );
}
