import article01VisionImg from '../assets/images/article_01_annual_vision.jpg';
import article02ClientCenteredImg from '../assets/images/article_02_client_centered.jpg';
import article03TransitionsImg from '../assets/images/article_03_transitions_mindfulness.jpg';
import article04MindfulnessImg from '../assets/images/article_04_mindfulness_matters.jpg';
import showcaseMindfulSessionImg from '../assets/images/articles_showcase_mindful_session.jpg';
import couplesImg from '../assets/images/therapy_couples_connection.jpg';
import familiesImg from '../assets/images/therapy_family_dialogue.jpg';
import individualsImg from '../assets/images/therapy_individual_trust.jpg';
import transitionsGroupImg from '../assets/images/therapy_life_transitions_group.jpg';
import approachReflectionImg from '../assets/images/approach_hero_reflection.jpg';
import approachCircleImg from '../assets/images/approach_hero_circle.jpg';
import approachExpressiveImg from '../assets/images/approach_hero_expressive.jpg';
import approachMethodologyImg from '../assets/images/approach_methodology_counseling.jpg';
import approachBottomImg from '../assets/images/approach_bottom_support.jpg';
import servicesCollabImg from '../assets/images/services_collaborative_session.jpg';
import faqConsultationImg from '../assets/images/faq_therapy_consultation.jpg';
import homeHeroSanctuaryImg from '../assets/images/home_hero_therapy_sanctuary.jpg';
import homeHeroWatercolorImg from '../assets/images/home_hero_watercolor_sanctuary.jpg';
import oliveBranchBannerImg from '../assets/images/olive_branch_banner.jpg';
import mindfulnessPracticeImg from '../assets/images/mindfulness_practice.webp';
import cbtSolutionImg from '../assets/images/cbt_solution.webp';
import lifeTransitionsImg from '../assets/images/life_transitions.webp';
import journey01Img from '../assets/images/journey_01_accessible.webp';
import journey02Img from '../assets/images/journey_02_relationship.webp';
import journey03Img from '../assets/images/journey_03_modalities.webp';
import journey04Img from '../assets/images/journey_04_vision.webp';
import type { ArticleItem } from '../types/site';

export interface EditorialCardStep {
  number: string;
  caption: string;
  image: string;
}

export interface EditorialSubColumn {
  heading: string;
  text: string;
}

export interface ArticleEditorialSpread {
  publicationLabel: string;
  heroIntro: string;
  heroImage: string;
  spotlight: {
    heading: string;
    body: string;
    expandedDetail: string;
    steps: [
      EditorialCardStep,
      EditorialCardStep,
      EditorialCardStep,
      EditorialCardStep,
    ];
  };
  panorama: {
    heading: string;
    image: string;
    columns: [EditorialSubColumn, EditorialSubColumn, EditorialSubColumn];
  };
  deepDive: {
    heading: string;
    body: string;
    expandedDetail: string;
    primaryImage: string;
    insetImage: string;
  };
  closing: {
    heading: string;
    body: string;
    ctaLabel: string;
    twinImages: [string, string];
    footerPromptHeading: string;
    footerPromptText: string;
  };
}

const SPREAD_BY_ID: Record<string, ArticleEditorialSpread> = {
  'ultimate-vision-mental-health': {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro:
      'Treating psychological care strictly as a crisis measure places unnecessary strain on individuals and families. Preventive, evidence-based psychotherapy helps strengthen coping capacity and notice stress patterns long before burnout escalates.',
    heroImage: article01VisionImg,
    spotlight: {
      heading: 'Reframing Mental Health Screening as Routine Prevention',
      body: 'Psychological health moves along a continuum just like physical health. Persistent irritability, decision fatigue, emotional numbing, or recurring friction at home frequently emerge weeks or months before criteria for a clinical anxiety or depressive disorder are met.',
      expandedDetail:
        'Replacing silence with routine emotional check-ins turns stigma into proactive self-stewardship—opening access to brief, collaborative support while interventions are most manageable, across both clinic suites and encrypted telepsychology.',
      steps: [
        {
          number: '01',
          caption: 'Watch early signs like persistent fatigue or sleep disruption.',
          image: journey01Img,
        },
        {
          number: '02',
          caption: 'Check in proactively around caregiving, grief, or career shifts.',
          image: showcaseMindfulSessionImg,
        },
        {
          number: '03',
          caption: 'Use encrypted video visits alongside clinic rooms when life gets full.',
          image: servicesCollabImg,
        },
        {
          number: '04',
          caption: 'Build preventive habits with structured psychological guidance.',
          image: journey04Img,
        },
      ],
    },
    panorama: {
      heading: 'Evidence-Based Care Built Around Relationship & Structure',
      image: homeHeroWatercolorImg,
      columns: [
        {
          heading: 'Cognitive Behavioral Care',
          text: 'CBT helps clients examine unhelpful thought appraisals—such as catastrophizing—and test balanced perspectives for greater emotional flexibility.',
        },
        {
          heading: 'Mindful Regulation',
          text: 'Attentive breathwork and body awareness interrupt reactive stress loops and support healthier autonomic nervous system regulation.',
        },
        {
          heading: 'Accessible Telepsychology',
          text: 'Research shows structured video sessions yield comparable alliance and outcomes for common concerns when held in a private setting.',
        },
      ],
    },
    deepDive: {
      heading: 'Cultivating Everyday Psychological Resilience',
      body: 'Preventive care does not aim to erase stress or enforce constant positivity. Instead, structured therapy widens your window of tolerance so difficulty, change, and interpersonal conflict feel manageable rather than overwhelming.',
      expandedDetail:
        'Combining solution-focused goal setting with systemic family dialogue translates insight into sustainable routines—such as clearer personal boundaries, calmer conflict repair, and brief daily grounding pauses.',
      primaryImage: faqConsultationImg,
      insetImage: approachReflectionImg,
    },
    closing: {
      heading: 'Begin a preventive check-in',
      body: 'You do not need to wait for an acute breakdown to consult a licensed psychotherapist. Checking in during calmer weeks builds reliable emotional anchors ahead of life’s transitions.',
      ctaLabel: 'Book Consultation',
      twinImages: [mindfulnessPracticeImg, oliveBranchBannerImg],
      footerPromptHeading: 'Ready to prioritize preventive mental wellness?',
      footerPromptText:
        'Confidential 1-on-1, partner, and family consultations guided by APA-informed clinical standards.',
    },
  },

  'client-centered-evidence-based-approach': {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro:
      'Effective therapy begins when clinical rigor meets genuine human safety—where every goal, pace, and insight is shaped around your lived experience.',
    heroImage: article02ClientCenteredImg,
    spotlight: {
      heading: 'Collaborative Care Alliance',
      body: 'Rather than imposing a one-size-fits-all script, client-centered therapy treats you as the expert on your own life, pairing empathic listening with structured cognitive and solution-focused strategies.',
      expandedDetail:
        'Research consistently shows that a trusting therapeutic relationship is one of the strongest predictors of lasting emotional recovery and meaningful behavioural change.',
      steps: [
        {
          number: '01',
          caption: 'Psychological safety as the bedrock for open, honest dialogue.',
          image: individualsImg,
        },
        {
          number: '02',
          caption: 'Shared goal-setting anchored in your personal priorities.',
          image: cbtSolutionImg,
        },
        {
          number: '03',
          caption: 'Cognitive clarity for reframing recurring unhelpful thoughts.',
          image: journey03Img,
        },
        {
          number: '04',
          caption: 'Solution-focused momentum toward tangible daily shifts.',
          image: approachCircleImg,
        },
      ],
    },
    panorama: {
      heading: 'Integrating CBT, Mindfulness & Solution-Focused Care',
      image: approachBottomImg,
      columns: [
        {
          heading: 'Client-Centered',
          text: 'Sessions move at a sustainable rhythm rooted in non-judgmental acceptance, trust, and authentic mutual respect.',
        },
        {
          heading: 'Cognitive Tools',
          text: 'Evidence-based CBT equips you to notice automatic stress narratives and replace them with balanced, calm perspectives.',
        },
        {
          heading: 'Solution-Focused',
          text: 'Practical steps clarify existing strengths so you leave sessions with actionable clarity for relationships and daily decisions.',
        },
      ],
    },
    deepDive: {
      heading: 'Fitted to Your Real World',
      body: 'Insights inside the therapy room only matter when they support how you breathe, listen, and show up outside it. Every method is adapted to fit your values, family dynamics, and cultural context.',
      expandedDetail:
        'Over time, collaborative check-ins allow us to refine techniques together—blending reflective emotional processing with structured skill-building.',
      primaryImage: servicesCollabImg,
      insetImage: approachExpressiveImg,
    },
    closing: {
      heading: 'How a first session feels',
      body: 'An opening conversation simply explores what feels heavy right now and what steadier ground would look like for you, with zero pressure or rigid assumptions.',
      ctaLabel: 'Schedule First Visit',
      twinImages: [journey02Img, mindfulnessPracticeImg],
      footerPromptHeading: 'Looking for therapy tailored around your goals?',
      footerPromptText:
        'Explore evidence-based psychotherapy in a respectful, collaborative setting designed around your real life.',
    },
  },

  'family-therapy-and-life-transitions': {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro:
      'Major milestones—new parenthood, relocation, grief, or shifting family roles—test even strong bonds. Grounded clinical support helps households bend without breaking.',
    heroImage: article03TransitionsImg,
    spotlight: {
      heading: 'Guiding Families Through Change',
      body: 'Decades of relational practice show how structured family conversations create breathing room where every voice is respected and transitions turn into shared growth chapters.',
      expandedDetail:
        'When families navigate stressful seasons together with guided emotional regulation, conflict gives way to deeper listening and clearer mutual boundaries.',
      steps: [
        {
          number: '01',
          caption: 'Safe, balanced space where every generation feels heard.',
          image: familiesImg,
        },
        {
          number: '02',
          caption: 'Naming unspoken pressures beneath recurring household tension.',
          image: transitionsGroupImg,
        },
        {
          number: '03',
          caption: 'Mindful regulation tools for calmer difficult conversations.',
          image: lifeTransitionsImg,
        },
        {
          number: '04',
          caption: 'Rebuilding shared routines through major life shifts.',
          image: couplesImg,
        },
      ],
    },
    panorama: {
      heading: 'Steady Anchors for Changing Seasons Together',
      image: homeHeroSanctuaryImg,
      columns: [
        {
          heading: 'Role Shifts',
          text: 'Clarify evolving responsibilities across parenting, caregiving, or blended family chapters without silent resentment building.',
        },
        {
          heading: 'Emotional Regulation',
          text: 'Slow heated exchanges using mindfulness awareness so family members respond from care rather than exhaustion.',
        },
        {
          heading: 'Lasting Bonds',
          text: 'Strengthen empathy and repair patterns that keep relationships resilient long after a transition settles.',
        },
      ],
    },
    deepDive: {
      heading: 'Mindfulness Inside Family Dynamics',
      body: 'Transitions often stir invisible grief alongside excitement. Weaving mindfulness into family dialogue teaches partners, parents, and young adults to pause before reacting in moments of overload.',
      expandedDetail:
        'Simple grounding habits practiced together make home feel less overwhelming and more restorative.',
      primaryImage: servicesCollabImg,
      insetImage: approachReflectionImg,
    },
    closing: {
      heading: 'Reaching out during change',
      body: 'Inviting an experienced clinician into a busy transition helps families replace circular arguments with clearer care, steadier rhythms, and honest connection.',
      ctaLabel: 'Book Family Session',
      twinImages: [journey02Img, oliveBranchBannerImg],
      footerPromptHeading: 'Navigating a family milestone or transition?',
      footerPromptText:
        'Steady multi-generational guidance helping partners, parents, and adults communicate through household change.',
    },
  },

  'mindfulness-matters-emotional-regulation': {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro:
      'Between stimulus and response lies a quiet breath—a learned awareness that turns overwhelming emotional spirals into thoughtful, self-compassionate choices.',
    heroImage: article04MindfulnessImg,
    spotlight: {
      heading: 'Responding Instead of Reacting',
      body: 'Mindfulness-based cognitive interventions move beyond generic relaxation tips by training sustained, non-judgmental awareness of physiological stress cues, ruminative loops, and self-criticism in real time.',
      expandedDetail:
        'Paired with CBT and solution-focused planning, mindful attention builds steady emotional bandwidth even when external responsibilities stay demanding.',
      steps: [
        {
          number: '01',
          caption: 'Catch stress signals in the body before overwhelm peaks.',
          image: mindfulnessPracticeImg,
        },
        {
          number: '02',
          caption: 'Observe racing thoughts with curiosity rather than self-blame.',
          image: approachReflectionImg,
        },
        {
          number: '03',
          caption: 'Unwind rapid heart rates and shallow chest breathing step by step.',
          image: showcaseMindfulSessionImg,
        },
        {
          number: '04',
          caption: 'Respond with balanced clarity during tough moments.',
          image: journey03Img,
        },
      ],
    },
    panorama: {
      heading: 'Awareness, Regulation & Daily Calm',
      image: approachCircleImg,
      columns: [
        {
          heading: 'Present Anchoring',
          text: 'Interrupt endless what-if spirals by gently returning focus to breath, posture, and immediate sensory reality.',
        },
        {
          heading: 'Gentle Distance',
          text: 'Learn to treat passing emotions as temporary weather rather than permanent verdicts about your worth or future.',
        },
        {
          heading: 'Integrated Calm',
          text: 'Embed three-minute reset habits between meetings, commutes, and bedtime so balance becomes second nature.',
        },
      ],
    },
    deepDive: {
      heading: 'Mindfulness + Evidence-Based Care',
      body: 'When mindful noticing works alongside cognitive restructuring, clients gain both inner steadiness and clear practical agency—recognizing patterns early and shifting gently.',
      expandedDetail:
        'Each practice is adapted realistically around busy schedules so calming techniques feel natural rather than like another chore on your list.',
      primaryImage: approachExpressiveImg,
      insetImage: faqConsultationImg,
    },
    closing: {
      heading: 'Building a daily pause habit',
      body: 'Emotional regulation grows through small, consistent pauses rather than hour-long retreats. Learning guided practices with a therapist speeds up that gentle shift.',
      ctaLabel: 'Start Mindfulness Care',
      twinImages: [homeHeroWatercolorImg, cbtSolutionImg],
      footerPromptHeading: 'Want calmer focus amidst life demands?',
      footerPromptText:
        'Mindfulness-informed psychotherapy combining clinical expertise with gentle, sustainable emotional awareness.',
    },
  },

  'couples-communication-safe-relationship': {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro:
      'True relational repair rarely comes from winning debates—it grows when both partners feel safe enough to set down armor and listen underneath the words.',
    heroImage: couplesImg,
    spotlight: {
      heading: 'Restoring Emotional Safety Together',
      body: 'When busy routines accumulate minor hurts, couples can slip into predictable pursue-withdraw cycles. Collaborative therapy maps those patterns calmly so partners act as allies again.',
      expandedDetail:
        'With balanced clinical neutrality, sessions give both voices equal room to articulate needs, expectations, and hopes without fear of escalation.',
      steps: [
        {
          number: '01',
          caption: 'Slow down circular arguments to uncover core unmet needs.',
          image: journey02Img,
        },
        {
          number: '02',
          caption: 'Replace criticism with clear, vulnerable requests.',
          image: article02ClientCenteredImg,
        },
        {
          number: '03',
          caption: 'Align shared goals across work, family, and trust.',
          image: servicesCollabImg,
        },
        {
          number: '04',
          caption: 'Practice small daily rituals of attentiveness and repair.',
          image: article03TransitionsImg,
        },
      ],
    },
    panorama: {
      heading: 'Shared Trust, Listening & Practical Repair',
      image: homeHeroSanctuaryImg,
      columns: [
        {
          heading: 'Active Empathy',
          text: 'Shift from preparing counter-arguments to understanding what a disagreement truly represents for your partner.',
        },
        {
          heading: 'Fair Boundaries',
          text: 'Navigate differing backgrounds, parenting styles, and personal bandwidth with mutual transparency and fairness.',
        },
        {
          heading: 'Lasting Repair',
          text: 'Leave sessions with concrete phrases and pause cues you can actually rely on when stress spikes at home.',
        },
      ],
    },
    deepDive: {
      heading: 'Collaborative Tools Outside the Room',
      body: 'Pairing solution-focused strategies with cognitive insight turns broad wishes like "communicate better" into observable weekly habits partners can celebrate together.',
      expandedDetail:
        'Whether strengthening a healthy partnership or working through lingering strain, structured clinical support accelerates mutual trust.',
      primaryImage: approachBottomImg,
      insetImage: individualsImg,
    },
    closing: {
      heading: 'When couples seek support',
      body: 'Many resilient couples check in well before distress feels overwhelming—treating relationship care as an ongoing investment in shared peace.',
      ctaLabel: 'Book Couples Consult',
      twinImages: [familiesImg, journey04Img],
      footerPromptHeading: 'Looking to deepen understanding together?',
      footerPromptText:
        'Balanced, compassionate couples and family counseling grounded in clarity, warmth, and clinical evidence.',
    },
  },

  'telehealth-accessible-mental-health-care': {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro:
      'Support should never depend on traffic, clinic distance, or rigid hours. Secure telehealth brings full-strength care directly into private spaces at home.',
    heroImage: transitionsGroupImg,
    spotlight: {
      heading: 'Dedicated Care Anywhere You Are',
      body: 'Encrypted online psychotherapy preserves the same attentive pace, clinical confidentiality, and personalized care plan as an in-person consultation—while fitting gracefully into real schedules.',
      expandedDetail:
        'From busy parents to working professionals across Malaysia, virtual sessions remove commute friction so continuity of care never breaks.',
      steps: [
        {
          number: '01',
          caption: 'Connect reliably from your own private, comfortable space.',
          image: homeHeroWatercolorImg,
        },
        {
          number: '02',
          caption: 'Zero commute fatigue before or after tender emotional work.',
          image: article01VisionImg,
        },
        {
          number: '03',
          caption: 'Consistent weekly cadence even during busy work seasons.',
          image: individualsImg,
        },
        {
          number: '04',
          caption: 'Seamless hybrid flexibility between clinic and telehealth.',
          image: showcaseMindfulSessionImg,
        },
      ],
    },
    panorama: {
      heading: 'Private, Flexible & Evidence-Based Online Care',
      image: homeHeroSanctuaryImg,
      columns: [
        {
          heading: 'Discreet Privacy',
          text: 'Private sessions from home remove waiting-room barriers and make prioritizing emotional wellness effortless and confidential.',
        },
        {
          heading: 'Full Modalities',
          text: 'CBT, mindfulness coaching, solution-focused care, and couples dialogue translate seamlessly to guided video sessions.',
        },
        {
          heading: 'Steady Continuity',
          text: 'Travel or tight deadlines no longer disrupt hard-won therapeutic momentum across weeks and months.',
        },
      ],
    },
    deepDive: {
      heading: 'Human Warmth Through Every Screen',
      body: 'Great teletherapy feels deeply personal—rooted in attentive presence, pacing cues, and shared digital exercises tailored to keep your reflections practical between sessions.',
      expandedDetail:
        'Our goal stays consistent whether on screen or across a consultation room: accessible, judgment-free support built around your well-being.',
      primaryImage: journey01Img,
      insetImage: cbtSolutionImg,
    },
    closing: {
      heading: 'Preparing a quiet space',
      body: 'All you need is a reliable internet connection, a quiet corner for fifty uninterrupted minutes, and a cup of tea while we take the next step together.',
      ctaLabel: 'Book Online Session',
      twinImages: [oliveBranchBannerImg, journey03Img],
      footerPromptHeading: 'Prefer care from the comfort of home?',
      footerPromptText:
        'Flexible in-person and secure online psychotherapy sessions designed around accessibility and calm.',
    },
  },
};

export function getArticleEditorialSpread(article: ArticleItem): ArticleEditorialSpread {
  if (SPREAD_BY_ID[article.id]) {
    return SPREAD_BY_ID[article.id];
  }

  return {
    publicationLabel: 'OLIVE & VINE JOURNAL',
    heroIntro: article.excerpt,
    heroImage: article.image,
    spotlight: {
      heading: 'Core Clinical Perspective',
      body: article.content[0] ?? article.excerpt,
      expandedDetail: article.content[1] ?? article.excerpt,
      steps: [
        {
          number: '01',
          caption: 'Attentive listening centered on your personal goals.',
          image: individualsImg,
        },
        {
          number: '02',
          caption: 'Structured therapy paced carefully around your comfort.',
          image: article02ClientCenteredImg,
        },
        {
          number: '03',
          caption: 'Grounded breathing habits supporting calmer stress recovery.',
          image: mindfulnessPracticeImg,
        },
        {
          number: '04',
          caption: 'Sustainable routines carrying clarity into ordinary weekdays.',
          image: journey04Img,
        },
      ],
    },
    panorama: {
      heading: 'Foundations of Balanced Well-Being',
      image: homeHeroSanctuaryImg,
      columns: [
        {
          heading: 'Private Setting',
          text: 'Every conversation begins with genuine warmth, strict privacy, and deep respect for your boundaries.',
        },
        {
          heading: 'Tested Methods',
          text: 'Proven psychological methods adapted thoughtfully for adults, partners, and families.',
        },
        {
          heading: 'Lasting Carryover',
          text: 'Actionable takeaways that foster calmer reactions long after each appointment wraps up.',
        },
      ],
    },
    deepDive: {
      heading: 'Guided Clinical Application',
      body: article.content[2] ?? article.content[0] ?? article.excerpt,
      expandedDetail: article.content[article.content.length - 1] ?? article.excerpt,
      primaryImage: approachMethodologyImg,
      insetImage: approachReflectionImg,
    },
    closing: {
      heading: 'Moving forward with support',
      body: article.excerpt,
      ctaLabel: 'Book Consultation',
      twinImages: [oliveBranchBannerImg, journey02Img],
      footerPromptHeading: 'Ready to explore support?',
      footerPromptText:
        'Reach out to our intake team for confidential suite or online consultations.',
    },
  };
}
