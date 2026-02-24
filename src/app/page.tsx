import Link from "next/link";
import {
  FileSearch,
  PenTool,
  Calculator,
  Shield,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Building2,
  Clock,
  Euro,
  ChevronRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background orbs */}
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          background: "var(--color-accent-gradient-start)",
          top: "-200px",
          right: "-200px",
        }}
      />
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: "var(--color-accent-secondary)",
          bottom: "10%",
          left: "-100px",
          animationDelay: "3s",
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Sparkles className="w-7 h-7 text-accent-primary" />
          <span className="text-xl font-bold text-gradient">FörderPilot</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/antrag" className="btn-secondary text-sm py-2 px-4">
            Anmelden
          </Link>
          <Link href="/antrag" className="btn-primary text-sm py-2 px-4">
            Kostenlos starten
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="max-w-3xl animate-fade-in">
          <div className="badge-success inline-flex items-center gap-2 mb-6">
            <CheckCircle2 className="w-4 h-4" />
            Rechtsanspruch für jedes Unternehmen in Deutschland
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Ihre <span className="text-gradient">Forschungszulage</span> –<br />
            in Minuten statt Wochen
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl leading-relaxed">
            FörderPilot analysiert Ihre FuE-Projekte und generiert optimale
            Antragstexte für die BSFZ. Bis zu{" "}
            <strong className="text-text-primary">4,2 Mio. € Förderung pro Jahr</strong> für
            KMU – ohne teuren Berater.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/antrag" className="btn-primary text-center flex items-center justify-center gap-2">
              Jetzt Antrag vorbereiten
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#so-funktionierts" className="btn-secondary text-center flex items-center justify-center gap-2">
              So funktioniert&apos;s
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 animate-fade-in-delay-2">
          {[
            { icon: Euro, value: "25–35%", label: "der FuE-Kosten erstattet" },
            {
              icon: Building2,
              value: "Alle",
              label: "Branchen & Unternehmensgrößen",
            },
            { icon: Clock, value: "4 Jahre", label: "rückwirkend beantragbar" },
            { icon: Calculator, value: "€0", label: "Antragsgebühren bei der BSFZ" },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-5 text-center">
              <stat.icon className="w-6 h-6 text-accent-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        id="so-funktionierts"
        className="relative z-10 py-24 border-t border-border"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            In <span className="text-gradient">3 Schritten</span> zum
            BSFZ-Antrag
          </h2>
          <p className="text-text-secondary text-center max-w-2xl mx-auto mb-16">
            Unser KI-Assistent führt Sie durch den Antragsprozess und generiert
            Texte, die die BSFZ-Prüfkriterien optimal adressieren.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: FileSearch,
                title: "Projekt beschreiben",
                desc: "Beantworten Sie unseren geführten Fragebogen zu Ihrem FuE-Vorhaben. Optional: Laden Sie Projektdokumente hoch, die KI extrahiert die relevanten Infos.",
              },
              {
                step: "02",
                icon: Sparkles,
                title: "KI generiert Antragstexte",
                desc: "Unsere KI erstellt optimale Texte für alle 5 BSFZ-Felder – innerhalb der Zeichenlimits, mit Fokus auf Neuartigkeit, Risiko und Planmäßigkeit.",
              },
              {
                step: "03",
                icon: PenTool,
                title: "Prüfen & einreichen",
                desc: "Bearbeiten Sie die Texte im Editor, prüfen Sie die Kriterien-Abdeckung und kopieren Sie alles ins BSFZ-Portal.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="glass-card p-8 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm font-bold text-accent-secondary">
                    {item.step}
                  </span>
                  <item.icon className="w-6 h-6 text-accent-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Was FörderPilot <span className="text-gradient">besser macht</span>
          </h2>
          <p className="text-text-secondary text-center max-w-2xl mx-auto mb-16">
            Entwickelt anhand der offiziellen BSFZ-Bewertungskriterien und
            Beispielanträge.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Sparkles,
                title: "BSFZ-optimierte Textgenerierung",
                desc: "Die KI kennt die Bewertungskriterien der BSFZ und vermeidet typische Ablehnungsgründe wie Marketing-Sprache oder fehlende Fachtiefe.",
                badge: "Kern-Feature",
              },
              {
                icon: FileSearch,
                title: "Förderfähigkeits-Check",
                desc: "Ampel-System prüft Ihr Vorhaben gegen Neuartigkeit, Risiko und Planmäßigkeit – inkl. IKT-spezifische Ausschlusskriterien.",
                badge: null,
              },
              {
                icon: Calculator,
                title: "Förderrechner",
                desc: "Berechnen Sie sofort Ihre potenzielle Fördersumme. Mit KMU-Bonus (35%), Auftragsforschung und rückwirkender Beantragung.",
                badge: null,
              },
              {
                icon: Shield,
                title: "Datenschutz Made in Germany",
                desc: "Hosting in der EU, DSGVO-konform, keine Nutzung Ihrer Daten für KI-Training. Ihre FuE-Geheimnisse bleiben bei Ihnen.",
                badge: null,
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass-card p-8 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <feature.icon className="w-6 h-6 text-accent-primary" />
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  {feature.badge && (
                    <span className="badge-success text-xs ml-auto">
                      {feature.badge}
                    </span>
                  )}
                </div>
                <p className="text-text-secondary leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Bereit für Ihre{" "}
            <span className="text-gradient">Forschungszulage</span>?
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            Kostenloser Förderfähigkeits-Check. Keine Registrierung nötig.
          </p>
          <Link href="/antrag" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
            Jetzt Projekt prüfen
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-text-muted text-sm mt-6">
            Hinweis: FörderPilot erstellt Vorschläge. Die Verantwortung für die
            Richtigkeit des Antrags liegt beim Antragsteller.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-primary" />
            <span className="font-semibold text-gradient">FörderPilot</span>
          </div>
          <p className="text-text-muted text-sm">
            © 2026 FörderPilot. Keine Steuerberatung. Alle Angaben ohne Gewähr.
          </p>
        </div>
      </footer>
    </div>
  );
}
