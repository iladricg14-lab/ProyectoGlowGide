import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";
import { Layout } from "@/components/Layout";
import { Bottle, Brush, Lipstick, Mirror, Sparkle } from "@/components/Doodles";
import { AGES, scoreQuiz, type AgeRange, type SkinType } from "@/lib/skin";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glow Básico — Descubre tu tipo de piel" },
      { name: "description", content: "Mini quiz para conocer tu tipo de piel y recibir rutinas de skincare básicas para día, tarde y noche." },
      { property: "og:title", content: "Glow Básico — Descubre tu tipo de piel" },
      { property: "og:description", content: "Quiz de piel y rutinas de skincare para principiantes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const QUESTIONS: { q: string; opts: { label: string; v: SkinType }[] }[] = [
  { q: "Una hora después de lavar tu cara, ¿cómo se siente?", opts: [
    { label: "Tirante, áspera", v: "seca" }, { label: "Brillante en todo el rostro", v: "grasa" },
    { label: "Brillo solo en frente y nariz", v: "mixta" }, { label: "Cómoda, normal", v: "normal" }, { label: "Con ardor o rojeces", v: "sensible" } ] },
  { q: "A media tarde, tu rostro luce…", opts: [
    { label: "Opaco, con descamación", v: "seca" }, { label: "Muy brillante", v: "grasa" },
    { label: "Zona T brillante", v: "mixta" }, { label: "Igual que en la mañana", v: "normal" }, { label: "Enrojecido", v: "sensible" } ] },
  { q: "Al probar un producto nuevo…", opts: [
    { label: "Lo absorbe rápido, pide más", v: "seca" }, { label: "Me salen granitos con facilidad", v: "grasa" },
    { label: "Depende de la zona", v: "mixta" }, { label: "Casi nunca pasa nada", v: "normal" }, { label: "Pica o se irrita", v: "sensible" } ] },
];

function Index() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<SkinType[]>([]);
  const total = QUESTIONS.length + 1;

  const pick = (v: SkinType) => { setAnswers([...answers, v]); setStep(step + 1); };
  const finish = (edad: AgeRange) =>
    navigate({ to: "/rutinas", search: { tipo: scoreQuiz(answers), edad } });

  return (
    <Layout>
      <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-24">
        <Lipstick className="doodle absolute left-2 top-6 h-12 w-12 text-primary" />
        <Sparkle className="doodle absolute right-8 top-10 h-8 w-8 text-accent-foreground [animation-delay:1s]" />
        <div className="fade-up">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Skincare para principiantes</p>
          <h1 className="font-display text-5xl leading-[1.05] text-foreground md:text-7xl">Tu piel, <em>tu ritual</em> diario.</h1>
          <p className="mt-6 max-w-md text-muted-foreground">Responde un mini quiz de 1 minuto y descubre tu tipo de piel, tu rutina de día, tarde y noche, y productos que te ayudarán a empezar.</p>
          <a href="#quiz" className="btn-soft mt-8">Empezar el quiz</a>
        </div>
        <div className="relative fade-up [animation-delay:150ms]">
          <img src={hero} alt="Productos de skincare en tonos rosados" width={1280} height={960} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          <Brush className="doodle absolute -bottom-6 -left-6 h-14 w-14 text-primary [animation-delay:.5s]" />
          <Mirror className="doodle absolute -right-4 -top-6 h-14 w-14 text-primary [animation-delay:1.5s]" />
        </div>
      </section>

      <section id="quiz" className="mx-auto max-w-2xl scroll-mt-24 px-5">
        <div className="relative rounded-[2rem] border border-border bg-card p-7 shadow-soft md:p-10">
          <Bottle className="doodle absolute -right-5 -top-5 h-12 w-12 text-primary" />
          <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
            <span>Mini quiz</span><span>{Math.min(step + 1, total)} / {total}</span>
          </div>
          <div className="mb-8 h-1 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all duration-700 ease-out" style={{ width: `${(step / total) * 100}%` }} />
          </div>
          <div key={step} className="fade-up">
            {step < QUESTIONS.length ? (
              <>
                <h2 className="font-display text-3xl text-foreground">{QUESTIONS[step]!.q}</h2>
                <div className="mt-6 grid gap-3">
                  {QUESTIONS[step]!.opts.map((o) => (
                    <button key={o.label} onClick={() => pick(o.v)} className="quiz-opt">{o.label}</button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2 className="font-display text-3xl text-foreground">¿Cuál es tu edad?</h2>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {AGES.map((a) => <button key={a.id} onClick={() => finish(a.id)} className="quiz-opt text-center">{a.label}</button>)}
                </div>
              </>
            )}
            {step > 0 && (
              <button onClick={() => { setStep(step - 1); setAnswers(answers.slice(0, -1)); }} className="mt-6 text-sm text-muted-foreground underline-offset-4 hover:underline">← Volver</button>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
