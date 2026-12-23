import { createFileRoute, Link } from "@tanstack/react-router";
import { Instagram, Dumbbell, Flame, Laptop, ArrowRight, Plus } from "lucide-react";
import logo from "@/assets/logo-hero.webp";
import { useReveal } from "@/hooks/use-reveal";
import { pageSeo } from "@/lib/seo";
import { calcYears, martialArtsYears } from "@/lib/years";

const WHATSAPP = "https://wa.me/5551989225787";
const INSTAGRAM = "https://instagram.com/andrerediss";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const seo = pageSeo({
      path: "/",
      title: "André Rediss — Personal Trainer & Muay Thai Coach em Guaíba",
      description: `Personal Trainer e Treinador de Muay Thai em Guaíba e região. Mais de ${martialArtsYears()} anos de Artes Marciais. Especialista em Musculação e Estética Corporal. Treino com método e resultado real.`,
      socialTitle: "André Rediss — Personal Trainer & Muay Thai Coach",
    });
    return {
      ...seo,
      meta: [
        ...seo.meta,
        { name: "geo.region", content: "BR-RS" },
        { name: "geo.placename", content: "Guaíba, Rio Grande do Sul" },
      ],
    };
  },
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <Bio />
      <Services />
      <Faq />
      <CTAFooter />
      <WebDevPromo />
      <FooterBar />
    </main>
  );
}

function Hero() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20"
      style={{ background: "var(--gradient-dark)" }}
    >
      <a
        href={INSTAGRAM}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Instagram @andrerediss"
        className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-border/60 px-3 py-2 text-sm text-muted-foreground transition hover:border-primary hover:text-primary sm:right-8 sm:top-8"
      >
        <Instagram className="h-4 w-4" />
        @andrerediss
      </a>

      <div className="flex flex-col items-center text-center">
        <p className="mb-6 font-display text-sm font-black uppercase tracking-[0.4em] text-white/80">
          Team Rediss
        </p>
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-[#0f0f0f] p-3 shadow-[0_20px_60px_-15px_rgba(204,20,20,0.35)] ring-1 ring-primary/20">
          <img
            src={logo}
            alt="André Rediss — Personal Trainer & Muay Thai Coach"
            width={360}
            height={360}
            fetchPriority="high"
            className="block h-auto w-[240px] rounded-2xl sm:w-[300px] md:w-[340px]"
          />
        </div>
        {/* h1 com a mesma aparência do texto de antes (fonte do corpo, não a de títulos) */}
        <h1
          className="mt-8 text-sm uppercase tracking-[0.3em] text-muted-foreground sm:text-base"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <span className="sr-only">André Rediss — </span>
          Personal Trainer
          <br />
          Muay Thai Coach
          <span className="sr-only"> em Guaíba - RS</span>
        </h1>
        <div className="mt-6 h-[3px] w-24 bg-primary" />
        <Link
          to="/treinar"
          className="group mt-12 inline-flex items-center gap-3 bg-primary px-8 py-4 font-display text-lg font-bold uppercase tracking-widest text-primary-foreground transition hover:bg-[oklch(0.595_0.225_27.5)]"
        >
          Quero Treinar
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-muted-foreground/60">
        Brasil
      </div>
    </section>
  );
}

function Bio() {
  const ref = useReveal<HTMLDivElement>();
  const yearsOfPractice = calcYears(1989, 10);

  return (
    <section className="border-t border-border/50 px-6 py-24 sm:py-32">
      <div ref={ref} className="fade-up mx-auto max-w-2xl text-center">
        <span className="font-display text-sm uppercase tracking-[0.4em] text-primary">Sobre</span>
        <p className="mt-6 font-display text-2xl font-bold uppercase leading-snug sm:text-3xl md:text-4xl">
          Mais de {yearsOfPractice} anos de Artes Marciais. Especialista em Musculação e Estética
          Corporal.
        </p>
        <p className="mt-6 text-base text-muted-foreground sm:text-lg">
          Fui atleta. Treinei atletas e formei professores. Hoje treino pessoas que buscam a sua
          melhor versão, dentro e fora do tatame.
        </p>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Profissional de Educação Física, pós-graduado em Bodybuilding e Estética Corporal pelos
          melhores professores do Brasil.
        </p>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Muay Thai com quem viveu o esporte. Musculação com quem estudou a fundo. Se você busca
          performance, saúde ou estética, você está no lugar certo.
        </p>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Atendo presencialmente em Guaíba — RS e região metropolitana de Porto Alegre, com opção de
          acompanhamento 100% online para todo o Brasil.
        </p>
        <Link
          to="/sobre"
          className="mt-8 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground/60 transition hover:text-primary"
        >
          Conheça minha trajetória →
        </Link>
      </div>
    </section>
  );
}

function Services() {
  const ref = useReveal<HTMLDivElement>();
  const yearsOfPractice = calcYears(1989, 10);

  const services = [
    {
      icon: Dumbbell,
      title: "Personal Training",
      desc: "Musculação com método. Treino individualizado, foco em resultados mensuráveis.",
    },
    {
      icon: Flame,
      title: "Muay Thai",
      desc: `Mais de ${yearsOfPractice} anos de experiência. Do iniciante ao competidor.`,
    },
    {
      icon: Laptop,
      title: "Acompanhamento Online",
      desc: "Treino e orientação onde você estiver.",
    },
  ];

  return (
    <section className="border-t border-border/50 bg-[oklch(0.04_0_0)] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div ref={ref} className="fade-up mb-14 text-center">
          <span className="font-display text-sm uppercase tracking-[0.4em] text-primary">
            Serviços
          </span>
          <h2 className="mt-3 font-display text-4xl font-black uppercase sm:text-5xl">
            Treine com quem entrega resultado
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  delay,
}: {
  icon: typeof Dumbbell;
  title: string;
  desc: string;
  delay: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="fade-up group relative border-t-2 border-primary bg-card p-8 transition hover:bg-[oklch(0.11_0_0)]"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Icon className="h-9 w-9 text-primary" strokeWidth={1.5} />
      <h3 className="mt-6 font-display text-2xl font-black uppercase tracking-wide">{title}</h3>
      <p className="mt-3 text-muted-foreground">{desc}</p>
    </div>
  );
}

type FaqItem = {
  question: string;
  answer: string;
  link?: { to: string; label: string };
};

function getFaqItems(yearsOfPractice: number): FaqItem[] {
  return [
    {
      question: "Quanto custa personal trainer em Guaíba?",
      answer:
        "Os planos de personal trainer vão de R$260 por mês (1x na semana) a R$800 por mês (4x na semana) no atendimento individual. Em dupla, o valor por pessoa vai de R$180 a R$600 por mês.",
      link: { to: "/treinar/personal", label: "Ver planos de Personal" },
    },
    {
      question: "Quanto custa a aula de Muay Thai particular?",
      answer:
        "O Muay Thai particular custa de R$260 por mês (1x na semana) a R$800 por mês (4x na semana) na aula individual. Em dupla, o valor por pessoa vai de R$180 a R$600 por mês.",
      link: { to: "/treinar/muaythai", label: "Ver planos de Muay Thai" },
    },
    {
      question: "Onde são as aulas?",
      answer:
        "As aulas presenciais de personal e de Muay Thai particular são na Academia Moinhos Fitness, na R. São José, 102, Centro de Guaíba - RS. Também atendo a região metropolitana de Porto Alegre e ofereço acompanhamento online para todo o Brasil.",
    },
    {
      question: "Quais são os dias e horários?",
      answer:
        "Atendo de segunda a sexta, à tarde e à noite. Os horários livres aparecem no calendário de agendamento do site, que acompanha a minha agenda.",
    },
    {
      question: "A aula experimental é gratuita? Como agendar?",
      answer:
        "Sim, a aula experimental é gratuita, tanto no personal quanto no Muay Thai particular. Para agendar, escolha a modalidade, abra o calendário, selecione um dia e um horário livres e informe seu nome e WhatsApp. A confirmação chega pelo WhatsApp.",
      link: { to: "/treinar", label: "Agendar aula gratuita" },
    },
    {
      question: "Preciso ter experiência para começar no Muay Thai?",
      answer: `Não. As aulas atendem do iniciante ao competidor, com técnica, intensidade e condicionamento ajustados ao seu nível. São mais de ${yearsOfPractice} anos de prática em artes marciais.`,
    },
    {
      question: "Você é formado em Educação Física?",
      answer:
        "Sim. Sou profissional de Educação Física registrado no CREF 040046-G/RS, pós-graduado em Bodybuilding e Estética Corporal.",
    },
    {
      question: "Tem turma de Muay Thai em grupo?",
      answer:
        "Uma turma de Muay Thai está em formação, ainda sem data de início. Entre na lista de espera para receber as informações antes da abertura das vagas.",
      link: { to: "/treinar/turma", label: "Entrar na lista de espera" },
    },
    {
      question: "Você atende online?",
      answer:
        "Sim. O acompanhamento online inclui treino e orientação para alunos de qualquer lugar do Brasil.",
    },
  ];
}

function Faq() {
  const ref = useReveal<HTMLDivElement>();
  const items = getFaqItems(calcYears(1989, 10));

  // Mesmo texto da página, em formato que o Google e as IAs entendem como perguntas e respostas.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="border-t border-border/50 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <div ref={ref} className="fade-up mb-12 text-center">
          <span className="font-display text-sm uppercase tracking-[0.4em] text-primary">
            Dúvidas
          </span>
          <h2 className="mt-3 font-display text-4xl font-black uppercase sm:text-5xl">
            Perguntas frequentes
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <FaqEntry key={item.question} {...item} delay={i * 50} />
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}

function FaqEntry({ question, answer, link, delay }: FaqItem & { delay: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="fade-up" style={{ transitionDelay: `${delay}ms` }}>
      {/* <details> mantém a resposta no HTML mesmo fechada, legível por buscadores e IAs. */}
      <details className="group border border-border/50 border-l-2 border-l-primary bg-card transition hover:bg-[oklch(0.11_0_0)]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
          <h3 className="font-display text-lg font-black uppercase tracking-wide sm:text-xl">
            {question}
          </h3>
          <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45" />
        </summary>
        <div className="px-6 pb-6">
          <p className="leading-relaxed text-muted-foreground">{answer}</p>
          {link && (
            <Link
              to={link.to}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary transition hover:text-foreground"
            >
              {link.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </details>
    </div>
  );
}

function CTAFooter() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="bg-primary px-6 py-24 sm:py-28">
      <div ref={ref} className="fade-up mx-auto max-w-3xl text-center text-primary-foreground">
        <h2 className="font-display text-5xl font-black uppercase leading-none sm:text-6xl md:text-7xl">
          Pronto para evoluir?
        </h2>
        <p className="mt-5 text-lg opacity-90 sm:text-xl">Entre em contato e comece agora.</p>
        <Link
          to="/treinar"
          className="mt-10 inline-flex items-center gap-3 bg-white px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-primary transition hover:bg-white/90"
        >
          Ver planos e valores
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}

function WebDevPromo() {
  return (
    <section className="border-t border-border/20 bg-background px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-center text-sm text-muted-foreground/60 sm:text-left">
          Gostou desta página?{" "}
          <span className="text-muted-foreground">
            Criamos sites personalizados para profissionais e negócios.
          </span>
        </p>
        <a
          href="https://wa.me/5551989225787?text=Olá%20André,%20gostei%20da%20sua%20página%20e%20gostaria%20de%20solicitar%20um%20orçamento%20para%20criar%20o%20meu%20site."
          target="_blank"
          rel="noreferrer noopener"
          className="shrink-0 inline-flex items-center gap-2 border border-border/40 px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground/60 transition hover:border-border hover:text-muted-foreground"
        >
          Solicitar orçamento
        </a>
      </div>
    </section>
  );
}

function FooterBar() {
  return (
    <footer className="border-t border-border/50 bg-background px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <p>© André Rediss</p>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 transition hover:text-primary"
        >
          <Instagram className="h-4 w-4" />
          @andrerediss
        </a>
      </div>
    </footer>
  );
}
