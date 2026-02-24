"use client";

import { useState, useMemo, useCallback } from "react";
import {
    ArrowLeft,
    Copy,
    Check,
    Sparkles,
    Loader2,
    RefreshCw,
    AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import {
    ProjectData,
    GeneratedTexts,
    BSFZ_LIMITS,
    FIELD_LABELS,
    FIELD_QUESTIONS,
} from "@/lib/types";

function generateTextsFromData(data: ProjectData): GeneratedTexts {
    // This function generates draft texts from questionnaire data
    // In production, this would call an LLM API endpoint
    const projectTypeLabel =
        data.projectType === "product"
            ? "Produkt"
            : data.projectType === "process"
                ? "Verfahren"
                : "Dienstleistung";

    const title = `Entwicklung eines neuartigen ${data.projectType === "service" ? "einer neuartigen " : ""
        }${projectTypeLabel}${data.projectType === "service" ? "" : "s"
        }: ${data.projectTitle}`.slice(0, BSFZ_LIMITS.title);

    const goal = [
        data.targetGoal,
        "",
        `Herausforderung: ${data.problemDescription}`,
    ]
        .join("\n")
        .slice(0, BSFZ_LIMITS.goal);

    const stateOfArt = [
        `Bestehende Lösungen: ${data.currentSolutions}`,
        "",
        `Abgrenzung: ${data.whatIsDifferent}`,
    ]
        .join("\n")
        .slice(0, BSFZ_LIMITS.stateOfArt);

    const workDescription = [
        data.workSteps,
        data.methods ? `\nEingesetzte Methoden/Technologien: ${data.methods}` : "",
    ]
        .join("")
        .slice(0, BSFZ_LIMITS.workDescription);

    const risks = [
        data.technicalRisks,
        data.whatCouldFail
            ? `\nMögliche Scheiter-Szenarien: ${data.whatCouldFail}`
            : "",
    ]
        .join("")
        .slice(0, BSFZ_LIMITS.risks);

    return { title, goal, stateOfArt, workDescription, risks };
}

function CharCounter({ current, max }: { current: number; max: number }) {
    const ratio = current / max;
    const cls = ratio > 1 ? "over" : ratio > 0.9 ? "warn" : "ok";

    return (
        <span className={`char-counter ${cls}`}>
            {current} / {max}
        </span>
    );
}

export default function ApplicationEditor({
    projectData,
    onBack,
}: {
    projectData: ProjectData;
    onBack: () => void;
}) {
    const initialTexts = useMemo(
        () => generateTextsFromData(projectData),
        [projectData]
    );
    const [texts, setTexts] = useState<GeneratedTexts>(initialTexts);
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const updateText = useCallback(
        (field: keyof GeneratedTexts, value: string) => {
            setTexts((prev) => ({ ...prev, [field]: value }));
        },
        []
    );

    const copyToClipboard = async (field: keyof GeneratedTexts) => {
        await navigator.clipboard.writeText(texts[field]);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const copyAll = async () => {
        const allText = (Object.keys(BSFZ_LIMITS) as (keyof typeof BSFZ_LIMITS)[])
            .map((key) => `${FIELD_LABELS[key]}:\n${texts[key]}`)
            .join("\n\n---\n\n");
        await navigator.clipboard.writeText(allText);
        setCopiedField("all");
        setTimeout(() => setCopiedField(null), 2000);
    };

    const regenerateWithAI = async () => {
        setIsGenerating(true);
        // Simulate AI generation – in production, call /api/generate
        await new Promise((r) => setTimeout(r, 2000));
        // For now, just reset to the initial generated texts
        setTexts(generateTextsFromData(projectData));
        setIsGenerating(false);
    };

    const fields = Object.keys(BSFZ_LIMITS) as (keyof typeof BSFZ_LIMITS)[];

    return (
        <div className="min-h-screen relative">
            <nav className="flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
                <Link href="/" className="flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-accent-primary" />
                    <span className="text-lg font-bold text-gradient">FörderPilot</span>
                </Link>
                <div className="flex items-center gap-3">
                    <button
                        onClick={regenerateWithAI}
                        disabled={isGenerating}
                        className="btn-secondary text-sm py-2 px-4 flex items-center gap-2"
                    >
                        {isGenerating ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <RefreshCw className="w-4 h-4" />
                        )}
                        Neu generieren
                    </button>
                    <button
                        onClick={copyAll}
                        className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
                    >
                        {copiedField === "all" ? (
                            <Check className="w-4 h-4" />
                        ) : (
                            <Copy className="w-4 h-4" />
                        )}
                        {copiedField === "all" ? "Kopiert!" : "Alle kopieren"}
                    </button>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto px-6 md:px-12 pb-24">
                <h1 className="text-3xl font-bold mb-2">Antrags-Editor</h1>
                <p className="text-text-secondary mb-8">
                    Bearbeiten Sie die generierten Texte und kopieren Sie sie ins
                    BSFZ-Portal. Achten Sie auf die Zeichenlimits.
                </p>

                {isGenerating && (
                    <div className="glass-card p-8 mb-8 text-center glow">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-accent-primary" />
                        <p className="text-text-secondary">
                            KI generiert optimale Antragstexte...
                        </p>
                    </div>
                )}

                <div className="space-y-6">
                    {fields.map((field) => {
                        const maxLen = BSFZ_LIMITS[field];
                        const currentLen = texts[field].length;
                        const isOver = currentLen > maxLen;

                        return (
                            <div key={field} className="glass-card p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-semibold text-lg">
                                        {FIELD_LABELS[field]}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <CharCounter current={currentLen} max={maxLen} />
                                        <button
                                            onClick={() => copyToClipboard(field)}
                                            className="p-2 rounded-lg hover:bg-bg-card-hover transition-colors"
                                            title="In Zwischenablage kopieren"
                                        >
                                            {copiedField === field ? (
                                                <Check className="w-4 h-4 text-success" />
                                            ) : (
                                                <Copy className="w-4 h-4 text-text-muted" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {FIELD_QUESTIONS[field] && (
                                    <p className="text-text-muted text-xs mb-3 italic">
                                        BSFZ-Frage: &quot;{FIELD_QUESTIONS[field]}&quot;
                                    </p>
                                )}

                                <textarea
                                    value={texts[field]}
                                    onChange={(e) => updateText(field, e.target.value)}
                                    rows={field === "title" ? 2 : 8}
                                    className={`w-full bg-bg-input border rounded-xl px-4 py-3 text-text-primary focus:outline-none transition-colors resize-none font-mono text-sm leading-relaxed ${isOver
                                            ? "border-danger focus:border-danger"
                                            : "border-border focus:border-border-focus"
                                        }`}
                                />

                                {isOver && (
                                    <div className="flex items-center gap-2 mt-2 text-danger text-sm">
                                        <AlertTriangle className="w-4 h-4" />
                                        <span>
                                            {currentLen - maxLen} Zeichen zu viel. Kürzen Sie den
                                            Text.
                                        </span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between mt-10">
                    <button
                        onClick={onBack}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Zurück zur Prüfung
                    </button>

                    <button
                        onClick={copyAll}
                        className="btn-primary flex items-center gap-2"
                    >
                        {copiedField === "all" ? (
                            <Check className="w-4 h-4" />
                        ) : (
                            <Copy className="w-4 h-4" />
                        )}
                        {copiedField === "all"
                            ? "Alle Texte kopiert!"
                            : "Alle Texte kopieren"}
                    </button>
                </div>

                <p className="text-text-muted text-xs text-center mt-8">
                    Hinweis: FörderPilot erstellt Textvorschläge. Die Verantwortung für
                    die Richtigkeit des Antrags liegt beim Antragsteller. Bitte prüfen Sie
                    alle Angaben sorgfältig vor der Einreichung im BSFZ-Portal.
                </p>
            </div>
        </div>
    );
}
