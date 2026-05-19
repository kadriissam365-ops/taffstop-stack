// Jalons santé OMS / Tabac Info Service
export type Milestone = {
  thresholdSeconds: number;
  emoji: string;
  title: string;
  description: string;
};

export const HEALTH_MILESTONES: Milestone[] = [
  {
    thresholdSeconds: 20 * 60,
    emoji: "💓",
    title: "20 minutes",
    description: "Ta tension et ton rythme cardiaque reviennent à la normale.",
  },
  {
    thresholdSeconds: 8 * 60 * 60,
    emoji: "🩸",
    title: "8 heures",
    description:
      "Le taux de nicotine dans ton sang a baissé de 50%. L'oxygène remonte.",
  },
  {
    thresholdSeconds: 24 * 60 * 60,
    emoji: "🌬️",
    title: "24 heures",
    description: "Le monoxyde de carbone a été éliminé de ton corps.",
  },
  {
    thresholdSeconds: 48 * 60 * 60,
    emoji: "👅",
    title: "48 heures",
    description: "Ton goût et ton odorat reviennent. La nicotine est éliminée.",
  },
  {
    thresholdSeconds: 72 * 60 * 60,
    emoji: "🫁",
    title: "72 heures",
    description: "Respirer devient plus facile, tes bronches se détendent.",
  },
  {
    thresholdSeconds: 7 * 24 * 60 * 60,
    emoji: "✨",
    title: "1 semaine",
    description: "Le risque de crise cardiaque commence à diminuer.",
  },
  {
    thresholdSeconds: 14 * 24 * 60 * 60,
    emoji: "🚴",
    title: "2 semaines",
    description: "Ta circulation s'améliore, marcher devient plus facile.",
  },
  {
    thresholdSeconds: 30 * 24 * 60 * 60,
    emoji: "💪",
    title: "1 mois",
    description: "Toux et essoufflement diminuent fortement.",
  },
  {
    thresholdSeconds: 90 * 24 * 60 * 60,
    emoji: "🌟",
    title: "3 mois",
    description: "Ta capacité pulmonaire s'améliore de jusqu'à 30%.",
  },
  {
    thresholdSeconds: 180 * 24 * 60 * 60,
    emoji: "🛡️",
    title: "6 mois",
    description: "Toux, sinus, fatigue : tous diminuent significativement.",
  },
  {
    thresholdSeconds: 365 * 24 * 60 * 60,
    emoji: "❤️",
    title: "1 an",
    description: "Ton risque d'infarctus est divisé par 2.",
  },
  {
    thresholdSeconds: 5 * 365 * 24 * 60 * 60,
    emoji: "🧠",
    title: "5 ans",
    description: "Risque d'AVC redescendu au niveau d'un non-fumeur.",
  },
  {
    thresholdSeconds: 10 * 365 * 24 * 60 * 60,
    emoji: "🎯",
    title: "10 ans",
    description: "Risque de cancer du poumon divisé par 2.",
  },
  {
    thresholdSeconds: 15 * 365 * 24 * 60 * 60,
    emoji: "🏆",
    title: "15 ans",
    description: "Tu es désormais au même niveau de risque qu'un non-fumeur.",
  },
];

export const CIGS_PER_PACK = 20;
export const MINUTES_LOST_PER_CIG = 11;
