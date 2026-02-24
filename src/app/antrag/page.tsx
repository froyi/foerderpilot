"use client";

import { useState } from "react";
import {
    Sparkles,
    ArrowLeft,
    ArrowRight,
    Lightbulb,
    FlaskConical,
    Wrench,
    Users,
    Building,
    Building2,
    Target,
    Search,
    ListChecks,
    AlertTriangle,
    Euro,
    CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { ProjectData, initialProjectData } from "@/lib/types";
import EligibilityCheck from "@/components/EligibilityCheck";
import ApplicationEditor from "@/components/ApplicationEditor";

const STEPS = [
    { id: 1, label: "Grundlagen", icon: Lightbulb },
    { id: 2, label: "Ziel & Problem", icon: Target },
    { id: 3, label: "Stand der Technik", icon: Search },
    { id: 4, label: "Arbeitsschritte", icon: ListChecks },
    { id: 5, label: "Risiken", icon: AlertTriangle },
    { id: 6, label: "Kosten", icon: Euro },
];

export default function AntragPage() {
    const [step, setStep] = useState(1);
    const [data, setData] = useState<ProjectData>(initialProjectData);
    const [showResults, setShowResults] = useState(false);
    const [showEditor, setShowEditor] = useState(false);

    const updateField = (field: keyof ProjectData, value: string) => {
        setData((prev) => ({ ...prev, [field]: value }));
    };

    const canProceed = (): boolean => {
        switch (step) {
            case 1:
                return data.projectType !== "" && data.projectTitle.trim().length > 0;
            case 2:
                return (
                    data.problemDescription.trim().length > 0 &&
                    data.targetGoal.trim().length > 0
                );
            case 3:
                return (
                    data.currentSolutions.trim().length > 0 &&
                    data.whatIsDifferent.trim().length > 0
                );
            case 4:
                return data.workSteps.trim().length > 0;
            case 5:
                return data.technicalRisks.trim().length > 0;
            case 6:
                return true;
            default:
                return false;
        }
    };

    const handleNext = () => {
        if (step < 6) {
            setStep(step + 1);
        } else {
            setShowResults(true);
        }
    };

    if (showEditor) {
        return <ApplicationEditor projectData={data} onBack={() => setShowEditor(false)} />;
    }

    if (showResults) {
        return (
            <EligibilityCheck
                projectData={data}
                onBack={() => setShowResults(false)}
                onContinue={() => setShowEditor(true)}
            />
        );
    }

    return (
        <div className="min-h-screen relative">
            {/* Nav */}
            <nav className="flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
                <Link href="/" className="flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-accent-primary" />
                    <span className="text-lg font-bold text-gradient">FörderPilot</span>
                </Link>
            </nav>

            {/* Progress */}
            <div className="max-w-4xl mx-auto px-6 md:px-12 mb-8">
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {STEPS.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => s.id <= step && setStep(s.id)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${s.id === step
                                    ? "bg-accent-primary/20 text-accent-primary-hover border border-accent-primary/30"
                                    : s.id < step
                                        ? "bg-success/10 text-success border border-success/20"
                                        : "text-text-muted border border-transparent"
                                }`}
                        >
                            {s.id < step ? (
                                <CheckCircle2 className="w-4 h-4 text-success" />
                            ) : (
                                <s.icon className="w-4 h-4" />
                            )}
                            <span className="hidden sm:inline">{s.label}</span>
                            <span className="sm:hidden">{s.id}</span>
                        </button>
                    ))}
                </div>
                <div className="w-full bg-bg-card rounded-full h-1.5 mt-3">
                    <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                            width: `${(step / 6) * 100}%`,
                            background:
                                "linear-gradient(90deg, var(--color-accent-gradient-start), var(--color-accent-gradient-end))",
                        }}
                    />
                </div>
            </div>

            {/* Form */}
            <div className="max-w-4xl mx-auto px-6 md:px-12 pb-24">
                <div className="glass-card p-8 md:p-10 animate-fade-in" key={step}>
                    {/* Step 1: Basics */}
                    {step === 1 && (
                        <>
                            <h2 className="text-2xl font-bold mb-2">Grundlagen</h2>
                            <p className="text-text-secondary mb-8">
                                Erzählen Sie uns von Ihrem Vorhaben.
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-3">
                                        Welche Art von FuE-Vorhaben?
                                    </label>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {[
                                            { value: "product", label: "Produkt", icon: FlaskConical },
                                            { value: "process", label: "Verfahren", icon: Wrench },
                                            { value: "service", label: "Dienstleistung", icon: Users },
                                        ].map((opt) => (
                                            <button
                                                key={opt.value}
                                                onClick={() =>
                                                    updateField(
                                                        "projectType",
                                                        opt.value as ProjectData["projectType"]
                                                    )
                                                }
                                                className={`p-4 rounded-xl border transition-all text-left cursor-pointer ${data.projectType === opt.value
                                                        ? "border-accent-primary bg-accent-primary/10"
                                                        : "border-border bg-bg-input hover:border-border-focus/50"
                                                    }`}
                                            >
                                                <opt.icon className="w-5 h-5 mb-2 text-accent-secondary" />
                                                <span className="font-medium">{opt.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Arbeitstitel des Vorhabens
                                    </label>
                                    <input
                                        type="text"
                                        value={data.projectTitle}
                                        onChange={(e) => updateField("projectTitle", e.target.value)}
                                        placeholder="z.B. KI-gestützte prädiktive Wartung für Industrieanlagen"
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-3">
                                        Unternehmensgröße
                                    </label>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {[
                                            {
                                                value: "solo",
                                                label: "Einzelunternehmer",
                                                icon: Users,
                                                sub: "1 Person",
                                            },
                                            {
                                                value: "kmu",
                                                label: "KMU",
                                                icon: Building,
                                                sub: "< 250 Mitarbeiter → 35% Förderung",
                                            },
                                            {
                                                value: "large",
                                                label: "Großunternehmen",
                                                icon: Building2,
                                                sub: "≥ 250 Mitarbeiter → 25% Förderung",
                                            },
                                        ].map((opt) => (
                                            <button
                                                key={opt.value}
                                                onClick={() =>
                                                    updateField(
                                                        "companySize",
                                                        opt.value as ProjectData["companySize"]
                                                    )
                                                }
                                                className={`p-4 rounded-xl border transition-all text-left cursor-pointer ${data.companySize === opt.value
                                                        ? "border-accent-primary bg-accent-primary/10"
                                                        : "border-border bg-bg-input hover:border-border-focus/50"
                                                    }`}
                                            >
                                                <opt.icon className="w-5 h-5 mb-2 text-accent-secondary" />
                                                <span className="font-medium block">{opt.label}</span>
                                                <span className="text-xs text-text-muted">
                                                    {opt.sub}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Step 2: Problem & Goal */}
                    {step === 2 && (
                        <>
                            <h2 className="text-2xl font-bold mb-2">Ziel & Problemstellung</h2>
                            <p className="text-text-secondary mb-8">
                                Was soll mit dem Vorhaben erreicht werden? Welche
                                Herausforderung soll gelöst werden?
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Welches Problem löst Ihr Vorhaben?
                                    </label>
                                    <textarea
                                        value={data.problemDescription}
                                        onChange={(e) =>
                                            updateField("problemDescription", e.target.value)
                                        }
                                        rows={5}
                                        placeholder="Beschreiben Sie die Herausforderung oder Wissenslücke, die mit dem Vorhaben adressiert wird..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                    <p className="text-xs text-text-muted mt-1">
                                        💡 Tipp: Beschreiben Sie konkrete technische
                                        Herausforderungen, nicht wirtschaftliche Ziele.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Was ist das angestrebte Ziel?
                                    </label>
                                    <textarea
                                        value={data.targetGoal}
                                        onChange={(e) => updateField("targetGoal", e.target.value)}
                                        rows={5}
                                        placeholder="Beschreiben Sie das anvisierte Produkt/Verfahren und dessen Funktionsweise..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                    <p className="text-xs text-text-muted mt-1">
                                        💡 Tipp: Benennen Sie wesentliche Eigenschaften und legen
                                        Sie Lösungsstrategien dar.
                                    </p>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Step 3: State of the Art */}
                    {step === 3 && (
                        <>
                            <h2 className="text-2xl font-bold mb-2">Stand der Technik</h2>
                            <p className="text-text-secondary mb-8">
                                Inwieweit hebt sich Ihr Vorhaben vom aktuellen Stand der Technik
                                ab?
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Was gibt es bisher am Markt?
                                    </label>
                                    <textarea
                                        value={data.currentSolutions}
                                        onChange={(e) =>
                                            updateField("currentSolutions", e.target.value)
                                        }
                                        rows={4}
                                        placeholder="Beschreiben Sie bestehende Lösungen und Produkte auf dem Markt..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Was macht Ihr Ansatz anders/neuartig?
                                    </label>
                                    <textarea
                                        value={data.whatIsDifferent}
                                        onChange={(e) =>
                                            updateField("whatIsDifferent", e.target.value)
                                        }
                                        rows={4}
                                        placeholder="Beschreiben Sie konkret die Abgrenzung zu bestehenden Lösungen und eigenen Vorgängerprodukten..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                    <p className="text-xs text-text-muted mt-1">
                                        💡 Tipp: Vermeiden Sie Pauschalaussagen. Beschreiben Sie
                                        technisch, was sich konkret unterscheidet.
                                    </p>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Step 4: Work Steps */}
                    {step === 4 && (
                        <>
                            <h2 className="text-2xl font-bold mb-2">
                                Beschreibung der Arbeiten
                            </h2>
                            <p className="text-text-secondary mb-8">
                                Welche konkreten FuE-Tätigkeiten werden durchgeführt?
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Arbeitsschritte und Methodik
                                    </label>
                                    <textarea
                                        value={data.workSteps}
                                        onChange={(e) => updateField("workSteps", e.target.value)}
                                        rows={6}
                                        placeholder="Beschreiben Sie die durchgeführten Arbeiten systematisch – welche Schritte, welche Methoden, welche Tests..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                    <p className="text-xs text-text-muted mt-1">
                                        💡 Tipp: Beschreiben Sie aufeinander aufbauende
                                        Arbeitsschritte mit fachlicher Tiefe. Keine
                                        Marketing-Formulierungen.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Eingesetzte Technologien / Methoden (optional)
                                    </label>
                                    <textarea
                                        value={data.methods}
                                        onChange={(e) => updateField("methods", e.target.value)}
                                        rows={3}
                                        placeholder="z.B. spezifische Algorithmen, Frameworks, Messverfahren, Simulationstools..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Step 5: Risks */}
                    {step === 5 && (
                        <>
                            <h2 className="text-2xl font-bold mb-2">
                                Wissenschaftliche & technische Risiken
                            </h2>
                            <p className="text-text-secondary mb-8">
                                Welche Unwägbarkeiten bestehen? Woran könnte das Vorhaben
                                scheitern?
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Technische Risiken und Herausforderungen
                                    </label>
                                    <textarea
                                        value={data.technicalRisks}
                                        onChange={(e) =>
                                            updateField("technicalRisks", e.target.value)
                                        }
                                        rows={5}
                                        placeholder="Beschreiben Sie wissenschaftliche oder technische Hemmnisse, die die Zielerreichung gefährden..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                    <p className="text-xs text-text-muted mt-1">
                                        ⚠️ Wichtig: Nur technische/wissenschaftliche Risiken –
                                        wirtschaftliche Risiken sind nicht relevant.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-2">
                                        Woran könnte der Ansatz scheitern? (optional)
                                    </label>
                                    <textarea
                                        value={data.whatCouldFail}
                                        onChange={(e) =>
                                            updateField("whatCouldFail", e.target.value)
                                        }
                                        rows={3}
                                        placeholder="z.B. Leistungsgrenzen, Algorithmenstabilität, Datenqualität, Materialeigenschaften..."
                                        className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors resize-none"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 p-4 rounded-xl bg-warning/5 border border-warning/20">
                                <p className="text-sm text-warning">
                                    <strong>IKT-Hinweis:</strong> Reine Software-Portierungen,
                                    Konfigurationen bestehender Software, Debugging und
                                    baukastenbasierte Lösungen sind{" "}
                                    <strong>nicht förderfähig</strong>.
                                </p>
                            </div>
                        </>
                    )}

                    {/* Step 6: Financials */}
                    {step === 6 && (
                        <>
                            <h2 className="text-2xl font-bold mb-2">Kosten & Zeitraum</h2>
                            <p className="text-text-secondary mb-8">
                                Für eine erste Förder-Schätzung (optional, aber empfohlen).
                            </p>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">
                                            Jährliche FuE-Personalkosten (€)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.yearlyRnDSalaries}
                                            onChange={(e) =>
                                                updateField("yearlyRnDSalaries", e.target.value)
                                            }
                                            placeholder="z.B. 250000"
                                            className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">
                                            Auftragsforschung (€, optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.contractResearch}
                                            onChange={(e) =>
                                                updateField("contractResearch", e.target.value)
                                            }
                                            placeholder="z.B. 50000"
                                            className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-focus transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">
                                            Projektbeginn
                                        </label>
                                        <input
                                            type="date"
                                            value={data.projectStartDate}
                                            onChange={(e) =>
                                                updateField("projectStartDate", e.target.value)
                                            }
                                            className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-border-focus transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">
                                            Projektende (geplant)
                                        </label>
                                        <input
                                            type="date"
                                            value={data.projectEndDate}
                                            onChange={(e) =>
                                                updateField("projectEndDate", e.target.value)
                                            }
                                            className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-border-focus transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Quick estimate */}
                                {data.yearlyRnDSalaries && (
                                    <FundingEstimate
                                        salaries={parseFloat(data.yearlyRnDSalaries) || 0}
                                        contracts={parseFloat(data.contractResearch) || 0}
                                        isKmu={data.companySize === "kmu" || data.companySize === "solo"}
                                    />
                                )}
                            </div>
                        </>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
                        <button
                            onClick={() => setStep(Math.max(1, step - 1))}
                            className={`btn-secondary flex items-center gap-2 ${step === 1 ? "opacity-50 pointer-events-none" : ""
                                }`}
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Zurück
                        </button>

                        <span className="text-text-muted text-sm">
                            Schritt {step} von 6
                        </span>

                        <button
                            onClick={handleNext}
                            disabled={!canProceed()}
                            className={`btn-primary flex items-center gap-2 ${!canProceed()
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                                }`}
                        >
                            {step === 6 ? "Prüfung starten" : "Weiter"}
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FundingEstimate({
    salaries,
    contracts,
    isKmu,
}: {
    salaries: number;
    contracts: number;
    isKmu: boolean;
}) {
    const rate = isKmu ? 0.35 : 0.25;
    const contractRate = 0.6;
    const basis = salaries + contracts * contractRate;
    const maxBasis = 12_000_000;
    const effectiveBasis = Math.min(basis, maxBasis);
    const funding = effectiveBasis * rate;

    const formatCurrency = (n: number) =>
        new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
        }).format(n);

    return (
        <div className="glass-card p-6 glow">
            <h3 className="text-lg font-semibold mb-4 text-gradient">
                Geschätzte Förderung
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <span className="text-text-muted">Personalkosten:</span>
                    <span className="block font-medium">{formatCurrency(salaries)}</span>
                </div>
                {contracts > 0 && (
                    <div>
                        <span className="text-text-muted">
                            Auftragsforschung (60%):
                        </span>
                        <span className="block font-medium">
                            {formatCurrency(contracts * contractRate)}
                        </span>
                    </div>
                )}
                <div>
                    <span className="text-text-muted">Bemessungsgrundlage:</span>
                    <span className="block font-medium">
                        {formatCurrency(effectiveBasis)}
                    </span>
                </div>
                <div>
                    <span className="text-text-muted">
                        Fördersatz ({isKmu ? "KMU 35%" : "25%"}):
                    </span>
                    <span className="block font-medium">{isKmu ? "35%" : "25%"}</span>
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-baseline gap-2">
                    <span className="text-text-secondary">Mögliche Förderung:</span>
                    <span className="text-3xl font-bold text-gradient">
                        {formatCurrency(funding)}
                    </span>
                    <span className="text-text-muted text-sm">/ Jahr</span>
                </div>
            </div>
        </div>
    );
}
