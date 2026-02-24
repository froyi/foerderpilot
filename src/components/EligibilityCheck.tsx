"use client";

import {
    CheckCircle2,
    AlertTriangle,
    XCircle,
    ArrowLeft,
    ArrowRight,
    Sparkles,
    Info,
} from "lucide-react";
import { ProjectData, EligibilityResult } from "@/lib/types";
import { useMemo } from "react";
import Link from "next/link";

// IKT exclusion keywords
const IKT_EXCLUSION_PATTERNS = [
    { pattern: /portierung|migrierung|migration/i, label: "Software-Portierung" },
    { pattern: /konfiguration|einführung.*software|setup/i, label: "Einführung/Konfiguration bestehender Software" },
    { pattern: /debugging|fehlerbehebung|bugfix/i, label: "Debugging / Fehlerbehebung" },
    { pattern: /baukasten|low.?code|no.?code|wordpress|shopify/i, label: "Baukastenbasierte Lösung" },
    { pattern: /routine.*entwicklung|standard.*entwicklung/i, label: "Routinemäßige Entwicklung" },
];

function analyzeEligibility(data: ProjectData): EligibilityResult {
    const allText = [
        data.problemDescription,
        data.targetGoal,
        data.currentSolutions,
        data.whatIsDifferent,
        data.workSteps,
        data.methods,
        data.technicalRisks,
        data.whatCouldFail,
    ].join(" ");

    // Neuartigkeit
    const noveltyIndicators = [
        data.whatIsDifferent.length > 50,
        data.currentSolutions.length > 30,
        /neuartig|innovativ|erstmalig|neu.*ansatz|beyond.*state|über.*hinaus/i.test(allText),
        /abgrenz|unterschied|anders.*als|wesentlich.*verbesser/i.test(allText),
    ];
    const noveltyScore = noveltyIndicators.filter(Boolean).length;

    // Risiko
    const riskIndicators = [
        data.technicalRisks.length > 50,
        /risiko|unsicherheit|unwägbar|scheitern|gefährden|herausforderung/i.test(allText),
        /algorith|leistungsgrenz|stabilität|genauigkeit|skalier|komplex/i.test(allText),
        data.whatCouldFail.length > 20,
    ];
    const riskScore = riskIndicators.filter(Boolean).length;

    // Planmäßigkeit
    const planIndicators = [
        data.workSteps.length > 80,
        /phase|schritt|arbeitspaket|meilenstein|systematisch|methodik/i.test(allText),
        /test|prototyp|validier|evalui|verif/i.test(allText),
        data.methods.length > 20,
    ];
    const planScore = planIndicators.filter(Boolean).length;

    const scoreToColor = (s: number): "green" | "yellow" | "red" =>
        s >= 3 ? "green" : s >= 2 ? "yellow" : "red";

    // IKT warnings
    const iktWarnings: string[] = [];
    for (const ex of IKT_EXCLUSION_PATTERNS) {
        if (ex.pattern.test(allText)) {
            iktWarnings.push(ex.label);
        }
    }

    const overall = Math.round(((noveltyScore + riskScore + planScore) / 12) * 100);

    return {
        novelty: scoreToColor(noveltyScore),
        risk: scoreToColor(riskScore),
        planfulness: scoreToColor(planScore),
        noveltyHint:
            noveltyScore < 3
                ? "Beschreiben Sie konkreter, was Ihren Ansatz vom Stand der Technik abgrenzt und was die wesentliche Neuerung ist."
                : "Die Neuartigkeit Ihres Vorhabens kommt gut zum Ausdruck.",
        riskHint:
            riskScore < 3
                ? "Benennen Sie konkrete wissenschaftliche/technische Risiken, die die Zielerreichung gefährden könnten."
                : "Technische Risiken sind nachvollziehbar beschrieben.",
        planfulnessHint:
            planScore < 3
                ? "Beschreiben Sie die Arbeitsschritte systematischer – mit Methodik, Phasen und erwarteten Ergebnissen."
                : "Planmäßige Durchführung ist erkennbar.",
        overallScore: overall,
        overallVerdict:
            overall >= 70
                ? "Gute Ausgangslage für einen BSFZ-Antrag"
                : overall >= 40
                    ? "Potenzial vorhanden – Beschreibung sollte an markierten Stellen verbessert werden"
                    : "Beschreibung muss deutlich verbessert werden, um BSFZ-Kriterien zu erfüllen",
        iktWarnings,
    };
}

export default function EligibilityCheck({
    projectData,
    onBack,
    onContinue,
}: {
    projectData: ProjectData;
    onBack: () => void;
    onContinue: () => void;
}) {
    const result = useMemo(() => analyzeEligibility(projectData), [projectData]);

    const StatusIcon = ({ status }: { status: "green" | "yellow" | "red" }) => {
        if (status === "green")
            return <CheckCircle2 className="w-6 h-6 text-success" />;
        if (status === "yellow")
            return <AlertTriangle className="w-6 h-6 text-warning" />;
        return <XCircle className="w-6 h-6 text-danger" />;
    };

    const StatusBadge = ({ status }: { status: "green" | "yellow" | "red" }) => {
        const label =
            status === "green"
                ? "Erfüllt"
                : status === "yellow"
                    ? "Nachbessern"
                    : "Nicht erkennbar";
        const cls =
            status === "green"
                ? "badge-success"
                : status === "yellow"
                    ? "badge-warning"
                    : "badge-danger";
        return <span className={cls}>{label}</span>;
    };

    return (
        <div className="min-h-screen relative">
            <nav className="flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
                <Link href="/" className="flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-accent-primary" />
                    <span className="text-lg font-bold text-gradient">FörderPilot</span>
                </Link>
            </nav>

            <div className="max-w-4xl mx-auto px-6 md:px-12 pb-24">
                <h1 className="text-3xl font-bold mb-2">Förderfähigkeits-Check</h1>
                <p className="text-text-secondary mb-8">
                    Einschätzung basierend auf Ihren Angaben und den BSFZ-Prüfkriterien.
                </p>

                {/* Overall Score */}
                <div className="glass-card p-8 mb-8 glow text-center">
                    <div className="text-6xl font-extrabold text-gradient mb-2">
                        {result.overallScore}%
                    </div>
                    <p className="text-text-secondary text-lg">{result.overallVerdict}</p>
                </div>

                {/* Criteria */}
                <div className="space-y-4 mb-8">
                    {[
                        {
                            label: "Neuartigkeit",
                            status: result.novelty,
                            hint: result.noveltyHint,
                            desc: "Gewinnung neuer Kenntnisse oder neuartige Nutzung vorhandener Erkenntnisse",
                        },
                        {
                            label: "Risiko / Unwägbarkeit",
                            status: result.risk,
                            hint: result.riskHint,
                            desc: "Wissenschaftliche/technische Hemmnisse, die die Zielerreichung gefährden",
                        },
                        {
                            label: "Planmäßigkeit",
                            status: result.planfulness,
                            hint: result.planfulnessHint,
                            desc: "Genau definierte Aufgaben mit klar festgelegten Zielen und Arbeitsplanung",
                        },
                    ].map((c, i) => (
                        <div key={i} className="glass-card p-6">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <StatusIcon status={c.status} />
                                    <div>
                                        <h3 className="font-semibold text-lg">{c.label}</h3>
                                        <p className="text-text-muted text-sm">{c.desc}</p>
                                    </div>
                                </div>
                                <StatusBadge status={c.status} />
                            </div>
                            <div className="mt-3 p-3 rounded-lg bg-bg-input text-sm text-text-secondary flex items-start gap-2">
                                <Info className="w-4 h-4 mt-0.5 shrink-0 text-accent-secondary" />
                                {c.hint}
                            </div>
                        </div>
                    ))}
                </div>

                {/* IKT Warnings */}
                {result.iktWarnings.length > 0 && (
                    <div className="glass-card p-6 mb-8 border-warning/30">
                        <h3 className="font-semibold text-warning flex items-center gap-2 mb-3">
                            <AlertTriangle className="w-5 h-5" />
                            IKT-Ausschluss-Hinweise
                        </h3>
                        <p className="text-text-secondary text-sm mb-3">
                            Folgende Begriffe in Ihren Beschreibungen könnten auf nicht
                            förderfähige Tätigkeiten hindeuten:
                        </p>
                        <ul className="space-y-2">
                            {result.iktWarnings.map((w, i) => (
                                <li key={i} className="text-sm flex items-center gap-2">
                                    <XCircle className="w-4 h-4 text-danger shrink-0" />
                                    <span>{w}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-text-muted text-xs mt-3">
                            Dies ist eine automatische Analyse. Prüfen Sie, ob Ihr Vorhaben
                            tatsächlich von diesen Ausschlüssen betroffen ist.
                        </p>
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between">
                    <button onClick={onBack} className="btn-secondary flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Angaben anpassen
                    </button>

                    <button onClick={onContinue} className="btn-primary flex items-center gap-2">
                        Antragstexte generieren
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                <p className="text-text-muted text-xs text-center mt-8">
                    Hinweis: Diese Einschätzung ersetzt keine rechtsverbindliche Prüfung.
                    Die endgültige Bewertung obliegt der BSFZ.
                </p>
            </div>
        </div>
    );
}
