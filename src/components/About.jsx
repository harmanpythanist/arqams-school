import useCountUp from '../useCountUp.js'
import {
  GraduationCapIcon,
  CrescentIcon,
  CheckIcon,
  OpenBookIcon,
  ShieldCheckIcon,
} from './CurriculumIcons.jsx'

/*
 * Figures here come from what the site already publishes elsewhere:
 *   - 1993, 2 cities, 300K+ students, 400+ Hafiz-e-Quran ......... Hero stats
 *   - 8:00 AM start ............................................... Branches hours
 *   - 13 classes, stages and ages, core subjects .................. Curriculum page
 *   - Nazra / Hifz / Sabaq-Sabqi-Manzil ........................... Curriculum page, Hifz panel
 *   - BISE board exams, Mid-Term PTM, weekly progress checks ...... Yearly Schedule, section teachers
 * SAMPLE COPY (confirm with the school before launch): the teacher
 * qualification / experience lines under "Experienced Teachers", which mirror
 * the placeholder teacher profiles in CurriculumPage.jsx.
 */
const GLANCE = [
  { end: 1993, label: 'Founded', note: 'One campus, now a network', plain: true },
  { end: 2, label: 'Cities', note: 'Lahore & Faisalabad' },
  { end: 300, suffix: 'K+', label: 'Students taught', note: 'Across generations' },
  { text: '8:00 AM', label: 'School starts', note: 'Monday to Friday', plain: true },
]

const PILLARS = [
  {
    key: 'quran',
    tag: 'Faith',
    title: 'Quran Every Single Day',
    Icon: CrescentIcon,
    text:
      'The Quran is part of every school day here, not an add-on. Each student recites Nazra daily with correct Tajweed, and those who wish can follow a full Hifz track without leaving regular school.',
    stat: { end: 400, suffix: '+', label: 'students have completed Hifz' },
    points: [
      'Daily Nazra with Tajweed, compulsory for every student',
      'Hifz-e-Quran track taught by qualified Huffaz',
      'Daily Sabaq, Sabqi and Manzil alongside regular classes',
    ],
  },
  {
    key: 'character',
    tag: 'Values',
    title: 'Character Building',
    Icon: ShieldCheckIcon,
    text:
      'Discipline, courtesy and confidence are built through daily practice, not lectures. Islamiyat and everyday manners run through every class, from Play Group to Matric.',
    stat: { end: 32, suffix: '+', label: 'years shaping young character' },
    points: [
      'Islamiyat taught in every class at every stage',
      'Weekly progress check in Primary, so parents know where their child stands',
      'Parent–teacher meeting held with every Mid-Term result',
    ],
  },
  {
    key: 'teachers',
    tag: 'Faculty',
    title: 'Experienced Teachers',
    Icon: GraduationCapIcon,
    text:
      'Each stage (Kindergarten, Primary, Middle and Matric) has its own trained section in-charge, so a child is always taught by someone who knows that age group well.',
    stat: { end: 4, suffix: '', label: 'section in-charges, one for every stage' },
    points: [
      'B.Ed and M.Sc qualified section teachers',
      '6 to 11 years of classroom experience per section head',
      'Past-paper practice for Class 9 and 10 board candidates',
    ],
  },
  {
    key: 'curriculum',
    tag: 'Academics',
    title: 'National Curriculum',
    Icon: OpenBookIcon,
    text:
      'A structured, board-aligned programme from Play Group to Matriculation, with Science, Computer Studies and Pakistan Studies added stage by stage as children grow.',
    stat: { end: 13, suffix: '', label: 'classes, Play Group to Class 10' },
    chips: ['KG · Ages 3–5', 'Primary · Class 1–5', 'Middle · Class 6–8', 'Matric · Class 9–10'],
    points: [
      'English, Urdu, Mathematics, Science, Islamiyat and Computer Studies at the core',
      'Class 9 and 10 sit the BISE board examinations',
    ],
  },
]

function Glance({ end, suffix = '', text, label, note, plain }) {
  const [ref, value] = useCountUp(end ?? 0)
  return (
    <div className="about-glance" ref={ref}>
      <span className="about-glance__value">
        {text ?? (plain ? end : value)}
        {text ? '' : suffix}
      </span>
      <span className="about-glance__label">{label}</span>
      <span className="about-glance__note">{note}</span>
    </div>
  )
}

function Pillar({ tag, title, Icon, text, stat, chips, points }) {
  const [ref, value] = useCountUp(stat.end)
  return (
    <article className="about-pillar" ref={ref}>
      <header className="about-pillar__top">
        <span className="about-pillar__icon" aria-hidden="true"><Icon /></span>
        <span className="about-pillar__tag">{tag}</span>
      </header>

      <h3 className="about-pillar__title">{title}</h3>
      <p className="about-pillar__text">{text}</p>

      {chips && (
        <ul className="about-pillar__chips">
          {chips.map((c) => <li key={c}>{c}</li>)}
        </ul>
      )}

      <ul className="about-pillar__points">
        {points.map((p) => (
          <li key={p}>
            <span className="about-pillar__tick" aria-hidden="true"><CheckIcon /></span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <footer className="about-pillar__stat">
        <span className="about-pillar__stat-num">{value}{stat.suffix}</span>
        <span className="about-pillar__stat-label">{stat.label}</span>
      </footer>
    </article>
  )
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section-head">
        <p className="eyebrow eyebrow--dark">Who We Are</p>
        <h2 className="section-title section-title--dark">
          Welcome to The Arqam Schools
        </h2>
        <p className="section-sub">
          Since 1993 we have taught children in Lahore and Faisalabad &mdash;
          from their first day in Play Group all the way to Matriculation.
        </p>
      </div>

      <div className="about__grid">
        <div className="about__media">
          <img
            src="/gallery/1.jpg"
            alt="Students of The Arqam Schools lined up in uniform"
            loading="lazy"
          />
        </div>

        <div className="about__body">
          <p className="about__lead">
            What began as a single campus more than thirty years ago is now a
            trusted school network &mdash; with generations of families
            sending their children through the same classrooms.
          </p>

          <div className="about-glances">
            {GLANCE.map((g) => <Glance key={g.label} {...g} />)}
          </div>
        </div>
      </div>

      <div className="about__pillars">
        {PILLARS.map(({ key, ...p }) => <Pillar key={key} {...p} />)}
      </div>

      <div className="about__cards">
        <div className="about-card">
          <span className="about-card__icon" aria-hidden="true">
            <GraduationCapIcon />
          </span>
          <h3>Our Mission</h3>
          <p>
            To nurture confident, principled learners through modern academics
            and Islamic values &mdash; ready for worldly success and a life
            rooted in faith.
          </p>
        </div>
        <div className="about-card">
          <span className="about-card__icon" aria-hidden="true">
            <CrescentIcon />
          </span>
          <h3>Our Vision</h3>
          <p>
            To be a trusted name in Pakistani education, known for graduates
            who carry their learning, their Quran and their character wherever
            life takes them.
          </p>
        </div>
      </div>
    </section>
  )
}
