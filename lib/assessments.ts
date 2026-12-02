export type AssessmentOption = { id: string; label: string };
export type AssessmentQuestion = {
  id: string;
  text: string;
  type: "single" | "multiple" | "text";
  options?: AssessmentOption[];
  required: boolean;
};
export type AssessmentAnswers = Record<string, string | string[]>;

const options = (values: string[]) => values.map((label, index) => ({ id: `option-${index + 1}`, label }));

export const adhdAssessment = {
  id: "adhd",
  name: "ADHD Screening",
  duration: "3 min",
  description: "Focus, impulsivity, restlessness. Could it be ADHD?",
  questions: [
    { id: "wondered", text: "What made you wonder about ADHD?", type: "multiple", options: options(["I find it hard to focus or finish things", "I forget things a lot", "I feel restless or can't sit still", "I lose track of time or miss deadlines", "Someone close to me suggested it", "I saw something online that felt familiar", "A family member has ADHD", "School or work has been harder than it should be", "Something else"]), required: false },
    { id: "duration", text: "How long have you noticed this?", type: "single", options: options(["As long as I can remember", "Since school years", "Over the last few years", "Since a recent change in my life", "I'm not sure"]), required: false },
    { id: "where", text: "Where does it show up most?", type: "multiple", options: options(["Work or studies", "Home and daily routines", "Relationships", "Money and planning", "Sleep and energy", "Not sure"]), required: false },
    { id: "impact", text: "How much does it get in the way of daily life?", type: "single", options: options(["Not much", "Sometimes", "Often", "Almost every day"]), required: false },
    { id: "looked-before", text: "Have you looked into this before?", type: "single", options: options(["No, this is the first time", "I've taken an online quiz", "I've spoken to a doctor or counsellor", "I've had an assessment before"]), required: false },
    { id: "other-things", text: "Is there something else going on for you right now?", type: "multiple", options: options(["Stress or anxiety", "Low mood", "Poor sleep", "A big life change", "Nothing in particular", "I'd rather not say"]), required: false },
    { id: "anything-else", text: "Anything you'd like the psychologist to know?", type: "text", required: false },
  ] satisfies AssessmentQuestion[],
} as const;

export const assessmentCatalog = [
  adhdAssessment,
  { id: "anxiety", name: "Anxiety Assessment", duration: "3 min", description: "Beyond everyday stress. Understand what you're feeling." },
  { id: "depression", name: "Depression Screening", duration: "3 min", description: "Low mood, fatigue, disconnection. Check in with yourself." },
  { id: "ocd", name: "OCD Screening", duration: "4 min", description: "Intrusive thoughts, compulsive patterns. Understand them." },
];
