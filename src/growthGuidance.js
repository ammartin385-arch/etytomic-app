import {beatitudeScriptures, SCRIPTURE_TRANSLATION} from '../packages/etytomic-shared/scripture.js';

export const beatitudeGuidanceProfiles = {
  "Poor in spirit": {
    scriptureReference: "Matthew 5:3",
    scripture: beatitudeScriptures["Poor in spirit"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "This begins with dependence. It is the posture of admitting need instead of trying to force strength or prove control.",
    whyThisTheme:
      "When connection to God is weak, the rest of the structure can still look active while losing its source of order.",
    beginnerHint:
      "Start by asking where you are carrying something without God. The goal is not to perform better, but to return to the center.",
    reflectionTone: "dependent and honest",
    growthDirection:
      "Return to God before trying to force clarity. Begin with prayer, stillness, and a willingness to receive direction.",
    action: "Set aside five quiet minutes to pray and name what you are carrying.",
    promptCategory: "Prayer/reflection",
  },
  "Those who mourn": {
    scriptureReference: "Matthew 5:4",
    scripture: beatitudeScriptures["Those who mourn"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "This is honest sorrow over what is broken, hidden, or misaligned. It makes room for comfort because it stops pretending.",
    whyThisTheme:
      "When emotional steadiness is strained, growth often begins by naming what is actually happening before reacting to it.",
    beginnerHint:
      "Ask what you have been rushing past, minimizing, or carrying alone. Bring it into prayer without dressing it up.",
    reflectionTone: "honest and gentle",
    growthDirection:
      "Let what is unsettled come into the light. Honest grief can become a doorway to steadiness and comfort.",
    action: "Name one burden honestly before God instead of pushing it away.",
    promptCategory: "What am I noticing?",
  },
  Meekness: {
    scriptureReference: "Matthew 5:5",
    scripture: beatitudeScriptures["Meekness"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "Meekness is strength under God. It is not passivity. It is choosing surrender over control, reaction, or self-protection.",
    whyThisTheme:
      "When surrender, humility, or self-control is the growth edge, the issue is often not effort, but who is governing the response.",
    beginnerHint:
      "Watch the moment you want to control the outcome. That moment is often where surrender begins.",
    reflectionTone: "surrendered and steady",
    growthDirection:
      "Practice strength under God rather than control through reaction. Let steadiness lead the response.",
    action: "Pause before reacting and choose a surrendered response.",
    promptCategory: "Prayer/reflection",
  },
  "Hunger and thirst for righteousness": {
    scriptureReference: "Matthew 5:6",
    scripture: beatitudeScriptures["Hunger and thirst for righteousness"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "This is desire pointed toward what is right. It moves beyond wanting relief and begins wanting alignment with God.",
    whyThisTheme:
      "When discipline, physical stewardship, conviction, or right action needs growth, desire must become obedient movement.",
    beginnerHint:
      "Ask what right action is already clear. Growth usually begins with the next faithful step, not the whole future plan.",
    reflectionTone: "clear and action-oriented",
    growthDirection:
      "Let the next right action become simple and visible. Alignment strengthens when conviction becomes obedience.",
    action: "Choose one right action today and complete it without delay.",
    promptCategory: "Small action for growth",
  },
  Merciful: {
    scriptureReference: "Matthew 5:7",
    scripture: beatitudeScriptures["Merciful"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "Mercy keeps truth from becoming harsh and keeps compassion from becoming avoidance. It is love moving with clarity.",
    whyThisTheme:
      "When relational resistance is present, mercy helps reduce resentment, comparison, and unnecessary division.",
    beginnerHint:
      "Ask where you are withholding patience, forgiveness, or generosity while still staying truthful.",
    reflectionTone: "patient and generous",
    growthDirection:
      "Let mercy shape the next response. Alignment deepens when truth and compassion move together.",
    action: "Choose patience in one interaction today.",
    promptCategory: "Where is resistance showing up?",
  },
  "Pure in heart": {
    scriptureReference: "Matthew 5:8",
    scripture: beatitudeScriptures["Pure in heart"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "Purity of heart is undivided attention. It asks what is shaping thought, desire, identity, and motive beneath the surface.",
    whyThisTheme:
      "When thought life or identity is the growth edge, clarity comes from bringing the inner life back into truth.",
    beginnerHint:
      "Ask what has been dividing your attention or shaping your identity more than God’s truth.",
    reflectionTone: "clear and inwardly honest",
    growthDirection:
      "Notice what is dividing attention or clouding truth. Growth begins with inward honesty before outward change.",
    action: "Name one distraction or divided motive and bring it back to truth.",
    promptCategory: "What am I noticing?",
  },
  Peacemakers: {
    scriptureReference: "Matthew 5:9",
    scripture: beatitudeScriptures["Peacemakers"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "Peacemaking is not avoiding tension. It is moving toward wholeness with truth, humility, and courage.",
    whyThisTheme:
      "When relationships are the growth area, alignment is practiced through the way you respond to tension and people.",
    beginnerHint:
      "Ask where peace requires a faithful response, a truthful conversation, forgiveness, or wise distance.",
    reflectionTone: "steady and reconciling",
    growthDirection:
      "Move toward peace without avoiding truth. Reduce unnecessary tension through calm, faithful action.",
    action: "Take one calm step toward peace in a relationship or responsibility.",
    promptCategory: "Beatitude reflection",
  },
  "Perseverance under resistance": {
    scriptureReference: "Matthew 5:10-12",
    scripture:
      beatitudeScriptures["Perseverance under resistance"].text,
    scriptureTranslation: SCRIPTURE_TRANSLATION,
    meaning:
      "This theme names endurance when doing what is right costs something. It teaches faithful continuation under pressure.",
    whyThisTheme:
      "When resistance is high, growth is not about shame. It is about returning to the light and taking the next faithful step.",
    beginnerHint:
      "Ask where resistance has been loudest and what faithful step is still available today.",
    reflectionTone: "grounded and resilient",
    growthDirection:
      "Begin again without shame. Resistance is not identity. It shows where faithful attention is needed.",
    action: "Take one faithful step in the area that feels most resisted.",
    promptCategory: "Today’s next step",
  },
};

export const subcategoryBeatitudeMap = {
  "Connection to God": "Poor in spirit",
  Conviction: "Perseverance under resistance",
  "Desire for Righteousness": "Hunger and thirst for righteousness",
  Surrender: "Meekness",
  "Thought Life": "Pure in heart",
  "Emotional Stability": "Those who mourn",
  "Identity and Humility": "Meekness",
  Relationships: "Peacemakers",
  "Physical Health": "Hunger and thirst for righteousness",
  Discipline: "Hunger and thirst for righteousness",
  "Self-Control": "Meekness",
};

const categoryFallbackThemes = {
  spirit: "Poor in spirit",
  soul: "Pure in heart",
  body: "Hunger and thirst for righteousness",
};

const labels = {
  spirit: "Spirit",
  soul: "Soul",
  body: "Body",
};

const nextSteps = {
  spirit: "Set aside five quiet minutes to pray, read Scripture, or return your attention to God.",
  soul: "Pause today and name one thought or emotion that needs to be brought back to truth.",
  body: "Choose one small action today and follow through on it.",
};

export const THOUGHT_LIFE_PROFILE_VERSION = 1;

export const thoughtLifeGuidanceProfiles = {
  default: {
    focus: "A Mind Becoming Steady in Truth",
    pattern: "Familiar assumptions or reactions shaping interpretation before truth is received",
    scripture: "Romans 12:2; Philippians 4:8",
    scriptureMeaning:
      "Renewal is the gradual formation of a mind that increasingly recognizes, receives, and returns to truth.",
    growthReason:
      "Steadiness grows as truth becomes a repeated place of return across mixed or changing thought patterns.",
    beginnerHint:
      "Choose one truth from the passages and notice how it reshapes the way you interpret the day.",
    scriptureQuestion:
      "What pattern of thinking most needs to be reshaped by what is true?",
    watch:
      "Allowing familiar assumptions or reactions to shape interpretation without pausing for truth.",
    step:
      "Choose one truth from Scripture and return to it at three points today: morning, midday, and evening.",
    prompt:
      "How have my familiar assumptions shaped the way I interpreted today?",
  },
  trust_instead_of_anxiety: {
    focus: "Trust Instead of Anxiety",
    pattern: "Fear rehearsing possible outcomes before truth has the final word",
    scripture: "Philippians 4:6-8; Isaiah 26:3",
    scriptureMeaning:
      "Scripture invites anxious thoughts into prayer and returns attention to what is true. Peace grows as the mind learns to rest in God's character rather than repeatedly carrying every possible outcome.",
    growthReason:
      "Trust becomes steadier when fear is named honestly and redirected toward prayer, truth, and God's faithful care.",
    beginnerHint:
      "Read the passages slowly and notice the movement from anxious rehearsal toward prayer, truth, and a mind stayed on God.",
    scriptureQuestion:
      "What outcome am I rehearsing, and what truth about God can hold my attention instead?",
    watch:
      "Repeatedly imagining what could go wrong or treating uncertainty as if it were already a conclusion.",
    step:
      "Turn one anxious thought into a specific prayer, then name one true and trustworthy thing to hold in mind.",
    prompt: "What am I carrying in my thoughts that I can bring to God in prayer?",
  },
  taking_thoughts_captive: {
    focus: "Taking Thoughts Captive",
    pattern: "A recurring thought gaining influence because it has not been examined",
    scripture: "2 Corinthians 10:5; Colossians 3:2",
    scriptureMeaning:
      "Scripture teaches that thoughts can be examined and brought under Christ rather than accepted automatically. Setting the mind on what is above gives direction without denying what is difficult.",
    growthReason:
      "A thought loses some of its power when it is named, tested by truth, and no longer allowed to direct the next response unchallenged.",
    beginnerHint:
      "Choose one recurring thought and ask whether it agrees with the character and truth of Christ.",
    scriptureQuestion: "What thought has been directing me without first being tested by truth?",
    watch:
      "Treating a repeated thought as authoritative simply because it feels familiar or urgent.",
    step:
      "Write down one recurring thought, test it against Scripture, and replace it with one truthful response.",
    prompt: "Which thought needs to be brought under the truth of Christ today?",
  },
  mental_distraction: {
    focus: "Returning Attention to What Is True",
    pattern: "Scattered attention making it difficult to remain with what is true and life-giving",
    scripture: "Colossians 3:2; Philippians 4:8",
    scriptureMeaning:
      "Scripture gives the mind a direction. Returning attention to what is true, honorable, and centered on Christ is a gentle repeated practice, not a demand for perfect concentration.",
    growthReason:
      "Clarity grows when attention is deliberately returned instead of being carried by every interruption, negative loop, or competing input.",
    beginnerHint:
      "Notice one source of mental noise and use the passages as a simple place to return your attention.",
    scriptureQuestion:
      "What is repeatedly scattering my attention, and what deserves my focus instead?",
    watch:
      "Moving rapidly between inputs, losing the thread of what matters, or feeding mental noise when quiet attention is needed.",
    step:
      "Remove one distraction for ten minutes and give that time to one true, worthwhile focus.",
    prompt: "Where does my attention keep going, and what would help me return it to truth?",
  },
  comparison_or_performance: {
    focus: "Freedom from Comparison",
    pattern: "Attention becoming preoccupied with another person's path, pace, or progress",
    scripture: "Galatians 6:4-5; John 21:21-22",
    scriptureMeaning:
      "Scripture redirects comparison toward honest attention to your own faithful work. Jesus calls each person to follow Him rather than allowing another person's path to define the next response.",
    growthReason:
      "Freedom grows when another person's progress can be noticed without becoming the measure or direction of your own life.",
    beginnerHint:
      "Notice whose path repeatedly captures your attention, then return to the responsibility and grace God has placed before you.",
    scriptureQuestion:
      "Whose path am I watching so closely that I am losing attention to my own faithful work?",
    watch:
      "Mentally ranking progress, repeatedly checking another person's path, or allowing their pace to define your direction.",
    step:
      "Abstain from one comparison trigger today, bless the other person's path, and return to one responsibility God has given you.",
    prompt:
      "What becomes possible when I stop monitoring another person's path and faithfully tend my own?",
  },
};

export function selectThoughtLifeGuidanceProfile(answers, subResults) {
  if (subResults?.lowest?.name !== "Thought Life") return null;

  const values = [0, 1, 2, 3].map((index) => Number(answers?.[`4-${index}`]));
  let profileKey = "default";

  if (values.every(Number.isFinite)) {
    const [truthGrounding, refocusing, mentalClarity, thoughtDirection] = values;
    const distractionAverage = (refocusing + mentalClarity) / 2;
    const directionAverage = (truthGrounding + thoughtDirection) / 2;

    if (
      truthGrounding <= 5 &&
      thoughtDirection <= 5 &&
      distractionAverage >= directionAverage + 1.5
    ) {
      profileKey = "comparison_or_performance";
    } else if (
      refocusing <= 5 &&
      mentalClarity <= 5 &&
      distractionAverage <= directionAverage - 1
    ) {
      profileKey = "mental_distraction";
    } else if (
      truthGrounding <= 4 &&
      truthGrounding <= Math.min(refocusing, mentalClarity, thoughtDirection) - 1
    ) {
      profileKey = "trust_instead_of_anxiety";
    } else if (
      thoughtDirection <= 4 &&
      thoughtDirection <= Math.min(truthGrounding, refocusing, mentalClarity) - 1
    ) {
      profileKey = "taking_thoughts_captive";
    }
  }

  return {
    selectedSubscore: "Thought Life",
    profileKey,
    profileVersion: THOUGHT_LIFE_PROFILE_VERSION,
    guidance: thoughtLifeGuidanceProfiles[profileKey] || thoughtLifeGuidanceProfiles.default,
  };
}

export function resolveStoredThoughtLifeGuidanceProfile(result) {
  if (
    result?.selectedSubscore !== "Thought Life" ||
    Number(result?.profileVersion) !== THOUGHT_LIFE_PROFILE_VERSION
  ) {
    return null;
  }

  const profile = thoughtLifeGuidanceProfiles[result.profileKey];
  return profile
    ? {
        selectedSubscore: "Thought Life",
        profileKey: result.profileKey,
        profileVersion: THOUGHT_LIFE_PROFILE_VERSION,
        guidance: profile,
      }
    : null;
}

export const IDENTITY_HUMILITY_PROFILE_VERSION = 1;

export const identityHumilityGuidanceProfiles = {
  default: {
    focus: "Secure Identity, Humble Posture",
    pattern: "Protecting identity through comparison, image management, or resistance to truth",
    scripture: "Colossians 3:3, 12; Philippians 2:3-5",
    scriptureMeaning:
      "Identity received in Christ creates freedom to be teachable, honest, and humble without losing a secure sense of worth.",
    growthReason:
      "Security and humility grow together when worth is received from Christ rather than protected through image, comparison, or defensiveness.",
    beginnerHint:
      "Name one truth about who you are in Christ, then ask how that security could make honesty or teachability safer today.",
    scriptureQuestion:
      "Where would remembering who I am in Christ help me become more honest, teachable, or free today?",
    watch:
      "Protecting identity through comparison, image management, defensiveness, or resistance to correction.",
    step:
      "Write down one truth about your identity in Christ, then practice one humble response in an interaction today.",
    prompt:
      "Where would remembering who I am in Christ help me become more honest, teachable, or free today?",
  },
  approval_seeking: {
    focus: "Freedom from Approval Seeking",
    pattern:
      "Allowing other people's approval to carry more weight than identity received from God",
    scripture: "Galatians 1:10; Colossians 3:12",
    scriptureMeaning:
      "Scripture frees identity from the exhausting work of pleasing everyone. In Christ, you are invited to live from what God has given and to put on compassion, kindness, humility, gentleness, and patience.",
    growthReason:
      "Steadiness grows when approval becomes something you can appreciate without making it the source of your worth or direction.",
    beginnerHint:
      "Ask whose approval feels necessary for you to feel secure, and bring that need honestly before God.",
    scriptureQuestion:
      "Whose approval am I depending on to feel secure or worthwhile?",
    watch:
      "Changing direction to avoid disapproval, overreading reactions, or measuring worth by how others respond.",
    step:
      "Make one faithful choice today from conviction rather than from the need to manage another person's opinion.",
    prompt:
      "Where can I receive my identity from God instead of asking another person to establish it?",
  },
  pride_or_self_reliance: {
    focus: "Humility and Dependence",
    pattern:
      "Self-protection making correction, dependence, or admitting wrong feel unsafe",
    scripture: "James 4:6; Philippians 2:3-5",
    scriptureMeaning:
      "God gives grace to the humble. Christlike humility does not erase strength; it releases the need to defend position, manage appearance, or carry everything alone.",
    growthReason:
      "Growth becomes possible when correction can be received as light and dependence can be practiced without shame.",
    beginnerHint:
      "Notice where defensiveness rises. That moment may be an invitation to listen, receive grace, and loosen your grip.",
    scriptureQuestion:
      "Where am I protecting myself from correction or resisting the grace of dependence?",
    watch:
      "Explaining quickly, resisting help, needing the final word, or treating correction as a threat to worth.",
    step:
      "Receive one piece of correction or help without immediately defending yourself, then pray over what is true in it.",
    prompt:
      "What might humility allow me to receive today that self-protection keeps pushing away?",
  },
  shame_or_self_condemnation: {
    focus: "No Condemnation in Christ",
    pattern:
      "Mistakes or correction becoming a verdict about identity instead of an invitation to grace and growth",
    scripture: "Romans 8:1; 2 Corinthians 5:17",
    scriptureMeaning:
      "In Christ, conviction does not end in condemnation. You are made new, and honest repentance can lead toward life without turning failure into your identity.",
    growthReason:
      "Humility becomes gentler and more truthful when you can admit what is wrong without believing that wrong defines your worth.",
    beginnerHint:
      "Separate the action that needs honesty from the identity statement that says you are beyond grace.",
    scriptureQuestion:
      "Where have I turned a mistake or weakness into a condemning statement about who I am?",
    watch:
      "Harsh inner verdicts, hiding after correction, replaying failure, or believing grace belongs to others more than to you.",
    step:
      "Name one failure honestly, receive the truth of Romans 8:1, and choose one restorative next step.",
    prompt:
      "What would honest responsibility look like if condemnation were not leading the conversation?",
  },
  performance_identity: {
    focus: "Identity Beyond Performance",
    pattern:
      "Measuring worth through achievement, comparison, usefulness, or the pressure to prove",
    scripture: "Ephesians 2:10; Genesis 1:26",
    scriptureMeaning:
      "Your worth begins with being made in God's image and receiving His workmanship, not with producing enough to earn identity. Faithful work can flow from identity without becoming its source.",
    growthReason:
      "Freedom grows when effort becomes a response to grace rather than a test of whether you are valuable enough.",
    beginnerHint:
      "Notice where a good responsibility has quietly become a measurement of your worth.",
    scriptureQuestion:
      "What am I trying to prove through achievement, comparison, or usefulness?",
    watch:
      "Restlessness after success, comparison, overworking to feel secure, or treating productivity as evidence of worth.",
    step:
      "Complete one responsibility faithfully, then stop without using the outcome to measure your identity.",
    prompt: "Who am I before I accomplish, impress, or prove anything today?",
  },
};

export function selectIdentityHumilityGuidanceProfile(answers, subResults) {
  if (subResults?.lowest?.name !== "Identity and Humility") return null;

  const values = [0, 1, 2, 3].map((index) => Number(answers?.[`6-${index}`]));
  let profileKey = "default";

  if (values.every(Number.isFinite)) {
    const [identityStability, teachability, admitsWrong, freedomFromComparison] = values;
    const humilityAverage = (teachability + admitsWrong) / 2;
    const identityAverage = (identityStability + freedomFromComparison) / 2;

    if (
      freedomFromComparison <= 4 &&
      freedomFromComparison <= Math.min(identityStability, teachability, admitsWrong) - 1
    ) {
      profileKey = "performance_identity";
    } else if (
      identityStability <= 4 &&
      identityStability <= Math.min(teachability, admitsWrong, freedomFromComparison) - 1
    ) {
      profileKey = "approval_seeking";
    } else if (
      teachability <= 5 &&
      admitsWrong <= 5 &&
      humilityAverage <= identityAverage - 1
    ) {
      profileKey = "pride_or_self_reliance";
    } else if (
      identityStability <= 5 &&
      admitsWrong <= 5 &&
      (identityStability + admitsWrong) / 2 <=
        (teachability + freedomFromComparison) / 2 - 1
    ) {
      profileKey = "shame_or_self_condemnation";
    }
  }

  return {
    selectedSubscore: "Identity and Humility",
    profileKey,
    profileVersion: IDENTITY_HUMILITY_PROFILE_VERSION,
    guidance:
      identityHumilityGuidanceProfiles[profileKey] ||
      identityHumilityGuidanceProfiles.default,
  };
}

export function resolveStoredIdentityHumilityGuidanceProfile(result) {
  if (
    result?.selectedSubscore !== "Identity and Humility" ||
    Number(result?.profileVersion) !== IDENTITY_HUMILITY_PROFILE_VERSION
  ) {
    return null;
  }

  const profile = identityHumilityGuidanceProfiles[result.profileKey];
  return profile
    ? {
        selectedSubscore: "Identity and Humility",
        profileKey: result.profileKey,
        profileVersion: IDENTITY_HUMILITY_PROFILE_VERSION,
        guidance: profile,
      }
    : null;
}

export const SURRENDER_PROFILE_VERSION = 1;

export const surrenderGuidanceProfiles = {
  default: {
    focus: "Open-Handed Surrender",
    pattern:
      "Holding identity, desires, timing, plans, expectations, or outcomes outside an open-handed life before God",
    scripture: "Romans 12:1-2; Psalm 37:5",
    scriptureMeaning:
      "Surrender is the whole-life practice of placing identity, desires, timing, plans, and outcomes before God and allowing Him to shape their direction.",
    growthReason:
      "Open-handed trust keeps one preferred result from becoming the center and makes room for every part of life to remain responsive to God.",
    beginnerHint:
      "Notice which part of life feels most difficult to place before God, then begin with an honest prayer of availability.",
    scriptureQuestion:
      "What part of my life am I keeping outside an open-handed yes to God?",
    watch:
      "Building identity around a preferred plan, timing, role, desire, explanation, or outcome.",
    step:
      "Open your hands in prayer, name one part of life you are yielding, and practice one response that reflects availability to God.",
    prompt:
      "How might my day look different if this part of life were truly available to God?",
  },
  trust_in_uncertainty: {
    focus: "Trust in Uncertainty",
    pattern:
      "Allowing an unknown outcome to become more believable than God's known character",
    scripture: "Proverbs 3:5-6; Isaiah 26:3",
    scriptureMeaning:
      "Trust is not certainty about outcomes. Scripture invites confidence in God's wisdom, faithfulness, and nearness while the future remains unknown.",
    growthReason:
      "Faith becomes steadier when confidence rests in who God is rather than in knowing exactly what will happen.",
    beginnerHint:
      "Name what remains unknown, then identify one aspect of God's character that remains trustworthy without an answer.",
    scriptureQuestion:
      "Where am I requiring certainty before I am willing to trust God?",
    watch:
      "Interpreting uncertainty as evidence that God is absent, unfaithful, or unable to guide the next step.",
    step:
      "Name one uncertain outcome, anchor your prayer in one truth about God's character, and take the next faithful step already clear.",
    prompt:
      "What remains unknown, and what is still true about God while I wait?",
  },
  releasing_control: {
    focus: "Releasing Control",
    pattern: "Carrying responsibility for outcomes that were never yours to control",
    scripture: "Psalm 46:10; James 4:13-15",
    scriptureMeaning:
      "Scripture reminds us that faithful responsibility belongs to us, while people, timing, and final outcomes remain under God's care.",
    growthReason:
      "Surrender creates room to carry what is truly yours without assuming responsibility for what only God or another person can govern.",
    beginnerHint:
      "Separate the responsibility God has actually given you from the outcome you have been trying to secure.",
    scriptureQuestion:
      "What outcome am I trying to manage as though everything depends on me?",
    watch:
      "Taking responsibility for another person's response, forcing timing, or treating a final outcome as proof that you acted faithfully.",
    step:
      "Write down what is yours to do and what is not yours to control, then release the second part in prayer.",
    prompt:
      "How can I remain responsible without trying to become responsible for the result?",
  },
  peace_when_outcomes_are_unclear: {
    focus: "Peace Before Clarity",
    pattern: "Treating peace as something that can come only after every answer arrives",
    scripture: "Philippians 4:6-7; John 14:27",
    scriptureMeaning:
      "God often provides calm before He provides resolution. His peace can guard the heart and mind while the situation itself remains unsettled.",
    growthReason:
      "Receiving peace before resolution loosens the body's and mind's demand that every loose end must close before rest is permitted.",
    beginnerHint:
      "Bring one unresolved concern to God and ask specifically for guarded calm rather than an immediate explanation.",
    scriptureQuestion:
      "Where am I postponing peace until an outcome becomes clear?",
    watch:
      "Scanning for reassurance, repeatedly checking the situation, or postponing rest until something outside you changes.",
    step:
      "Pray over one unresolved concern, slow your breathing for two quiet minutes, and receive the calm available before the answer.",
    prompt:
      "Where did I notice even a small measure of calm while the situation remained unresolved?",
  },
  costly_obedience: {
    focus: "Obedience Before Understanding",
    pattern: "Waiting for a complete explanation before taking a faithful step",
    scripture: "Genesis 12:1-4; John 2:5",
    scriptureMeaning:
      "Scripture often shows faithful obedience beginning before the whole path is visible. God may give enough light for the next step without explaining every step that follows.",
    growthReason:
      "Trust becomes embodied when what God has made clear is obeyed even while some questions remain.",
    beginnerHint:
      "Ask whether the next faithful action is already clear, even if the outcome or full reason is not.",
    scriptureQuestion:
      "What clear act of obedience am I delaying until I understand more?",
    watch:
      "Using unanswered questions to postpone a step that is already known to be faithful.",
    step:
      "Take one small, concrete step of obedience today without requiring the entire path to be explained first.",
    prompt:
      "What has God already made clear enough for me to obey?",
  },
};

export function selectSurrenderGuidanceProfile(answers, subResults) {
  if (subResults?.lowest?.name !== "Surrender") return null;

  const rawValues = [0, 1, 2, 3].map((index) => Number(answers?.[`3-${index}`]));
  let profileKey = "default";

  if (rawValues.every(Number.isFinite)) {
    const [trustInUncertainty, releasingControl, anxietyResponse, costlyObedience] =
      rawValues;
    const peaceInUncertainty = 11 - anxietyResponse;

    if (
      costlyObedience <= 4 &&
      costlyObedience <=
        Math.min(trustInUncertainty, releasingControl, peaceInUncertainty) - 1
    ) {
      profileKey = "costly_obedience";
    } else if (
      releasingControl <= 4 &&
      releasingControl <=
        Math.min(trustInUncertainty, peaceInUncertainty, costlyObedience) - 1
    ) {
      profileKey = "releasing_control";
    } else if (
      peaceInUncertainty <= 4 &&
      peaceInUncertainty <=
        Math.min(trustInUncertainty, releasingControl, costlyObedience) - 1
    ) {
      profileKey = "peace_when_outcomes_are_unclear";
    } else if (
      trustInUncertainty <= 4 &&
      trustInUncertainty <=
        Math.min(releasingControl, peaceInUncertainty, costlyObedience) - 1
    ) {
      profileKey = "trust_in_uncertainty";
    }
  }

  return {
    selectedSubscore: "Surrender",
    profileKey,
    profileVersion: SURRENDER_PROFILE_VERSION,
    guidance:
      surrenderGuidanceProfiles[profileKey] || surrenderGuidanceProfiles.default,
  };
}

export function resolveStoredSurrenderGuidanceProfile(result) {
  if (
    result?.selectedSubscore !== "Surrender" ||
    Number(result?.profileVersion) !== SURRENDER_PROFILE_VERSION
  ) {
    return null;
  }

  const profile = surrenderGuidanceProfiles[result.profileKey];
  return profile
    ? {
        selectedSubscore: "Surrender",
        profileKey: result.profileKey,
        profileVersion: SURRENDER_PROFILE_VERSION,
        guidance: profile,
      }
    : null;
}

export const CONNECTION_TO_GOD_PROFILE_VERSION = 1;

export const connectionToGodGuidanceProfiles = {
  default: {
    focus: "Returning to the Center",
    pattern: "Moving through life from distance or self-sufficiency instead of abiding awareness",
    scripture: "John 15:4-5; Acts 17:28",
    scriptureMeaning:
      "Connection with God is a life of abiding, awareness, and dependence. Spiritual practices flow from relationship rather than merely maintaining a routine.",
    growthReason:
      "Returning to God as the center allows prayer, Scripture, decisions, and priorities to grow from relational nearness rather than self-sufficiency.",
    beginnerHint:
      "Use ordinary transitions in the day as simple invitations to remember God's presence and return your attention to Him.",
    scriptureQuestion:
      "Where have I been living from distance or self-sufficiency, and what would returning to God look like today?",
    watch:
      "Moving through the day without awareness of God until a problem, decision, or need appears.",
    step:
      "At three natural transitions today, pause briefly to acknowledge God's presence and offer Him your attention.",
    prompt:
      "At what ordinary moment today did I notice God's presence, and when did I forget it?",
  },
  prayer_and_presence: {
    focus: "Prayer and Presence",
    pattern: "Treating prayer mainly as a task instead of a place of honest return",
    scripture: "Psalm 63:1; Hebrews 4:16",
    scriptureMeaning:
      "Prayer is honest communion with God, not only something to complete. Scripture invites us to draw near as we are and receive mercy and grace in His presence.",
    growthReason:
      "Connection becomes relationally honest when prayer makes room for confession, desire, gratitude, need, and quiet presence with God.",
    beginnerHint:
      "Begin with a few honest sentences rather than trying to produce a polished or lengthy prayer.",
    scriptureQuestion:
      "What would I bring to God if prayer were a place of honest return rather than a task to perform?",
    watch:
      "Avoiding prayer until you feel composed, need an answer, or believe you have enough time to do it perfectly.",
    step:
      "Tell God one honest truth you have been carrying, then remain quietly present for one minute without trying to perform.",
    prompt:
      "What changed when I spoke honestly with God instead of trying to pray correctly?",
  },
  scripture_engagement: {
    focus: "Formed by God's Word",
    pattern: "Receiving Scripture as information without allowing it to shape direction",
    scripture: "Psalm 119:105; 2 Timothy 3:16-17",
    scriptureMeaning:
      "Scripture does more than inform. God's Word gives light, reveals truth, trains the heart, and equips us for the next faithful step.",
    growthReason:
      "Meaningful engagement grows when Scripture is read slowly enough to be received, examined, and practiced.",
    beginnerHint:
      "Read a short passage and ask what it reveals about God, what it brings into the light, and what response it invites.",
    scriptureQuestion:
      "What truth from Scripture needs to shape my next response rather than remain only something I know?",
    watch:
      "Reading quickly for completion, collecting information without reflection, or leaving truth disconnected from daily choices.",
    step:
      "Read one short passage slowly, write down one truth, and practice one response it makes clear.",
    prompt:
      "What is God's Word showing me, and what faithful response does it invite?",
  },
  dependence_in_decisions: {
    focus: "Dependence in Decisions",
    pattern: "Making decisions from pressure or independence before seeking God's wisdom",
    scripture: "Proverbs 3:5-6; James 1:5",
    scriptureMeaning:
      "Alignment deepens when decisions are not carried by self-reliance, pressure, or fear. Scripture invites us to acknowledge God and ask Him for wisdom.",
    growthReason:
      "Dependence creates room for wisdom, patience, and direction before urgency or personal preference takes the lead.",
    beginnerHint:
      "Bring one real decision to God and ask for wisdom before trying to settle every detail yourself.",
    scriptureQuestion:
      "Where am I deciding quickly without first asking God for wisdom and direction?",
    watch:
      "Moving from urgency, assuming you must solve everything alone, or asking God only after a direction is already chosen.",
    step:
      "Pause before one decision today, ask God for wisdom, and name the principle that should guide your response.",
    prompt:
      "What decision needs dependence on God more than another round of pressure or self-reliance?",
  },
  seeking_god_first: {
    focus: "Seeking God First",
    pattern: "Adding God around existing priorities instead of allowing Him to order them",
    scripture: "Matthew 6:33; Psalm 27:4",
    scriptureMeaning:
      "Seeking God first is not merely priority management; it is directing desire toward God Himself so every competing center can take its proper place.",
    growthReason:
      "A life becomes rightly ordered when desire for God names and displaces the demand, role, or urgency trying to become the day's center.",
    beginnerHint:
      "Identify what is currently claiming first attention or emotional authority, then bring that competing center honestly before God.",
    scriptureQuestion:
      "What is asking to become the center of my day, and what would it mean to seek God before serving that demand?",
    watch:
      "Allowing urgency, achievement, another person's reaction, or a desired outcome to organize the day before God does.",
    step:
      "Name the day's competing center, surrender its first claim in prayer, and reorder one decision around seeking God.",
    prompt:
      "What lost some of its power when I returned God to the center?",
  },
};

export function selectConnectionToGodGuidanceProfile(answers, subResults) {
  if (subResults?.lowest?.name !== "Connection to God") return null;

  const values = [0, 1, 2, 3].map((index) => Number(answers?.[`0-${index}`]));
  let profileKey = "default";

  if (values.every(Number.isFinite)) {
    const [prayer, scripture, decisionDependence, seekingFirst] = values;

    if (
      seekingFirst <= 4 &&
      seekingFirst <= Math.min(prayer, scripture, decisionDependence) - 1
    ) {
      profileKey = "seeking_god_first";
    } else if (
      decisionDependence <= 4 &&
      decisionDependence <= Math.min(prayer, scripture, seekingFirst) - 1
    ) {
      profileKey = "dependence_in_decisions";
    } else if (
      scripture <= 4 &&
      scripture <= Math.min(prayer, decisionDependence, seekingFirst) - 1
    ) {
      profileKey = "scripture_engagement";
    } else if (
      prayer <= 4 &&
      prayer <= Math.min(scripture, decisionDependence, seekingFirst) - 1
    ) {
      profileKey = "prayer_and_presence";
    }
  }

  return {
    selectedSubscore: "Connection to God",
    profileKey,
    profileVersion: CONNECTION_TO_GOD_PROFILE_VERSION,
    guidance:
      connectionToGodGuidanceProfiles[profileKey] ||
      connectionToGodGuidanceProfiles.default,
  };
}

export function resolveStoredConnectionToGodGuidanceProfile(result) {
  if (
    result?.selectedSubscore !== "Connection to God" ||
    Number(result?.profileVersion) !== CONNECTION_TO_GOD_PROFILE_VERSION
  ) {
    return null;
  }

  const profile = connectionToGodGuidanceProfiles[result.profileKey];
  return profile
    ? {
        selectedSubscore: "Connection to God",
        profileKey: result.profileKey,
        profileVersion: CONNECTION_TO_GOD_PROFILE_VERSION,
        guidance: profile,
      }
    : null;
}

export const RELATIONSHIPS_PROFILE_VERSION = 1;

export const relationshipsGuidanceProfiles = {
  default: {
    focus: "Relationships Ordered by Love",
    pattern: "Relating without allowing Christlike love to govern the whole response",
    scripture: "Colossians 3:12-14; John 13:34-35",
    scriptureMeaning:
      "Christlike love becomes the organizing principle for truth, mercy, forgiveness, patience, peacemaking, and unity.",
    growthReason:
      "Relationships become rightly ordered when love governs not only intention, but also speech, boundaries, forgiveness, patience, truthfulness, and presence.",
    beginnerHint:
      "Ask what love requires in one relationship without reducing love to avoidance, approval, or sentiment.",
    scriptureQuestion: "What should govern all my relationships?",
    watch:
      "Love becoming an abstract intention instead of shaping actual speech, patience, truthfulness, mercy, and presence.",
    step:
      "Choose one relationship and offer one response that holds truth, mercy, and attentive presence together.",
    prompt:
      "How did Christlike love change both what I offered and the way I offered it?",
  },
  forgiveness_and_release: {
    focus: "Peace Requires Forgiveness",
    pattern: "Resentment keeping an offense active in the heart",
    scripture: "Ephesians 4:31-32; Colossians 3:13",
    scriptureMeaning:
      "Forgiveness releases personal repayment into God's hands. It does not deny harm, remove accountability, or require immediate reconciliation or unsafe access.",
    growthReason:
      "Release creates room for peace when hurt is named honestly and the demand to personally settle the debt no longer governs the heart.",
    beginnerHint:
      "Begin with honesty about the hurt. Forgiveness can start as a prayerful direction before emotions have fully caught up.",
    scriptureQuestion:
      "What resentment am I still carrying, and what would an honest first step toward release look like?",
    watch:
      "Rehearsing the debt, imagining repayment, quietly punishing, or confusing forgiveness with denial or unsafe access.",
    step:
      "Name the hurt honestly before God and pray one sentence releasing your right to personally repay it.",
    prompt:
      "What changed when I placed repayment in God's hands without pretending the hurt did not matter?",
  },
  peaceful_conflict: {
    focus: "Pursuing Resolution Without Control",
    pattern: "Trying to win, manage, or force an outcome instead of pursuing understanding",
    scripture: "James 1:19-20; Romans 12:18",
    scriptureMeaning:
      "Faithful conflict stays in direct conversation, listens before answering, and seeks truth and peace without forcing agreement.",
    growthReason:
      "Resolution becomes more possible when direct listening and clear speech replace interruption, defensiveness, and the need to win.",
    beginnerHint:
      "Stay with the person involved, slow the dialogue, and understand what was meant before trying to persuade, correct, or defend.",
    scriptureQuestion:
      "Where am I trying to win or control instead of understand and pursue faithful resolution?",
    watch:
      "Interrupting, speaking past the other person, preparing a defense instead of listening, or demanding agreement.",
    step:
      "In one difficult conversation, ask one clarifying question before explaining your position.",
    prompt:
      "What did I understand differently after listening before defending my position?",
  },
  mercy_and_patience: {
    focus: "Mercy Before Judgment",
    pattern: "Quick judgment leaving too little room for patience, compassion, or understanding",
    scripture: "James 2:13; 1 Corinthians 13:4-5",
    scriptureMeaning:
      "Mercy slows judgment long enough to see a person more truthfully, making room for patience without dismissing what still needs to be addressed.",
    growthReason:
      "Slowing judgment creates space to remain truthful without allowing irritation, assumptions, or one difficult moment to define the person.",
    beginnerHint:
      "Notice the first conclusion you form about another person's motive, then pause before treating that conclusion as fact.",
    scriptureQuestion:
      "Where have I formed a quick judgment that needs to be tempered by mercy and patience?",
    watch:
      "Assigning motives, reducing someone to one behavior, reacting from irritation, or withholding patience before understanding.",
    step:
      "Pause before one reaction today and choose a patient response that remains truthful.",
    prompt:
      "What became visible when I slowed my judgment long enough to see the person more fully?",
  },
  reducing_tension_and_division: {
    focus: "Guarding Unity",
    pattern: "Words, assumptions, or reactions increasing tension while responsibility is placed elsewhere",
    scripture: "Ephesians 4:2-3; Proverbs 16:28",
    scriptureMeaning:
      "Unity is guarded through humble restraint, truthful speech, and refusal to spread conflict beyond the people and places where it belongs.",
    growthReason:
      "Peace becomes more honest when speech outside the conflict stops recruiting allies, repeating offenses, or enlarging division.",
    beginnerHint:
      "Notice what you say about the conflict when the other person is absent, and ask whether those words protect truth and unity.",
    scriptureQuestion:
      "Where am I contributing to tension that I am currently blaming entirely on someone else?",
    watch:
      "Triangulating, recruiting allies, repeating private matters, retelling the offense for validation, or escalating tension through careless speech.",
    step:
      "Refuse one unnecessary comment, repeated offense, or divisive conversation and choose a peace-building response instead.",
    prompt:
      "What speech can I stop or redirect so this conflict does not spread beyond where it belongs?",
  },
};

export function selectRelationshipsGuidanceProfile(answers, subResults) {
  if (subResults?.lowest?.name !== "Relationships") return null;

  const values = [0, 1, 2, 3].map((index) => Number(answers?.[`7-${index}`]));
  let profileKey = "default";

  if (values.every(Number.isFinite)) {
    const [forgiveness, peacefulConflict, mercyAndPatience, guardingUnity] =
      values;

    if (
      guardingUnity <= 4 &&
      guardingUnity <=
        Math.min(forgiveness, peacefulConflict, mercyAndPatience) - 1
    ) {
      profileKey = "reducing_tension_and_division";
    } else if (
      mercyAndPatience <= 4 &&
      mercyAndPatience <=
        Math.min(forgiveness, peacefulConflict, guardingUnity) - 1
    ) {
      profileKey = "mercy_and_patience";
    } else if (
      peacefulConflict <= 4 &&
      peacefulConflict <=
        Math.min(forgiveness, mercyAndPatience, guardingUnity) - 1
    ) {
      profileKey = "peaceful_conflict";
    } else if (
      forgiveness <= 4 &&
      forgiveness <=
        Math.min(peacefulConflict, mercyAndPatience, guardingUnity) - 1
    ) {
      profileKey = "forgiveness_and_release";
    }
  }

  return {
    selectedSubscore: "Relationships",
    profileKey,
    profileVersion: RELATIONSHIPS_PROFILE_VERSION,
    guidance:
      relationshipsGuidanceProfiles[profileKey] ||
      relationshipsGuidanceProfiles.default,
  };
}

export function resolveStoredRelationshipsGuidanceProfile(result) {
  if (
    result?.selectedSubscore !== "Relationships" ||
    Number(result?.profileVersion) !== RELATIONSHIPS_PROFILE_VERSION
  ) {
    return null;
  }

  const profile = relationshipsGuidanceProfiles[result.profileKey];
  return profile
    ? {
        selectedSubscore: "Relationships",
        profileKey: result.profileKey,
        profileVersion: RELATIONSHIPS_PROFILE_VERSION,
        guidance: profile,
      }
    : null;
}

export const DISCIPLINE_PROFILE_VERSION = 1;

export const disciplineGuidanceProfiles = {
  default: {
    focus: "Faithful Follow-Through",
    pattern:
      "Good intentions lacking a complete rhythm of choosing, practicing, reviewing, and repeating",
    scripture: "Hebrews 12:11; 1 Timothy 4:7-8",
    scriptureMeaning:
      "Discipline grows through a cycle of choosing what matters, practicing it faithfully, reviewing what happened, and beginning again.",
    growthReason:
      "Faithful formation becomes steadier when practice includes honest review and repetition rather than depending on one successful effort.",
    beginnerHint:
      "Choose one area to train, complete one practice, and decide in advance when you will briefly review and repeat it.",
    scriptureQuestion:
      "What area needs a faithful training cycle rather than another burst of intention?",
    watch:
      "Starting strongly without reviewing what helped, adjusting what did not, or returning after an imperfect attempt.",
    step:
      "Choose one practice, complete it today, review it in one sentence, and schedule the next repetition.",
    prompt:
      "What did today's practice teach me about how to repeat it more faithfully?",
  },
  keeping_commitments: {
    focus: "Keeping Commitments",
    pattern:
      "A promise affecting another person while completion or honest communication remains unfinished",
    scripture: "Matthew 5:37; Ecclesiastes 5:4-5",
    scriptureMeaning:
      "Integrity develops when commitments affecting other people are made carefully, completed faithfully, or addressed through timely and honest communication.",
    growthReason:
      "Relational trust grows when people are not left guessing whether a commitment will be completed, changed, or released.",
    beginnerHint:
      "Identify the person affected by one unfinished commitment and choose completion or clear communication.",
    scriptureQuestion:
      "Which commitment needs either faithful completion or an honest conversation about what I can truly carry?",
    watch:
      "Leaving someone without an update, making vague promises, overcommitting, quietly withdrawing, or avoiding an honest renegotiation.",
    step:
      "Complete one outstanding commitment today, or communicate clearly with the person affected and establish a realistic next step.",
    prompt:
      "How can I make my yes, no, or revised commitment clearer to the person affected?",
  },
  building_consistent_routines: {
    focus: "Small Consistent Rhythms",
    pattern:
      "Depending on occasional intensity instead of creating a sustainable rhythm",
    scripture: "Luke 16:10; Daniel 6:10",
    scriptureMeaning:
      "Lasting formation often grows through modest rhythms practiced faithfully. Consistency gives important actions a dependable place in ordinary life.",
    growthReason:
      "A sustainable rhythm reduces the need to repeatedly decide whether an important practice will happen.",
    beginnerHint:
      "Choose a modest practice and connect it to something that already happens reliably in your day.",
    scriptureQuestion:
      "What important practice keeps being left to chance because it has no dependable place in my day or week?",
    watch:
      "Frequently rebuilding the plan, choosing a rhythm too large to sustain, or abandoning consistency after one interruption.",
    step:
      "Attach one five-to-ten-minute practice to an existing daily routine and repeat it at the same point for the next three days.",
    prompt:
      "What important practice keeps being left to chance because it has no dependable place in my day or week?",
  },
  action_before_motivation: {
    focus: "Act Before You Feel Ready",
    pattern:
      "Reluctance being treated as permission to delay a responsibility that is already clear",
    scripture: "James 1:22; Galatians 6:9",
    scriptureMeaning:
      "Feelings can inform action without governing it. When direction is already clear, faithful discipline can begin while reluctance is still present.",
    growthReason:
      "Acting while reluctant teaches the will that readiness is not required before a clear responsibility can receive a faithful response.",
    beginnerHint:
      "Name the responsibility you already understand, then begin its clearest part without first trying to change how you feel.",
    scriptureQuestion:
      "What responsibility is already clear even though I still feel reluctant to begin?",
    watch:
      "Treating reluctance as new information, repeatedly checking whether you feel ready, or reopening a decision that is already clear.",
    step:
      "Set a ten-minute timer and begin the clearest part of the responsibility before evaluating how you feel about it.",
    prompt:
      "What happened after I began while reluctance was still present?",
  },
  overcoming_delay: {
    focus: "Begin What Has Been Delayed",
    pattern:
      "Avoidance keeping a responsibility vague enough that no first physical action is defined",
    scripture: "Ephesians 5:15-16; Ecclesiastes 11:4",
    scriptureMeaning:
      "Delay loses strength when vague avoidance becomes one visible physical action. Beginning faithfully matters more than solving everything at once.",
    growthReason:
      "Defining the first physical action removes the shelter of vagueness and turns an avoided responsibility into work that has genuinely begun.",
    beginnerHint:
      "Describe the first step with a visible verb such as open, call, write, gather, or send.",
    scriptureQuestion:
      "What responsibility have I kept vague, and what is its first visible physical action?",
    watch:
      "Keeping the task abstract, researching instead of beginning, choosing secondary tasks, or naming a first step that is still too large.",
    step:
      "Define the first physical action and complete it today before adding a larger plan.",
    prompt:
      "Which visible action proved that the delayed work had genuinely begun?",
  },
};

export function selectDisciplineGuidanceProfile(answers, subResults) {
  if (subResults?.lowest?.name !== "Discipline") return null;

  const values = [0, 1, 2, 3].map((index) => Number(answers?.[`8-${index}`]));
  let profileKey = "default";

  if (values.every(Number.isFinite)) {
    const [commitments, routines, actionWithoutMotivation, avoidingDelay] =
      values;

    if (
      avoidingDelay <= 4 &&
      avoidingDelay <=
        Math.min(commitments, routines, actionWithoutMotivation) - 1
    ) {
      profileKey = "overcoming_delay";
    } else if (
      actionWithoutMotivation <= 4 &&
      actionWithoutMotivation <=
        Math.min(commitments, routines, avoidingDelay) - 1
    ) {
      profileKey = "action_before_motivation";
    } else if (
      routines <= 4 &&
      routines <=
        Math.min(commitments, actionWithoutMotivation, avoidingDelay) - 1
    ) {
      profileKey = "building_consistent_routines";
    } else if (
      commitments <= 4 &&
      commitments <=
        Math.min(routines, actionWithoutMotivation, avoidingDelay) - 1
    ) {
      profileKey = "keeping_commitments";
    }
  }

  return {
    selectedSubscore: "Discipline",
    profileKey,
    profileVersion: DISCIPLINE_PROFILE_VERSION,
    guidance:
      disciplineGuidanceProfiles[profileKey] ||
      disciplineGuidanceProfiles.default,
  };
}

export function resolveStoredDisciplineGuidanceProfile(result) {
  if (
    result?.selectedSubscore !== "Discipline" ||
    Number(result?.profileVersion) !== DISCIPLINE_PROFILE_VERSION
  ) {
    return null;
  }

  const profile = disciplineGuidanceProfiles[result.profileKey];
  return profile
    ? {
        selectedSubscore: "Discipline",
        profileKey: result.profileKey,
        profileVersion: DISCIPLINE_PROFILE_VERSION,
        guidance: profile,
      }
    : null;
}

const biblicalGuidanceLibrary = [
  {
    title: "Godly Sorrow and Light",
    categories: ["spirit", "soul"],
    tags: ["high_resistance", "declining", "strained", "return_to_center", "connection_to_god"],
    beatitudeThemes: ["Poor in spirit", "Those who mourn", "Perseverance under resistance"],
    scriptureReferences: ["2 Corinthians 7:10", "Psalm 139:23-24", "Psalm 119:130", "John 8:12"],
    safeSummary:
      "God's light does not expose to crush; it exposes so repentance can move toward life.",
    resistancePattern:
      "Remorse keeps circling the past, while godly sorrow turns toward God and a faithful next step.",
    reflectionQuestion: "Where do I need light that leads to repentance rather than regret?",
    practiceStep:
      "Name one thing honestly before God and ask what repentance would look like today.",
  },
  {
    title: "Faith Becoming Obedience",
    categories: ["body", "spirit"],
    tags: ["conviction_into_practice", "body_low", "active_but_uncentered", "conviction"],
    beatitudeThemes: ["Hunger and thirst for righteousness", "Pure in heart"],
    scriptureReferences: ["Hebrews 11:1", "Romans 4:20-22", "James 2:17", "Galatians 5:6"],
    safeSummary:
      "Faith is not mere intention; living faith begins to move through love and obedience.",
    resistancePattern:
      "Conviction can stay abstract when the next right action is delayed.",
    reflectionQuestion: "What clear right action has faith already made visible?",
    practiceStep:
      "Take one concrete step of obedience before adding a larger plan.",
  },
  {
    title: "Self-Control Under the Spirit",
    categories: ["body"],
    tags: ["high_resistance", "discipline", "self_control", "body_low"],
    beatitudeThemes: ["Meekness", "Hunger and thirst for righteousness"],
    scriptureReferences: ["Galatians 5:16-24", "Romans 8:13", "1 Timothy 4:7-8"],
    safeSummary:
      "Self-control is not self-salvation; it is Spirit-empowered resistance to what weakens love and obedience.",
    resistancePattern:
      "What succeeds repeatedly grows stronger; what is brought into the light can be weakened.",
    reflectionQuestion: "What desire or habit keeps asking for permission?",
    practiceStep:
      "Say no once today and choose the Spirit-led alternative.",
  },
  {
    title: "Truth Renewing the Mind",
    categories: ["soul"],
    tags: ["soul_low", "truth_becoming_steady", "identity", "thought_life", "emotional_stability"],
    beatitudeThemes: ["Pure in heart", "Meekness"],
    scriptureReferences: ["Romans 12:2", "2 Corinthians 10:5", "Psalm 73:21-26"],
    safeSummary:
      "The inner life needs truth to become steady, not just thoughts to become quieter.",
    resistancePattern:
      "A repeated thought, emotion, or identity story may be trying to lead before truth does.",
    reflectionQuestion: "What thought or emotion needs to be answered with truth?",
    practiceStep:
      "Write one truth from Scripture and let it govern one response today.",
  },
  {
    title: "Friendship Requires Intentionality",
    categories: ["soul"],
    tags: ["relationships", "peace"],
    beatitudeThemes: ["Peacemakers", "Merciful"],
    scriptureReferences: [
      "Proverbs 18:1",
      "Proverbs 13:20",
      "Proverbs 16:28",
      "John 15:13",
    ],
    safeSummary:
      "Healthy friendship is cultivated through wise companionship, trust, discretion, presence, and love. Jesus shows its fullest shape through faithful, sacrificial love.",
    resistancePattern:
      "Isolation can disguise itself as independence, while convenience, shallow connection, foolish influence, or broken trust keep friendship from maturing.",
    reflectionQuestion:
      "Who is shaping me right now, and who am I becoming because of their influence?",
    practiceStep:
      "Choose one trusted person this week and intentionally invest in that relationship through encouragement, conversation, prayer, or shared time.",
  },
  {
    title: "Mercy and Forgiveness",
    categories: ["soul"],
    tags: ["relationships", "bitterness", "high_resistance", "peace"],
    beatitudeThemes: ["Merciful", "Peacemakers"],
    scriptureReferences: ["Matthew 5:7", "Matthew 6:14-15", "Ephesians 4:31-32", "1 Corinthians 13:4-7"],
    safeSummary:
      "Forgiveness is not denial or the removal of accountability; it is refusing to let bitterness govern the soul.",
    resistancePattern:
      "Unforgiveness can keep pain turned inward and make mercy feel impossible.",
    reflectionQuestion: "Where do I need mercy without pretending the wound did not matter?",
    practiceStep:
      "Pray one honest sentence of release and ask God for the next faithful step.",
  },
  {
    title: "Contentment and Desire",
    categories: ["soul", "body"],
    tags: ["coveting", "dissatisfaction", "balanced_forming", "identity"],
    beatitudeThemes: ["Pure in heart", "Meekness"],
    scriptureReferences: ["Philippians 4:11-13", "Exodus 20:17", "Psalm 73:25-26", "Luke 12:15"],
    safeSummary:
      "Contentment is learned by bringing desire under God's sufficiency, not by pretending desire is absent.",
    resistancePattern:
      "Comparison and craving can keep the heart fixed on what is missing instead of what is given.",
    reflectionQuestion:
      "Where am I despising what God has given because I am focused on what I lack?",
    practiceStep: "Name one gift with gratitude and one desire to surrender.",
  },
  {
    title: "Lament and Endurance",
    categories: ["soul", "spirit"],
    tags: ["declining", "suffering", "strained", "grief", "discouragement"],
    beatitudeThemes: ["Those who mourn", "Perseverance under resistance"],
    scriptureReferences: ["Psalm 13", "Psalm 11", "Lamentations 3:21-24", "1 Thessalonians 4:13"],
    safeSummary:
      "Biblical lament gives sorrow words before God while still reaching for hope.",
    resistancePattern:
      "Pain can turn into isolation, bitterness, or giving up when it has no prayerful place to go.",
    reflectionQuestion:
      "What do I need to say honestly to God instead of carrying silently?",
    practiceStep:
      "Pray one honest lament and name one truth you can still lean on.",
  },
  {
    title: "Peace Under Pressure",
    categories: ["soul"],
    tags: ["relationships", "tension", "peace", "high_resistance"],
    beatitudeThemes: ["Peacemakers", "Merciful", "Meekness"],
    scriptureReferences: ["John 14:27", "John 20:19-21", "Ephesians 6:10-18"],
    safeSummary:
      "Peace is not avoidance; it is receiving Christ's peace and responding from it under pressure.",
    resistancePattern:
      "Tension may invite reaction, withdrawal, or control instead of truthful peace.",
    reflectionQuestion:
      "Where is peace asking for a truthful and faithful response?",
    practiceStep:
      "Pause before one response and choose peace without avoiding truth.",
  },
  {
    title: "Comfort and Spiritual Wakefulness",
    categories: ["spirit", "body"],
    tags: ["comfort", "discipline", "self_control", "body_low", "spirit_low", "active_but_uncentered"],
    beatitudeThemes: ["Poor in spirit", "Hunger and thirst for righteousness", "Meekness"],
    scriptureReferences: ["Luke 9:23", "Romans 13:11-14", "1 Timothy 4:7-8"],
    safeSummary:
      "A life arranged around ease can make the spirit dull. Christ calls the whole person into awake, faithful response.",
    resistancePattern:
      "Comfort can make obedience feel optional and turn attention away from the center.",
    reflectionQuestion:
      "Where has comfort made a faithful step feel harder than it is?",
    practiceStep:
      "Choose one small act of obedience today that interrupts ease and returns attention to God.",
  },
  {
    title: "Work, Service, and Gifts",
    categories: ["body"],
    tags: ["body_low", "follow_through", "discipline", "service"],
    beatitudeThemes: ["Hunger and thirst for righteousness"],
    scriptureReferences: ["Genesis 2:15", "Colossians 3:23", "1 Thessalonians 4:11-12", "1 Peter 4:10"],
    safeSummary:
      "Work and service can become worship when they are offered to God with love and integrity.",
    resistancePattern:
      "Avoided work, unused gifts, or poor follow-through can keep conviction from becoming contribution.",
    reflectionQuestion:
      "What contribution is God asking me to make faithfully with what I have?",
    practiceStep:
      "Complete one useful task today with care, as service to the Lord.",
  },
  {
    title: "Discernment Through the Word",
    categories: ["spirit", "soul"],
    tags: ["confusion", "truth", "spirit_low", "soul_low", "connection_to_god"],
    beatitudeThemes: ["Pure in heart", "Poor in spirit"],
    scriptureReferences: ["1 Thessalonians 5:19-22", "2 Peter 1:20-21", "Romans 10:17", "Luke 8:18"],
    safeSummary:
      "Growth requires testing voices by Scripture and learning to receive God's Word with faith.",
    resistancePattern:
      "The wrong voices can make confusion feel spiritual while pulling attention away from Christ.",
    reflectionQuestion:
      "What voice or input needs to be tested by God's Word?",
    practiceStep:
      "Read one Scripture slowly and ask what should be received, resisted, or obeyed.",
  },
  {
    title: "Love as the Fruit",
    categories: ["soul", "body"],
    tags: ["relationships", "service", "active_but_uncentered", "balanced_forming"],
    beatitudeThemes: ["Merciful", "Peacemakers", "Meekness"],
    scriptureReferences: ["1 Corinthians 13:1-7", "Galatians 5:22-23", "John 13:34-35"],
    safeSummary:
      "The deepest fruit of alignment is love formed by Christ, not impressive activity without love.",
    resistancePattern:
      "Service, worship, or discipline can lose alignment when love is absent or self-protection leads.",
    reflectionQuestion:
      "Where does love need to become more patient, humble, or generous?",
    practiceStep:
      "Choose one person and practice love in a concrete, costly, ordinary way.",
  },
  {
    title: "Hope in Resurrection",
    categories: ["spirit", "soul"],
    tags: ["suffering", "discouragement", "declining", "perseverance"],
    beatitudeThemes: ["Those who mourn", "Perseverance under resistance"],
    scriptureReferences: ["1 Peter 1:3-7", "1 Thessalonians 4:13-18", "Revelation 7:9-17", "1 Corinthians 15"],
    safeSummary:
      "Christian hope does not deny grief; it places grief inside Christ's resurrection promise.",
    resistancePattern:
      "Discouragement can shrink vision until present pain feels like the whole story.",
    reflectionQuestion:
      "Where do I need hope that is deeper than my current circumstances?",
    practiceStep:
      "Name one future promise of Christ and one faithful response for today.",
  },
];

const categoryKeys = ["spirit", "soul", "body"];
const genericSubcategoryNames = new Set(["Spirit", "Soul", "Body"]);

function clampScore(value) {
  return Math.max(0, Math.min(10, Number(value) || 0));
}

function normalizeCategoryName(categoryName) {
  const value = String(categoryName || "").toLowerCase();
  return categoryKeys.includes(value) ? value : null;
}

function hasSpecificSubcategory(subcategoryName) {
  return Boolean(subcategoryName && !genericSubcategoryNames.has(String(subcategoryName)));
}

function getTrend(current, previous) {
  if (!previous) return "new";
  const change = clampScore(current.total) - clampScore(previous.total ?? previous.overallScore ?? previous.alignment_score);
  if (change > 0.15) return "improving";
  if (change < -0.15) return "declining";
  return "steady";
}

function getLargestImbalance(results) {
  const values = [
    ["spirit", clampScore(results?.spirit)],
    ["soul", clampScore(results?.soul)],
    ["body", clampScore(results?.body)],
  ];
  const highest = values.reduce((best, item) => (item[1] > best[1] ? item : best), values[0]);
  const lowest = values.reduce((best, item) => (item[1] < best[1] ? item : best), values[0]);
  return {
    highest: highest[0],
    lowest: lowest[0],
    spread: highest[1] - lowest[1],
  };
}

function getScoreBand(value) {
  const score = clampScore(value);
  if (score >= 7) return "strong";
  if (score >= 4) return "forming";
  return "strained";
}

function getComplexScorePattern({ total, resistance, imbalance, weakest, strongest, trend }) {
  const weakestLabel = labels[weakest] || "your growth area";
  const strongestLabel = labels[strongest] || "your strongest area";
  const totalBand = getScoreBand(total);
  const resistanceBand = resistance >= 6 ? "high" : resistance >= 3 ? "moderate" : "low";
  const balanced = imbalance.spread < 1.2;
  const sharpImbalance = imbalance.spread >= 2.5;

  if (trend === "declining") {
    return {
      title: "Return to Center",
      alignmentSummary:
        "Your recent movement suggests something is pulling alignment away from the center. This is not a verdict; it is a clear place to return with honesty and without shame.",
      growthFocus: `${weakestLabel} needs attention first because it is carrying the clearest loss of steadiness.`,
      resistanceInsight:
        "Resistance is showing up as drift. Notice what has become harder to practice, easier to avoid, or quicker to justify.",
      suggestedNextStep: nextSteps[weakest],
      growthDirection:
        "Do not try to repair everything at once. Return to the center, name what changed, and take one faithful step in the weakest area.",
      whyPathDetail:
        "The path is shaped by recent decline, so the guidance emphasizes return, clarity, and one concrete response rather than intensity.",
    };
  }

  if (totalBand === "strained" && resistanceBand === "high") {
    return {
      title: "Rebuild from the Center",
      alignmentSummary:
        "Your scores show low alignment with strong resistance. Growth should begin gently and centrally, not with pressure to fix every area at once.",
      growthFocus: `${weakestLabel} is the first place to rebuild because it is carrying the strongest resistance signal.`,
      resistanceInsight:
        "Resistance is loud enough that it may feel like identity. Treat it instead as a signal showing where light and support are needed.",
      suggestedNextStep: nextSteps[weakest],
      growthDirection:
        "Begin with one small act of return. Let faithfulness become visible before trying to measure major change.",
      whyPathDetail:
        "The path is selected around high resistance and low alignment, so the next step stays small, concrete, and restorative.",
    };
  }

  if (strongest === "body" && weakest !== "body") {
    return {
      title: "Active but Uncentered",
      alignmentSummary:
        "Your outward life may be functioning better than the inner or spiritual center. Growth begins by letting action flow from truth instead of performance.",
      growthFocus: `${weakestLabel} needs to be brought back under the center so outward action is not carrying more than it should.`,
      resistanceInsight:
        "Resistance may hide inside productivity, responsibility, or visible follow-through while the deeper life needs attention.",
      suggestedNextStep:
        weakest === "spirit"
          ? "Pause before one responsibility today and bring it to God before acting."
          : "Name one thought or emotion underneath your activity and bring it back to truth.",
      growthDirection:
        "Let the inner source be strengthened before adding more output. Alignment deepens when action follows from the center.",
      whyPathDetail:
        "The path is shaped by strong outward action paired with an inner or spiritual growth area.",
    };
  }

  if (strongest === "spirit" && weakest === "body" && sharpImbalance) {
    return {
      title: "Conviction into Practice",
      alignmentSummary:
        "Your spiritual center shows strength, but the body score suggests conviction may not yet be becoming steady action.",
      growthFocus:
        "Body is the growth area because the next season is about making what is true visible through one repeated practice.",
      resistanceInsight:
        "Resistance may appear as delay, inconsistency, fatigue, or knowing the next right thing without embodying it.",
      suggestedNextStep: "Choose one small embodied practice today and complete it before adding another goal.",
      growthDirection:
        "Let conviction become visible through one faithful rhythm. Small obedience will carry more weight than a large plan.",
      whyPathDetail:
        "The path is selected because Spirit is comparatively strong while Body is carrying the clearest gap.",
    };
  }

  if (weakest === "soul") {
    return {
      title: "Truth Becoming Steady",
      alignmentSummary:
        "Your inner life is carrying the clearest growth signal. The work is not only to think differently, but to let truth become steady in identity, emotion, and response.",
      growthFocus:
        "Soul is the focus because thoughts, emotions, or identity may be influencing the rest of the structure.",
      resistanceInsight:
        "Resistance may show up as rumination, emotional reactivity, comparison, confusion, or a story about yourself that is not fully true.",
      suggestedNextStep: nextSteps.soul,
      growthDirection:
        "Bring one repeated thought or emotional pattern into God's light, then answer it with truth.",
      whyPathDetail:
        "The path is selected because the inner life is carrying the clearest signal for growth.",
    };
  }

  if (balanced && totalBand === "strong" && resistanceBand === "low") {
    return {
      title: "Guard the Rhythm",
      alignmentSummary:
        "Your scores show a relatively steady structure. The next work is protection and attentiveness, not urgency.",
      growthFocus:
        "No single area is sharply out of alignment, so focus on guarding the practices that keep the center clear.",
      resistanceInsight:
        "Resistance is low. Watch for subtle drift rather than obvious breakdown.",
      suggestedNextStep:
        "Choose one practice that is helping you stay centered and protect it this week.",
      growthDirection:
        "Keep returning to the habits that make alignment sustainable. Growth here is faithfulness over time.",
      whyPathDetail:
        "The path is selected to protect alignment rather than respond to an urgent imbalance.",
    };
  }

  if (balanced && totalBand !== "strong") {
    return {
      title: "Whole Structure Attention",
      alignmentSummary:
        "Your scores are close together, which means growth may need a whole-structure rhythm rather than a single dramatic correction.",
      growthFocus:
        "Start with the weakest area, but keep the practice simple enough to support Spirit, Soul, and Body together.",
      resistanceInsight:
        "Resistance may be broad instead of concentrated. Look for the repeated pattern that affects more than one area.",
      suggestedNextStep: nextSteps[weakest],
      growthDirection:
        "Choose one small practice that helps the whole structure return toward the center.",
      whyPathDetail:
        "The path is selected because the scores are close together, so guidance emphasizes a simple rhythm across the whole structure.",
    };
  }

  if (trend === "improving") {
    return {
      title: "Strengthen What Is Working",
      alignmentSummary:
        "Your recent movement is encouraging. Growth now means strengthening what is already helping you return toward alignment.",
      growthFocus: `${weakestLabel} is still the focus, but ${strongestLabel} may help support the next faithful step.`,
      resistanceInsight:
        "Resistance is not gone, but it is becoming easier to name and answer with practice.",
      suggestedNextStep: nextSteps[weakest],
      growthDirection:
        "Repeat the practice that is bearing fruit, then connect it to one concrete step in the growth area.",
      whyPathDetail:
        "The path is selected to continue recent movement while still addressing the weakest area.",
    };
  }

  return {
    title: "Focused Growth",
    alignmentSummary:
      totalBand === "strong"
        ? "Your alignment shows real strength, with one area asking for focused attention."
        : "Your results show both alignment and resistance. Growth will come through steady attention, not pressure.",
    growthFocus: sharpImbalance
      ? `${weakestLabel} is carrying the greatest resistance compared with ${strongestLabel}. Focus there first.`
      : `${weakestLabel} is the clearest focus area for this check-in.`,
    resistanceInsight:
      resistanceBand === "high"
        ? "Resistance is high enough to notice clearly. Treat it as a signal to return attention to the center, not as a verdict."
        : resistanceBand === "moderate"
          ? "Resistance is present, but workable. Small faithful steps will matter more than intensity."
          : "Resistance is low. Protect the practices that are keeping alignment clear.",
    suggestedNextStep: nextSteps[weakest],
    growthDirection:
      "Let the next faithful response be specific enough to practice today and small enough to repeat.",
    whyPathDetail:
      "The path is selected from the clearest growth area, resistance level, score spread, and recent movement.",
  };
}

function getBiblicalGuidanceTags({
  total,
  resistance,
  imbalance,
  weakest,
  trend,
  lowestSubcategory,
  scorePatternTitle,
}) {
  const tags = new Set([weakest, `${weakest}_low`]);
  const subcategory = String(lowestSubcategory || "").toLowerCase();
  const pattern = String(scorePatternTitle || "").toLowerCase();

  if (getScoreBand(total) === "strained") tags.add("strained");
  if (resistance >= 6) tags.add("high_resistance");
  else if (resistance >= 3) tags.add("moderate_resistance");
  else tags.add("low_resistance");
  if (trend && trend !== "new") tags.add(trend);
  if ((imbalance?.spread || 0) < 1.2) tags.add("balanced_forming");
  if (subcategory.includes("relationship")) tags.add("relationships");
  if (subcategory.includes("discipline")) tags.add("discipline");
  if (subcategory.includes("self-control")) tags.add("self_control");
  if (subcategory.includes("thought")) tags.add("thought_life");
  if (subcategory.includes("identity")) tags.add("identity");
  if (subcategory.includes("emotional")) tags.add("emotional_stability");
  if (subcategory.includes("connection")) tags.add("connection_to_god");
  if (subcategory.includes("conviction")) tags.add("conviction");
  if (pattern.includes("uncentered")) tags.add("active_but_uncentered");
  if (pattern.includes("conviction")) tags.add("conviction_into_practice");
  if (pattern.includes("truth")) tags.add("truth_becoming_steady");
  if (pattern.includes("whole")) tags.add("balanced_forming");
  if (pattern.includes("return")) tags.add("return_to_center");
  if (pattern.includes("rebuild")) tags.add("strained");

  return [...tags];
}

function selectBiblicalGuidanceEntries(context) {
  const tags = getBiblicalGuidanceTags(context);
  const scored = biblicalGuidanceLibrary
    .map((entry, index) => {
      let score = 0;
      if (entry.categories?.includes(context.weakest)) score += 4;
      if (entry.categories?.includes(context.strongest)) score += 1;
      if (entry.beatitudeThemes?.includes(context.themeTitle)) score += 3;
      for (const tag of entry.tags || []) {
        if (tags.includes(tag)) score += 2;
      }
      return { entry, score, index };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index);

  return scored.slice(0, 3).map(({ entry }) => entry);
}

export function getBeatitudeThemeForSubcategory(subcategoryName, categoryName) {
  return subcategoryBeatitudeMap[subcategoryName] || categoryFallbackThemes[categoryName] || "Poor in spirit";
}

export function selectBeatitudeTheme({ results, subResults } = {}) {
  const imbalance = getLargestImbalance(results || {});
  const weakestCategory =
    normalizeCategoryName(results?.lowestCategory) ||
    normalizeCategoryName(subResults?.lowest?.category) ||
    imbalance.lowest ||
    "body";
  const subcategoryName = subResults?.lowest?.name;
  const subcategoryCategory = normalizeCategoryName(subResults?.lowest?.category) || weakestCategory;

  if (hasSpecificSubcategory(subcategoryName) && subcategoryCategory === weakestCategory) {
    return {
      title: getBeatitudeThemeForSubcategory(subcategoryName, subcategoryCategory),
      focusCategory: subcategoryCategory,
      focusSubcategory: subcategoryName,
      selectionReason: "subcategory",
      connectionText: `This Beatitude is connected to your ${labels[subcategoryCategory]} subcategory: ${subcategoryName}.`,
    };
  }

  return {
    title: categoryFallbackThemes[weakestCategory] || "Poor in spirit",
    focusCategory: weakestCategory,
    focusSubcategory: labels[weakestCategory],
    selectionReason: "category",
    connectionText: `This Beatitude is connected to your lowest area: ${labels[weakestCategory]}.`,
  };
}

export function generateDynamicGrowthGuidance({
  results,
  subResults,
  beatitudeTheme,
  history = [],
} = {}) {
  const total = clampScore(results?.total ?? results?.overallScore);
  const resistance = clampScore(results?.resistance ?? 10 - total);
  const imbalance = getLargestImbalance(results || {});
  const weakest =
    normalizeCategoryName(results?.lowestCategory) ||
    normalizeCategoryName(subResults?.lowest?.category) ||
    imbalance.lowest ||
    "body";
  const strongest =
    normalizeCategoryName(subResults?.highest?.category) ||
    imbalance.highest ||
    "spirit";
  const themeSelection = selectBeatitudeTheme({ results, subResults });
  const lowestSubcategory = themeSelection.focusSubcategory || subResults?.lowest?.name || labels[weakest];
  const themeTitle = themeSelection.title || beatitudeTheme?.title || "Poor in spirit";
  const theme = beatitudeGuidanceProfiles[themeTitle] || beatitudeGuidanceProfiles["Poor in spirit"];
  const previous = history?.[1] || null;
  const trend = getTrend(results || {}, previous);
  const scorePattern = getComplexScorePattern({ total, resistance, imbalance, weakest, strongest, trend });
  const biblicalGuidance = selectBiblicalGuidanceEntries({
    total,
    resistance,
    imbalance,
    weakest,
    strongest,
    trend,
    themeTitle,
    lowestSubcategory,
    scorePatternTitle: scorePattern.title,
  });
  const primaryBiblicalGuidance = biblicalGuidance[0] || null;

  let alignmentSummary =
    total >= 7
      ? "Your alignment is showing meaningful strength, with room to keep the center steady."
      : total >= 4
        ? "Your results show both alignment and resistance. Growth will come through steady attention, not pressure."
        : "Your current alignment is limited, but this is a starting point for return, clarity, and growth.";

  if (weakest === "spirit" && resistance >= 5) {
    alignmentSummary =
      "Resistance is most connected to the center right now. Begin with stillness, prayer, Scripture, and surrender before trying to correct everything outwardly.";
  } else if (strongest === "body" && weakest !== "body") {
    alignmentSummary =
      "Your outward action may be stronger than your inner alignment. Growth will come from returning performance, emotion, and thought back toward the center.";
  } else if (weakest === "soul") {
    alignmentSummary =
      "Your inner life is asking for steadiness. Growth will come through renewed thinking, honest identity, and emotional clarity.";
  }

  if (trend === "improving") {
    alignmentSummary += " Your recent movement is encouraging; keep practicing what is bringing you back into alignment.";
  } else if (trend === "declining") {
    alignmentSummary += " This does not define you; it shows where attention needs to return without shame.";
  } else if (trend === "steady") {
    alignmentSummary += " A steady pattern can still hold hidden growth, but it may need a more intentional next step.";
  }

  alignmentSummary = scorePattern.alignmentSummary || alignmentSummary;

  const growthFocus =
    scorePattern.growthFocus ||
    (imbalance.spread >= 2
      ? `${labels[weakest]} is carrying the greatest resistance compared with ${labels[strongest]}. Focus there first.`
      : `${labels[weakest]} is the clearest focus area for this check-in.`);

  const resistanceInsight =
    scorePattern.resistanceInsight ||
    (resistance >= 6
      ? "Resistance is high enough to notice clearly. Treat it as a signal to return attention to the center, not as a verdict."
      : resistance >= 3
        ? "Resistance is present, but workable. Small faithful steps will matter more than intensity."
        : "Resistance is low. Protect the practices that are keeping alignment clear.");

  return {
    alignmentSummary,
    growthFocus,
    resistanceInsight,
    suggestedNextStep: scorePattern.suggestedNextStep || theme.action || nextSteps[weakest],
    reflectionTone: trend === "declining" ? "grounding and corrective without shame" : theme.reflectionTone,
    recommendedPromptCategory: theme.promptCategory,
    growthDirection: scorePattern.growthDirection || theme.growthDirection,
    weakestArea: labels[weakest],
    strongestArea: labels[strongest],
    lowestSubcategory,
    largestImbalance: imbalance,
    trend,
    scorePatternTitle: scorePattern.title,
    scorePatternWhy: scorePattern.whyPathDetail,
    biblicalGuidance,
    primaryBiblicalGuidance,
    biblicalScriptureReferences: primaryBiblicalGuidance?.scriptureReferences || [],
    biblicalReflectionQuestion: primaryBiblicalGuidance?.reflectionQuestion,
    biblicalPracticeStep: primaryBiblicalGuidance?.practiceStep,
    beatitudeThemeTitle: themeTitle,
    beatitudeFocusCategory: labels[themeSelection.focusCategory] || labels[weakest],
    beatitudeFocusSubcategory: themeSelection.focusSubcategory,
    beatitudeSelectionReason: themeSelection.selectionReason,
    beatitudeConnection: themeSelection.connectionText,
    beatitudeScriptureReference: theme.scriptureReference,
    beatitudeScripture: theme.scripture,
    beatitudeMeaning: theme.meaning,
    beatitudeWhy: theme.whyThisTheme,
    beatitudeBeginnerHint: theme.beginnerHint,
    beatitudePractice: theme.action,
  };
}
