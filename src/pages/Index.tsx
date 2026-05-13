import { useEffect, useMemo, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WHATSAPP = "5511976509746";

const navItems = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#calculadora", label: "Calculadora" },
  { href: "#depoimentos", label: "Clientes" },
  { href: "#faq", label: "FAQ" },
];

const problemCards = [
  {
    icon: "⌂",
    problem: "Seu estoque de e-commerce tomou a sala da casa e sua família reclama toda semana.",
    solution: "Box privativo perto de Correios e transportadoras. Monte prateleira, organize por SKU e separe pedidos no local.",
  },
  {
    icon: "▦",
    problem: "O galpão pequeno pede contrato de 30 meses, caução, fiador e IPTU — caro e travado.",
    solution: "Contrato mensal sem fidelidade. Troca de tamanho em minutos quando a operação crescer ou encolher.",
  },
  {
    icon: "▤",
    problem: "Arquivo morto e documentos contábeis ocupando metros caros do escritório.",
    solution: "Box de 1–3m² por R$ 370/mês — libera espaço e mantém tudo dentro da exigência legal.",
  },
  {
    icon: "⚒",
    problem: "Ferramentas e materiais de obra espalhados por vários lugares, perdendo tempo e equipamento.",
    solution: "Guarde por obra. Contrata quando começa, devolve quando entrega a chave. Sem investimento fixo.",
  },
  {
    icon: "◧",
    problem: "Contador pede NF mensal e o galpão/depósito atual só emite recibo.",
    solution: "NF de serviço emitida todo mês em PDF no e-mail que você indicar. CNPJ ou MEI aceitos.",
  },
];

const steps = [
  ["01", "Diagnóstico", "Você conta volume, tipo de mercadoria e canal de venda. Enviamos cotação fechada em até 1h."],
  ["02", "Contrato digital", "Assina com os dados da empresa, sem fiador e sem burocracia. Emitimos NF todo mês."],
  ["03", "Operação", "Recebe mercadoria na unidade e acessa no horário comercial para picking, retirada e logística."],
];

const testimonials = [
  {
    initials: "MC",
    name: "Mariana Costa",
    company: "Loja Virtual MC",
    quote: "Contrato flexível e nota fiscal todo mês fazem toda a diferença para minha contabilidade. Recomendo para todo empreendedor que trabalha com estoque.",
  },
  {
    initials: "RA",
    name: "Roberto Almeida",
    company: "Almeida Construções",
    quote: "Excelente para guardar ferramentas e materiais de obra entre obras. Não preciso mais me preocupar com espaço e segurança dos equipamentos.",
  },
];

const faqs = [
  ["Preciso de contrato longo?", "Não. O contrato é mensal e sem fidelidade, ideal para sazonalidade e crescimento gradual."],
  ["Emite nota fiscal para empresa?", "Sim. Emitimos NF de serviço mensalmente para CNPJ ou MEI e enviamos em PDF."],
  ["Posso trocar o tamanho do box?", "Sim. Se sua operação crescer ou reduzir, ajustamos o tamanho conforme disponibilidade."],
  ["Onde fica a unidade?", "Na R. Dr. João Batista de Lacerda, 97 – Quarta Parada, SP, região Mooca/Tatuapé/Belém."],
];

function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

function recommendation(value: number) {
  if (value <= 6) return { size: "1–2m²", hint: "Perfeito para arquivo morto, amostras ou estoque enxuto." };
  if (value <= 15) return { size: "3–5m²", hint: "Ideal para loja virtual em crescimento." };
  if (value <= 28) return { size: "6–10m²", hint: "Boa base para SKUs variados e reposição frequente." };
  if (value <= 40) return { size: "11–20m²", hint: "Indicado para operação com picking e prateleiras." };
  return { size: "21–50m²", hint: "Para volume alto, campanhas sazonais ou mini-CD." };
}

function Logo() {
  return (
    <div className="flex min-w-max items-center gap-3">
      <svg className="drop-shadow-[0_0_18px_rgba(255,214,0,.18)]" width="40" height="40" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#FFD600" />
        <path d="M18 6L30 12V24L18 30L6 24V12L18 6Z" fill="#111" stroke="#FFD600" strokeWidth="1" />
        <path d="M18 6L30 12L18 18L6 12L18 6Z" fill="#FFD600" opacity="0.86" />
      </svg>
      <div>
        <span className="block font-display text-xl font-black leading-none tracking-wide text-primary">GUARDEJÁ</span>
        <span className="mt-1 block text-[9px] tracking-wide text-muted-foreground">mais cuidado por metro quadrado</span>
      </div>
    </div>
  );
}

function useLandingEffects() {
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    revealEls.forEach((el, index) => el.style.setProperty("--delay", `${Math.min(index % 6, 5) * 70}ms`));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const tiltCards = Array.from(document.querySelectorAll<HTMLElement>(".tilt-card"));
    const finePointer = window.matchMedia("(pointer:fine)").matches;
    const cleanups: Array<() => void> = [];

    if (finePointer) {
      tiltCards.forEach((card) => {
        const onMove = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-3px)`;
        };
        const onLeave = () => (card.style.transform = "");
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    return () => {
      revealObserver.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [volume, setVolume] = useState(12);
  const [videoActive, setVideoActive] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);
  const rec = useMemo(() => recommendation(volume), [volume]);

  useLandingEffects();

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || !window.matchMedia("(pointer:fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      glow.style.opacity = "1";
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div ref={glowRef} className="pointer-events-none fixed z-[-1] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,0,.13),transparent_62%)] opacity-0 transition-opacity" />
      <div className="site-bg fixed inset-0 -z-30" aria-hidden="true" />

      <header id="topo" className="sticky top-0 z-50 border-b border-primary/10 bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="#topo" aria-label="GuardeJá início"><Logo /></a>
          <nav className={cn("fixed left-4 right-4 top-[68px] grid gap-1 rounded-3xl border border-primary/15 bg-background/95 p-4 shadow-glow transition md:static md:flex md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none", menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100")}>
            {navItems.map((item) => <a key={item.href} className="rounded-full px-4 py-3 text-sm font-extrabold text-muted-foreground transition hover:bg-primary/10 hover:text-primary" href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          </nav>
          <a className="hidden rounded-full bg-primary px-4 py-3 text-sm font-black text-primary-foreground shadow-[0_10px_30px_rgba(255,214,0,.14)] transition hover:-translate-y-0.5 hover:shadow-yellow lg:inline-flex" href={whatsappLink("Oi, quero uma cotação B2B do GuardeJá")}>Cotação rápida</a>
          <button className="grid gap-1.5 p-2 md:hidden" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span className={cn("h-0.5 w-7 rounded bg-foreground transition", menuOpen && "translate-y-2 rotate-45")} />
            <span className={cn("h-0.5 w-7 rounded bg-foreground transition", menuOpen && "opacity-0")} />
            <span className={cn("h-0.5 w-7 rounded bg-foreground transition", menuOpen && "-translate-y-2 -rotate-45")} />
          </button>
        </div>
      </header>

      <main>
        <section className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-[1180px] items-center gap-10 px-4 py-16 lg:grid-cols-[1.04fr_.96fr] lg:px-6 lg:py-24">
          <div className="absolute right-[6%] top-[12%] hidden h-[360px] w-[360px] animate-spin-slow rounded-full border border-primary/20 opacity-60 lg:block" aria-hidden="true" />
          <div className="reveal relative z-10 flex flex-col gap-6">
            <div className="section-label w-max rounded-full border border-primary/20 bg-primary/5 px-4 py-2 before:h-2 before:w-2 before:rounded-full before:animate-pulse-dot">Self storage B2B na Mooca</div>
            <h1 className="max-w-4xl text-[clamp(42px,8vw,86px)] font-black leading-[.9]">Seu estoque saiu do controle? <span className="block text-primary drop-shadow-[0_0_34px_rgba(255,214,0,.13)]">Guarde, organize e cresça.</span></h1>
            <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">Box privativo de <strong className="text-foreground">1 a 50m²</strong> para e-commerce, lojistas, prestadores e pequenas empresas. Contrato mensal, NF todo mês e zero fidelidade.</p>
            <div className="grid gap-3 sm:flex sm:flex-wrap"><Button asChild><a href="#cotacao">Quero cotação para minha empresa</a></Button><Button asChild variant="outline"><a href="#visita">Agendar visita comercial</a></Button></div>
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {[["1h", "cotação média"], ["0", "fidelidade"], ["24h", "segurança"]].map(([num, label]) => <div key={label} className="rounded-2xl border border-border bg-white/[.045] p-3 sm:min-w-[118px] sm:p-4"><strong className="block font-display text-2xl text-primary sm:text-3xl">{num}</strong><span className="mt-1 block text-[10px] font-extrabold text-muted-foreground sm:text-xs">{label}</span></div>)}
            </div>
          </div>

          <div className="reveal relative z-10 rounded-[28px] border border-primary/15 bg-white/[.06] p-4 shadow-glow backdrop-blur tilt-card">
            <div className="mb-4 flex items-center gap-3 text-sm font-black text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-[#41ff8b] shadow-[0_0_18px_#41ff8b]" />Operação pronta para empresas</div>
            <div className="shimmer relative min-h-[280px] overflow-hidden rounded-[22px] border border-border bg-[radial-gradient(circle_at_70%_20%,rgba(255,214,0,.18),transparent_34%),linear-gradient(135deg,#222,#111)] p-6 md:min-h-[305px]">
              <div className="absolute left-7 right-7 top-20 h-3 rounded-full border border-primary/20 bg-[#3a3320]" /><div className="absolute left-7 right-7 top-40 h-3 rounded-full border border-primary/20 bg-[#3a3320]" /><div className="absolute left-7 right-7 top-56 h-3 rounded-full border border-primary/20 bg-[#3a3320]" />
              <div className="absolute inset-x-9 bottom-20 top-12 grid grid-cols-3 gap-3 md:inset-x-11 md:gap-5">{Array.from({ length: 6 }).map((_, i) => <span key={i} className="animate-float-box rounded-lg bg-gradient-to-br from-primary to-[#b98500] shadow-[inset_0_-14px_0_rgba(0,0,0,.15),0_12px_26px_rgba(0,0,0,.22)]" style={{ animationDelay: i % 2 ? ".55s" : "0s" }} />)}</div>
              <p className="absolute bottom-6 left-6 right-6 z-10 text-sm font-extrabold text-[#efe8d4]">Receba, estoque, separe pedidos e ajuste o tamanho do box conforme sua demanda.</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{[["↔", "1–50m²", "tamanho flexível"], ["NF", "Mensal", "para CNPJ/MEI"], ["✓", "Sem trava", "contrato mensal"], ["●", "Mooca", "zona leste SP"]].map(([icon, title, small]) => <div key={title} className="rounded-2xl border border-border bg-black/20 p-3"><span className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-xs font-black text-primary">{icon}</span><strong className="mt-2 block font-display text-lg">{title}</strong><small className="text-xs font-extrabold text-muted-foreground">{small}</small></div>)}</div>
          </div>
        </section>

        <section className="max-w-none overflow-hidden border-y border-primary/15 bg-primary/5" aria-label="Benefícios"><div className="flex w-max animate-marquee">{Array.from({ length: 2 }).flatMap(() => ["NF todo mês", "Contrato mensal", "Sem fiador", "Box privativo", "Segurança 24h", "Troca de tamanho"]).map((item, i) => <span key={`${item}-${i}`} className="whitespace-nowrap px-7 py-5 font-display font-black uppercase tracking-wider text-primary before:mr-6 before:text-primary/45 before:content-['◆']">{item}</span>)}</div></section>

        <section id="solucoes" className="mx-auto max-w-[1180px] px-4 py-20 md:px-6 lg:py-24">
          <div className="reveal mb-9"><div className="section-label">Para quem é o GuardeJá?</div><h2 className="max-w-4xl text-[clamp(34px,5vw,60px)] font-black leading-none">Troque improviso por uma base logística simples.</h2></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">{problemCards.map((card, i) => <article key={card.problem} className={cn("reveal tilt-card overflow-hidden rounded-[22px] border border-border bg-card shadow-[0_18px_48px_rgba(0,0,0,.18)] transition hover:border-primary/35", i < 3 ? "lg:col-span-2" : "lg:col-span-3")}><div className="flex gap-4 bg-white/[.035] p-6 text-muted-foreground"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[.06] font-black">{card.icon}</div><p>{card.problem}</p></div><div className="flex gap-4 border-t border-primary/15 bg-primary/5 p-6"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 font-black text-primary">✓</div><p>{card.solution}</p></div></article>)}</div>
        </section>

        <section id="como-funciona" className="reveal mx-auto max-w-[1180px] rounded-[34px] border border-border bg-white/[.035] px-4 py-20 md:px-6 lg:py-24"><div className="mb-9 text-center"><div className="section-label">Fluxo em 3 passos</div><h2 className="text-[clamp(34px,5vw,60px)] font-black leading-none">Como funciona para empresas</h2></div><div className="grid gap-5 md:grid-cols-3">{steps.map(([num, title, text]) => <article key={num} className="tilt-card relative overflow-hidden rounded-[22px] border border-border bg-[linear-gradient(160deg,rgba(255,214,0,.08),rgba(255,255,255,.035))] p-7"><span className="font-display text-5xl font-black text-primary">{num}</span><h3 className="mb-3 mt-5 text-2xl font-black">{title}</h3><p className="text-muted-foreground">{text}</p></article>)}</div></section>

        <section id="calculadora" className="mx-auto grid max-w-[1180px] items-center gap-8 px-4 py-20 md:px-6 lg:grid-cols-[.9fr_1.1fr] lg:py-24"><div className="reveal"><div className="section-label">Calculadora rápida</div><h2 className="text-[clamp(34px,5vw,60px)] font-black leading-none">Descubra um tamanho inicial para o seu box.</h2><p className="mt-5 max-w-xl text-muted-foreground">Arraste conforme sua realidade. É uma estimativa para acelerar a cotação — ajustamos com você no WhatsApp.</p></div><div className="reveal rounded-[22px] border border-primary/20 bg-[linear-gradient(145deg,rgba(255,214,0,.1),rgba(255,255,255,.04))] p-7 shadow-glow"><label className="font-black" htmlFor="volumeRange">Volume de caixas / itens</label><input className="my-7 w-full accent-primary" type="range" min="1" max="50" value={volume} id="volumeRange" onChange={(e) => setVolume(Number(e.target.value))} /><div className="mb-5 grid gap-2 rounded-2xl border border-border bg-black/25 p-5 sm:grid-cols-[1fr_auto]"><span className="font-extrabold text-muted-foreground">{volume} {volume === 1 ? "item" : "itens"}</span><strong className="font-display text-4xl text-primary">{rec.size}</strong><small className="text-muted-foreground sm:col-span-2">{rec.hint}</small></div><Button asChild className="w-full"><a href={whatsappLink(`Oi, quero cotação para um box ${rec.size}. Tenho cerca de ${volume} itens/caixas.`)}>Pedir cotação desse tamanho</a></Button></div></section>

        <section className="mx-auto max-w-[1180px] px-4 py-20 md:px-6 lg:py-24"><div className="reveal mb-9 text-center"><div className="section-label">Conheça por dentro</div><h2 className="text-[clamp(34px,5vw,60px)] font-black leading-none">Uma mensagem do Ricardo para você</h2></div><button className="reveal tilt-card relative mx-auto grid aspect-[4/5] w-full max-w-[920px] place-items-center overflow-hidden rounded-[30px] border border-primary/25 bg-[radial-gradient(circle_at_center,rgba(255,214,0,.14),transparent_35%),linear-gradient(135deg,#252525,#111)] shadow-glow md:aspect-video" onClick={() => setVideoActive(true)}>{videoActive ? <iframe title="Vídeo GuardeJá" className="absolute inset-0 h-full w-full rounded-[24px] border-0" src="https://www.youtube.com/embed/?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : <><span className="z-10 grid h-20 w-20 place-items-center rounded-full bg-primary shadow-[0_0_0_14px_rgba(255,214,0,.13),0_0_55px_rgba(255,214,0,.35)] transition hover:scale-105"><span className="ml-1 text-3xl text-primary-foreground">▶</span></span><span className="absolute bottom-6 font-extrabold text-muted-foreground">Vídeo do Ricardo (B2B) · 60–90 segundos</span></>}</button></section>

        <section id="depoimentos" className="reveal mx-auto max-w-[1180px] rounded-[34px] border border-border bg-white/[.035] px-4 py-20 md:px-6 lg:py-24"><div className="mb-9 text-center"><div className="section-label">Prova social</div><h2 className="text-[clamp(34px,5vw,60px)] font-black leading-none">Empresas que ganharam espaço para respirar</h2></div><div className="grid gap-5 md:grid-cols-2">{testimonials.map((t) => <article key={t.name} className="tilt-card rounded-[22px] border border-border bg-black/25 p-7"><div className="mb-4 tracking-[.22em] text-primary">★★★★★</div><p className="text-lg italic text-[#e9e2d5]">“{t.quote}”</p><div className="mt-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full bg-primary font-black text-primary-foreground">{t.initials}</div><div><strong className="block">{t.name}</strong><span className="text-sm text-muted-foreground">{t.company}</span></div></div></article>)}</div></section>

        <section id="faq" className="mx-auto max-w-[1180px] px-4 py-20 md:px-6 lg:py-24"><div className="reveal mb-9 text-center"><div className="section-label">Dúvidas frequentes</div><h2 className="text-[clamp(34px,5vw,60px)] font-black leading-none">Respostas rápidas antes da cotação</h2></div><Accordion className="reveal mx-auto grid max-w-4xl gap-3" type="single" collapsible defaultValue="item-0">{faqs.map(([q, a], i) => <AccordionItem key={q} value={`item-${i}`}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>)}</Accordion></section>

        <section id="cotacao" className="reveal relative mx-auto max-w-[1180px] overflow-hidden rounded-[36px] border border-primary/20 bg-[linear-gradient(135deg,rgba(255,214,0,.18),rgba(255,255,255,.045)_45%,rgba(0,0,0,.32))] px-4 py-20 text-center shadow-glow md:px-6 lg:py-24"><h2 className="mx-auto max-w-4xl text-[clamp(34px,5vw,60px)] font-black leading-none">Pronto para tirar o estoque do improviso?</h2><p className="mx-auto mb-7 mt-5 text-lg text-muted-foreground">Fale com a equipe GuardeJá e receba uma cotação B2B em até 1 hora.</p><div className="grid gap-3 sm:flex sm:justify-center"><Button asChild size="lg"><a href={whatsappLink("Oi, quero uma cotação para minha empresa")}>Quero cotação para minha empresa</a></Button><Button asChild variant="outline" size="lg"><a href="#visita">Agendar visita comercial</a></Button></div></section>
      </main>

      <footer id="visita" className="mx-auto max-w-[1180px] px-4 pb-24 pt-16 text-muted-foreground md:px-6 md:pb-10"><div className="grid gap-9 border-t border-primary/15 pt-9 lg:grid-cols-[.9fr_1.1fr]"><div><Logo /><p className="mt-5 max-w-md">Self storage profissional para e-commerce e pequenas empresas na Zona Leste de SP.</p></div><div className="grid gap-4 sm:grid-cols-2"><p>📍 R. Dr. João Batista de Lacerda, 97 – Quarta Parada, SP</p><a className="hover:text-primary" href="tel:+5511976509746">☎ (11) 97650-9746</a><a className="hover:text-primary" href="mailto:guardeja@guardeja.com.br">✉ guardeja@guardeja.com.br</a><p>⏱ Seg–Sex: 8h–18h | Sáb: 8h–12h</p></div></div><p className="mt-9 text-center text-xs text-white/30">© 2024 Guarde Já. Todos os direitos reservados.</p></footer>
      <a className="fixed bottom-3 left-4 right-4 z-40 rounded-full bg-[#25D366] px-5 py-4 text-center font-black text-[#07150b] shadow-[0_18px_50px_rgba(37,211,102,.3)] transition hover:-translate-y-0.5 md:left-auto md:right-5" href={whatsappLink("Oi, vim pelo site e quero uma cotação")} aria-label="Chamar no WhatsApp">WhatsApp</a>
    </div>
  );
}
