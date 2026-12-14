import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Home, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";
import { LAB } from "@/lib/lab";
import { useT } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Mukkonam Labs – Welcome | முக்கோணம் லேப்ஸ்", "Welcome to Mukkonam Labs, a fully automated diagnostic laboratory in Mukkonam. Health packages from ₹550."),
  component: Index,
});

function Index() {
  const t = useT();
  const perks = [
    { icon: Sparkles, en: "Fully automated analyzers", ta: "முழு தானியங்கி இயந்திரங்கள்" },
    { icon: Clock, en: "Fast, same-day reports", ta: "விரைவான முடிவுகள்" },
    { icon: ShieldCheck, en: "Accurate & reliable", ta: "துல்லியமான, நம்பகமான முடிவுகள்" },
    { icon: Home, en: "Home sample collection", ta: "வீட்டிலேயே மாதிரி சேகரிப்பு" },
  ];
  return (
    <>
      <section className="relative overflow-hidden" style={{ backgroundImage: "var(--gradient-hero)" }}>
        <div className="container-site grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
              {t("Welcome · வணக்கம்", "வணக்கம் · Welcome")} 🙏
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-deep sm:text-5xl lg:text-6xl">
              {t("Your health, our responsibility.", "உங்கள் ஆரோக்கியம், எங்கள் பொறுப்பு.")}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              {t(
                "Welcome to Mukkonam Labs — a modern diagnostic laboratory with fully automated analyzers, led by R. Yaswin Prasath DPT, DMLT. Accurate results, better health.",
                "முக்கோணம் லேப்ஸ்-க்கு உங்களை அன்புடன் வரவேற்கிறோம். R. யஸ்வின் பிரசாத் DPT, DMLT அவர்களின் தலைமையில், முழு தானியங்கி இயந்திரங்களுடன் துல்லியமான பரிசோதனை முடிவுகள்.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/pricing" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-soft)]">
                {t("See packages & prices", "பேக்கேஜ் & கட்டணங்கள்")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border bg-card px-6 py-3 font-semibold">
                <MessageCircle className="h-4 w-4 text-whatsapp" /> {t("Book on WhatsApp", "WhatsApp-ல் பதிவு செய்ய")}
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md rounded-3xl bg-card p-8 shadow-[var(--shadow-soft)]">
            <img src={logo.url} alt="Mukkonam Labs" className="mx-auto w-full max-w-xs" fetchPriority="high" />
            <p className="mt-4 text-center font-semibold text-primary-deep">{t(LAB.addressEn, LAB.addressTa)}</p>
          </div>
        </div>
      </section>
      <section className="container-site mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map((p) => (
          <div key={p.en} className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><p.icon className="h-6 w-6" /></span>
            <span className="min-w-0 font-semibold">{t(p.en, p.ta)}</span>
          </div>
        ))}
      </section>
      <section className="container-site mt-16 grid gap-6 md:grid-cols-2">
        {[
          { en: "Mini Health Package", ta: "மினி ஹெல்த் பேக்கேஜ்", n: 61, p: 550 },
          { en: "Regular Health Package", ta: "ரெகுலர் ஹெல்த் பேக்கேஜ்", n: 87, p: 1750 },
        ].map((k) => (
          <Link key={k.en} to="/pricing" className="group flex items-center justify-between gap-4 rounded-3xl bg-primary-deep p-7 text-primary-foreground">
            <span className="min-w-0">
              <span className="block text-sm opacity-75">{t("Special offer", "சிறப்பு சலுகை")} · {k.n} {t("tests", "பரிசோதனைகள்")}</span>
              <span className="mt-1 block text-2xl font-bold">{t(k.en, k.ta)}</span>
            </span>
            <span className="shrink-0 text-3xl font-extrabold">₹{k.p}</span>
          </Link>
        ))}
      </section>
    </>
  );
}
