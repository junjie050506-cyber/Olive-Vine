import type { ArticleItem, FaqItem, PageId, WeeklyHourItem } from '../types/site';
import article01VisionImg from '../assets/images/article_01_annual_vision.jpg';
import article02ClientCenteredImg from '../assets/images/article_02_client_centered.jpg';
import article03TransitionsImg from '../assets/images/article_03_transitions_mindfulness.jpg';
import article04MindfulnessImg from '../assets/images/article_04_mindfulness_matters.jpg';
import couplesArticleImg from '../assets/images/therapy_couples_connection.jpg';
import sanctuaryArticleImg from '../assets/images/therapy_life_transitions_group.jpg';

export const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=60143307703';

export const PAGE_CHAPTERS: Record<PageId, { id: string; label: string }[]> = {
  home: [
    { id: 'home-hero', label: '01 Sanctuary' },
    { id: 'home-welcome', label: '02 Welcome' },
    { id: 'journey', label: '03 Journey' },
    { id: 'contact', label: '04 Footer' },
  ],
  about: [
    { id: 'about-hero', label: '01 Founder' },
    { id: 'about-mission', label: '02 Mission' },
    { id: 'about-meaning', label: '03 Meaning' },
    { id: 'about-bio', label: '04 Story' },
    { id: 'about-focus', label: '05 Focus' },
    { id: 'about-philosophy', label: '06 Coaching' },
    { id: 'about-philosophy-quotes', label: '07 Ethos' },
    { id: 'contact', label: '08 Connect' },
  ],
  services: [
    { id: 'services-hero', label: '01 Overview' },
    { id: 'services-plans', label: '02 Care Plans' },
    { id: 'services-why', label: '03 Why Us' },
    { id: 'services-faq', label: '04 FAQ' },
    { id: 'contact', label: '05 Connect' },
  ],
  approach: [
    { id: 'approach-hero', label: '01 Overview' },
    { id: 'approach-journey', label: '02 Your Journey' },
    { id: 'approach-pillars', label: '03 Five Pillars' },
    { id: 'approach-cta', label: '04 Care Plan' },
    { id: 'contact', label: '05 Connect' },
  ],
  news: [
    { id: 'news-showcase', label: '01 Overview' },
    { id: 'news-hero', label: '02 Insights' },
    { id: 'news-trending', label: '03 Trending' },
    { id: 'news-insights', label: '04 Published' },
    { id: 'contact', label: '05 Connect' },
  ],
  'calm-space': [
    { id: 'calm-space-stage', label: '01 Calm Space' },
    { id: 'contact', label: '02 Connect' },
  ],
  contact: [
    { id: 'contact-hours', label: '01 Reach Out' },
    { id: 'contact-form-fields', label: '02 Message' },
    { id: 'contact', label: '03 Connect' },
  ],
};

export const WEEKLY_HOURS: WeeklyHourItem[] = [
  { day: 'Monday', hours: '09:00 am – 05:00 pm', open: true },
  { day: 'Tuesday', hours: '09:00 am – 05:00 pm', open: true },
  { day: 'Wednesday', hours: '09:00 am – 05:00 pm', open: true },
  { day: 'Thursday', hours: '09:00 am – 05:00 pm', open: true },
  { day: 'Friday', hours: '09:00 am – 05:00 pm', open: true },
  { day: 'Saturday', hours: 'Closed', open: false },
  { day: 'Sunday', hours: 'Closed', open: false },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does Olive & Vine make mental health care accessible?',
    answer:
      'We pair tranquil clinic suites with private online visits so busy workdays, travel, or traffic never stand between you and steady support. Simply message us via WhatsApp or the booking form to choose an open weekday slot.',
  },
  {
    question: 'Do you offer online telehealth sessions alongside in-person therapy?',
    answer:
      'Yes—you can meet face-to-face at the sanctuary or connect from home over encrypted video, switching seamlessly between formats whenever your weekly schedule shifts.',
  },
  {
    question: 'How is each service plan tailored to my individual needs?',
    answer:
      'Your opening conversation maps what feels heaviest right now, your preferred pacing, and realistic outcomes you want in daily life—so every follow-up builds directly on what works best for you.',
  },
  {
    question: 'Do I need to be in crisis to start psychotherapy?',
    answer:
      'Never. Many clients begin simply to sort through burnout, prepare for a life milestone, or understand relationship habits before exhaustion piles up.',
  },
  {
    question: 'What clinical experience and specialties do you bring?',
    answer:
      'Founded in 2009, the practice brings deep familiarity across adult anxiety, couples communication repair, family conflict, grief, and life-stage crossroads.',
  },
  {
    question: 'What therapeutic approaches are used during sessions?',
    answer:
      'Sessions combine talk-based cognitive reflection, solution-oriented goal mapping, and nervous-system grounding—paced gently so insights turn into real habits outside the room.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'ultimate-vision-mental-health',
    category: 'VISION',
    title:
      'Why Preventive Mental Health Care Deserves the Same Priority as an Annual Check-Up',
    date: 'DEC 06, 2026',
    readTime: '6 MIN READ',
    image: article01VisionImg,
    excerpt:
      'Preventive emotional check-ins help identify stress patterns early, widen emotional bandwidth, and keep burnout from escalating into crisis.',
    content: [
      'Most adults schedule routine dental cleanings, blood pressure checks, or annual physicals long before a medical emergency forces them into an urgent care clinic. Yet psychological strain is frequently endured in silence until sleep unravels or exhaustion sets in.',
      'Periodic mental health consultations function much like preventive medical screening. Persistent irritability, decision fatigue, emotional numbing, or recurring interpersonal friction often emerge weeks before criteria for an anxiety or depressive disorder are met.',
      'Evidence-based psychotherapy pairs a strong therapeutic alliance with structured interventions—such as Cognitive Behavioral Therapy (CBT), mindfulness-based strategies, and solution-focused goal setting—matched to each person’s values and readiness.',
      'Offering serene clinic suites alongside encrypted video visits lowers practical barriers across Malaysia, helping individuals sustain psychological resilience as an ordinary part of preventive health.',
    ],
  },
  {
    id: 'client-centered-evidence-based-approach',
    category: 'APPROACH',
    title: 'Inside Client-Centered & Evidence-Based Psychotherapy',
    date: 'DEC 05, 2026',
    readTime: '5 MIN READ',
    image: article02ClientCenteredImg,
    excerpt:
      'How collaborative therapeutic alliance works alongside structured psychological science to support meaningful behavioral change.',
    content: [
      'Lasting therapeutic progress rarely begins with rigid worksheets alone. Research consistently identifies a trusting therapeutic alliance—where clients feel listened to without judgment and paced appropriately—as central to meaningful change.',
      'Within that supportive partnership, cognitive reframing helps examine unhelpful thought appraisals, while solution-oriented mapping translates session insights into practical weekly choices.',
      'Whether working individually or with a household, uniting clinical rigor with genuine human attunement supports skills clients can carry forward outside sessions.',
    ],
  },
  {
    id: 'family-therapy-and-life-transitions',
    category: 'EXPERTISE',
    title: 'Guiding Households Through Uncharted Life Transitions',
    date: 'DEC 04, 2026',
    readTime: '5 MIN READ',
    image: article03TransitionsImg,
    excerpt:
      'Ways families and young adults stay anchored when bereavement, caregiving, relocation, or shifting household roles rearrange daily life.',
    content: [
      'Even welcome milestones—becoming parents, career transitions, or young adults leaving for university—can unsettle family routines and heighten unspoken stress around the table.',
      'Guided family psychotherapy since 2009 has demonstrated how structured dialogue slows defensive cycles so each generation receives balanced room to be heard clearly.',
      'With transparent boundaries and constructive repair habits, disorienting life chapters can gradually give way to steadier mutual understanding.',
    ],
  },
  {
    id: 'mindfulness-matters-emotional-regulation',
    category: 'MINDFULNESS',
    title: 'Mindfulness Matters: Cultivating Self-Awareness and Emotional Regulation',
    date: 'DEC 03, 2026',
    readTime: '3 MIN READ',
    image: article04MindfulnessImg,
    excerpt:
      'How somatic awareness and slow breathing widen your window of tolerance so you can respond thoughtfully under stress.',
    content: [
      'Before conscious reasoning catches up, tight shoulders, shallow breathing, and racing thoughts often signal heightened autonomic nervous system arousal.',
      'Mindfulness-based grounding trains non-judgmental attention to those early bodily cues—creating a deliberate pause between an acute stressor and your behavioral response.',
      'Practiced consistently over weeks, brief daily reset pauses support clearer workplace focus, calmer communication with loved ones, and steadier sleep.',
    ],
  },
  {
    id: 'couples-communication-safe-relationship',
    category: 'RELATIONAL',
    title: 'Breaking Stalemate Cycles in Couples Dialogue',
    date: 'DEC 02, 2026',
    readTime: '4 MIN READ',
    image: couplesArticleImg,
    excerpt:
      'Moving beyond repetitive scorekeeping so partners recognize the vulnerability beneath heated disagreements.',
    content: [
      'Under chronic fatigue, caring partners frequently slip into defending their perspective faster than they hear each other—turning logistical friction into painful emotional standoffs.',
      'Slowing reactive exchanges inside a neutral setting uncovers softer relational needs beneath frustration: wanting reassurance, fairness, and reliable connection.',
      'Structured turn-taking exercises and clear repair phrases equip partners to bring calmer listening back into busy weekday evenings.',
    ],
  },
  {
    id: 'telehealth-accessible-mental-health-care',
    category: 'TELEHEALTH',
    title: 'Bringing Evidence-Based Care Home Through Private Telepsychology',
    date: 'DEC 01, 2026',
    readTime: '4 MIN READ',
    image: sanctuaryArticleImg,
    excerpt:
      'How encrypted video consultations preserve continuity across commuting demands, caregiving duties, and full calendars.',
    content: [
      'Eliminating highway congestion and waiting-room logistics preserves emotional bandwidth before and after a demanding fifty-minute consultation.',
      'Research suggests structured video psychotherapy yields comparable therapeutic alliance and clinical outcomes to in-person care for many common concerns when conducted in a private space with proper clinical screening.',
      'Alternating between quiet clinic suites and encrypted video visits lets clients sustain steady therapeutic momentum even as weekly schedules shift.',
    ],
  },
];
