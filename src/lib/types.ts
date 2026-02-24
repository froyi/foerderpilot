export interface ProjectData {
    // Step 1: Basics
    projectType: "product" | "process" | "service" | "";
    projectTitle: string;
    companySize: "solo" | "kmu" | "large" | "";
    employeeCount: string;

    // Step 2: Problem & Goal
    problemDescription: string;
    targetGoal: string;

    // Step 3: State of the Art
    currentSolutions: string;
    whatIsDifferent: string;

    // Step 4: Work Description
    workSteps: string;
    methods: string;

    // Step 5: Risks
    technicalRisks: string;
    whatCouldFail: string;

    // Step 6: Financials
    yearlyRnDSalaries: string;
    contractResearch: string;
    projectStartDate: string;
    projectEndDate: string;
}

export const initialProjectData: ProjectData = {
    projectType: "",
    projectTitle: "",
    companySize: "",
    employeeCount: "",
    problemDescription: "",
    targetGoal: "",
    currentSolutions: "",
    whatIsDifferent: "",
    workSteps: "",
    methods: "",
    technicalRisks: "",
    whatCouldFail: "",
    yearlyRnDSalaries: "",
    contractResearch: "",
    projectStartDate: "",
    projectEndDate: "",
};

export interface GeneratedTexts {
    title: string;
    goal: string;
    stateOfArt: string;
    workDescription: string;
    risks: string;
}

export interface EligibilityResult {
    novelty: "green" | "yellow" | "red";
    risk: "green" | "yellow" | "red";
    planfulness: "green" | "yellow" | "red";
    noveltyHint: string;
    riskHint: string;
    planfulnessHint: string;
    overallScore: number;
    overallVerdict: string;
    iktWarnings: string[];
}

export const BSFZ_LIMITS = {
    title: 200,
    goal: 1500,
    stateOfArt: 500,
    workDescription: 1000,
    risks: 1000,
} as const;

export const FIELD_LABELS: Record<keyof typeof BSFZ_LIMITS, string> = {
    title: "Titel des Vorhabens",
    goal: "Ziel / Problemstellung",
    stateOfArt: "Abgrenzung vom Stand der Technik",
    workDescription: "Beschreibung aller Arbeiten",
    risks: "Wissenschaftliche / technische Risiken",
};

export const FIELD_QUESTIONS: Record<keyof typeof BSFZ_LIMITS, string> = {
    title: "",
    goal: "Was ist das Ziel Ihres Vorhabens? Welche Herausforderung oder Problemstellung soll gelöst bzw. welche Wissenslücke geschlossen werden?",
    stateOfArt:
        "Inwieweit hebt sich das angestrebte Produkt, Verfahren oder die Dienstleistung vom Stand der Technik ab?",
    workDescription:
        "Welche Arbeiten werden durchgeführt, um der Herausforderung oder Problemstellung zu begegnen bzw. um die Wissenslücke zu schließen?",
    risks: "Welche wissenschaftlichen, technischen und/oder methodischen Unsicherheiten bestehen? Woran könnte der Ansatz scheitern?",
};
