import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ArrowRight, Award, GraduationCap, Scale, Users } from "lucide-react";
import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { pageSeo, SITE_URL } from "@/lib/seo";
import {
  BIRTH_YEAR,
  COACHING_START_AGE,
  MARTIAL_ARTS_START_AGE,
  calcYears,
  martialArtsYears,
} from "@/lib/years";

// Facts come from the owner's CV in docs/sobre-andre-rediss.md. Do not add titles,
// numbers or names that are not there.

export const Route = createFileRoute("/sobre")({
  component: SobrePage,
  head: () =>
    pageSeo({
      path: "/sobre",
      title: "Sobre André Rediss — Treinador de Muay Thai e Personal em Guaíba",
      description: `Trajetória de André Rediss: mais de ${martialArtsYears()} anos de artes marciais, treinador de Muay Thai capacitado pela CBMTT, ex-atleta e sócio-fundador do Conselho de Muaythai do RS. CREF 040046-G/RS.`,
    }),
});

const marcos = [
  {
    ano: "2009",
    texto:
      "Capacitado como treinador pela CBMTT, de acordo com o currículo técnico internacional da IFMA e WMC.",
  },
  {
    ano: "Até 2011",
    texto:
      "Atleta de Muay Thai, com participação em eventos regionais, campeonatos estaduais e Campeonato Brasileiro.",
  },
  {
    ano: "2012 – 2016",
    texto:
      "Formação e aperfeiçoamento em arbitragem pela Kamankan (2012 e 2016) e pela AMTI (2015).",
  },
  {
    ano: "2015",
    texto:
      "Sócio-fundador do Conselho de Muaythai do RS, entidade responsável pela introdução e consolidação das regras do Muaythai Profissional no Rio Grande do Sul.",
  },
  {
    ano: "2016",
    texto:
      "Curso de Treinador com Arjarn Gae Sor.Kaewsuek, referência mundial no Muay Thai e treinador-chefe da Elite Boxing.",
  },
];

function SobrePage() {
  const anosArtesMarciais = calcYears(BIRTH_YEAR, MARTIAL_ARTS_START_AGE);
  const anosTreinador = calcYears(BIRTH_YEAR, COACHING_START_AGE);

  const heroRef = useReveal<HTMLDivElement>();
  const numerosRef = useReveal<HTMLDivElement>();
  const trajetoriaRef = useReveal<HTMLDivElement>();
  const formacaoRef = useReveal<HTMLDivElement>();

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/sobre`,
    mainEntity: { "@id": `${SITE_URL}/#andre` },
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }}
      />

      <div className="px-6 pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground transition hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Voltar
        </Link>
      </div>

      <div ref={heroRef} className="fade-up mx-auto max-w-2xl px-6 pb-2 pt-10 text-center">
        <span className="font-display text-sm uppercase tracking-[0.4em] text-primary">Sobre</span>
        <h1 className="mt-4 font-display text-4xl font-black uppercase leading-none sm:text-5xl">
          André Rediss
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Treinador de Muay Thai e Personal Trainer em Guaíba — RS. Fui atleta, treinei atletas e
          formei professores.
        </p>
      </div>

      <section className="mx-auto max-w-2xl px-6 pt-12">
        <div
          ref={numerosRef}
          className="fade-up grid grid-cols-1 gap-px bg-border/50 sm:grid-cols-3"
        >
          <Numero valor={`${anosArtesMarciais}`} rotulo="anos de artes marciais" />
          <Numero valor={`${anosTreinador}`} rotulo="anos como treinador de Muay Thai" />
          <Numero valor="CREF" rotulo="040046-G/RS" />
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pt-16">
        <div ref={trajetoriaRef} className="fade-up">
          <span className="font-display text-xs uppercase tracking-[0.4em] text-primary">
            Muay Thai
          </span>
          <h2 className="mt-2 font-display text-2xl font-black uppercase">Trajetória</h2>
          <p className="mt-4 text-muted-foreground">
            Pratico artes marciais desde os 10 anos e dou aula de Muay Thai desde os 18. Competi até
            2011 e, desde então, me dedico a formar alunos, atletas e professores.
          </p>
          <ol className="mt-8 border-l border-border/50">
            {marcos.map((m) => (
              <li key={m.ano + m.texto} className="relative pb-8 pl-6 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 bg-primary" />
                <span className="font-display text-sm font-bold uppercase tracking-widest text-primary">
                  {m.ano}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {m.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pt-16">
        <div ref={formacaoRef} className="fade-up">
          <span className="font-display text-xs uppercase tracking-[0.4em] text-primary">
            Formação
          </span>
          <h2 className="mt-2 font-display text-2xl font-black uppercase">Estudo e experiência</h2>
          <div className="mt-6 grid gap-4">
            <Cartao icone={<GraduationCap className="h-5 w-5" />} titulo="Educação Física">
              Bacharel em Educação Física, registrado no CREF 040046-G/RS. Pós-graduado em
              Bodybuilding e Estética Corporal.
            </Cartao>
            <Cartao icone={<Award className="h-5 w-5" />} titulo="Cursos com grandes mestres">
              Cursos, seminários e workshops ao longo da carreira com grandes nomes do Muay Thai,
              como Arjarn Gae Sor.Kaewsuek, Kru Nuch e Pairojnoi Sor. Siamchai.
            </Cartao>
            <Cartao icone={<Scale className="h-5 w-5" />} titulo="Arbitragem">
              Fui árbitro profissional pelo Conselho de Muaythai do RS, com formação em arbitragem
              pela Kamankan e pela AMTI.
            </Cartao>
            <Cartao icone={<Users className="h-5 w-5" />} titulo="Hoje">
              Atendo em Guaíba — RS, na Academia Moinhos Fitness, com aulas particulares de Muay
              Thai e personal trainer, do iniciante ao competidor.
            </Cartao>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-16 pt-12">
        <Link
          to="/treinar"
          className="group flex w-full items-center justify-between bg-primary px-6 py-5 font-display text-base font-bold uppercase tracking-widest text-primary-foreground transition hover:bg-[oklch(0.595_0.225_27.5)]"
        >
          Agendar aula experimental
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>
      </section>

      <footer className="border-t border-border/30 px-6 py-8 text-center text-xs uppercase tracking-widest text-muted-foreground/50">
        © André Rediss — CREF 040046-G/RS
      </footer>
    </main>
  );
}

function Numero({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <div className="bg-background px-4 py-6 text-center">
      <span className="block font-display text-4xl font-black text-primary">{valor}</span>
      <span className="mt-1 block text-xs uppercase tracking-widest text-muted-foreground">
        {rotulo}
      </span>
    </div>
  );
}

function Cartao({
  icone,
  titulo,
  children,
}: {
  icone: ReactNode;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <div className="border border-border/50 border-l-2 border-l-primary bg-card px-6 py-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0 text-primary">{icone}</span>
        <div>
          <h3 className="font-display text-lg font-black uppercase">{titulo}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</p>
        </div>
      </div>
    </div>
  );
}
