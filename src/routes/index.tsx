import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Cake,
  Check,
  ChevronDown,
  MessageCircle,
  Clock,
  Award,
  Heart,
  Instagram,
} from "lucide-react";
import {
  CHECKOUT_URL,
  INSTAGRAM_URL,
  VSL_VIDEO_URL,
  WHATSAPP_URL,
} from "../config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Curso de Bizcochuelo — Método Myrco" },
      {
        name: "description",
        content:
          "Bizcochuelo esponjoso, parejo y rico con el horno que ya tenés. Curso online del Método Myrco, con acceso de por vida y consultas por WhatsApp.",
      },
    ],
  }),
  component: Landing,
});

function Placeholder({
  label,
  className = "",
  aspect = "aspect-[4/3]",
}: {
  label: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div
      className={`${aspect} ${className} grid place-items-center rounded-3xl border-2 border-dashed border-pink/70 bg-cream text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground`}
    >
      <span className="px-4">{label}</span>
    </div>
  );
}

function SmartImage({
  src,
  alt,
  className = "",
  placeholder,
  aspect = "aspect-[4/3]",
}: {
  src: string;
  alt: string;
  className?: string;
  placeholder: string;
  aspect?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <Placeholder
        label={placeholder}
        aspect={aspect}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function CTAButton({
  children = "Quiero anotarme",
  href = CHECKOUT_URL,
  variant = "primary",
  className = "",
}: {
  children?: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-bold font-display transition-all active:scale-95 shadow-puffy";
  const styles =
    variant === "primary"
      ? "bg-pink-strong text-white hover:brightness-110"
      : "bg-white text-pink-strong border-2 border-pink-strong hover:bg-pink/20";
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl leading-tight sm:text-4xl md:text-5xl">{children}</h2>
  );
}

const perfiles = [
  "Llevás años intentando hacer un buen bizcochuelo y no sabés por qué te sigue fallando.",
  "Nunca lo intentaste, pero tenés un evento importante y no querés fallar.",
  "Sabés decorar bien, pero el bizcochuelo te arruina el resultado final.",
  "Querés emprender pero el bizcochuelo es lo que te frena para animarte.",
  "No querés perder tiempo ni plata probando por tu cuenta.",
  "Querés mejorar pero te falta un paso a paso claro y ordenado.",
  "Siempre comprás el bizcochuelo hecho y querés animarte a hacerlo vos misma por primera vez.",
];

const modulos = [
  {
    n: "01",
    t: "Bienvenida",
    d: "Arrancá con el pie derecho y aprendé a sacarle el jugo al curso desde el minuto uno.",
  },
  {
    n: "02",
    t: "Materia prima",
    d: "Qué ingredientes usar y por qué. Nunca más un bizcochuelo que falla por un error de base.",
  },
  {
    n: "03",
    t: "Preparación de la mezcla",
    d: "La técnica exacta de batido, con máquina o a mano, para lograr la textura perfecta.",
  },
  {
    n: "04",
    t: "El molde",
    d: "Qué molde usar, cómo prepararlo y el secreto para que nunca más se pegue.",
  },
  {
    n: "05",
    t: "El horno",
    d: "Cómo adaptar la cocción a tu horno específico: convencional, eléctrico o convector.",
  },
  {
    n: "06",
    t: "Desmolde, conservación y planificación",
    d: "Conservalo hasta 3 meses y aprendé a planificar pedidos con anticipación.",
  },
  {
    n: "07",
    t: "Cierre",
    d: "Cerramos el proceso y quedás con acceso a consultas por WhatsApp para tus dudas.",
  },
];

const diferenciales = [
  { icon: Cake, t: "Con el horno que ya tenés", d: "No necesitás equipamiento caro." },
  { icon: Heart, t: "Con o sin batidora", d: "Te enseño las dos técnicas." },
  { icon: Award, t: "Planificá tus pedidos", d: "Aprendé a conservar y organizar tu producción con anticipación." },
  { icon: Check, t: "Desde cero, sin gastar de más", d: "Ingredientes accesibles." },
  { icon: Clock, t: "Acceso de por vida", d: "Mirá el curso a tu ritmo, cuando quieras." },
  { icon: MessageCircle, t: "Consultas por WhatsApp", d: "Contás conmigo para tus dudas." },
];

const faqs = [
  {
    q: "¿Cuánto dura el acceso?",
    a: "Es un pago único y el acceso es de por vida: podés ver los módulos las veces que quieras, a tu ritmo.",
  },
  {
    q: "¿Necesito tener batidora?",
    a: "No hace falta que sea de pie. Con una batidora de mano, o con un batidor de alambre y un bowl grande, alcanza. En el curso te muestro las dos técnicas.",
  },
  {
    q: "¿Es para principiantes?",
    a: "Sí. Está pensado desde cero: te explico las herramientas, los ingredientes y cada paso, sin conocimientos previos.",
  },
  {
    q: "¿Cómo recibo el curso?",
    a: "Cuando se confirma tu pago te llega un mail con el link de acceso. La primera vez creás tu contraseña y después entrás con tu mail desde cualquier dispositivo.",
  },
  {
    q: "¿Hay devolución?",
    a: "[COMPLETAR: política de devolución]",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <SmartImage
              src="/images/logo.png"
              alt="Myrco Cakes"
              className="h-14 w-auto max-w-[190px] object-contain sm:h-16 sm:max-w-none"
              placeholder="LOGO MYRCO CAKES"
              aspect="aspect-[3/1]"
            />
          </div>
          <CTAButton className="hidden !px-5 !py-2 !text-sm sm:inline-flex">
            Quiero anotarme
          </CTAButton>
        </div>
      </header>

      {/* 1. VSL */}
      <section className="relative overflow-hidden px-4 py-8 sm:py-14">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-sky/40 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-sky/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
            CURSO ONLINE DE BIZCOCHUELO
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            El <span style={{ color: "#F5B8D4" }}>Método</span>{" "}
            <span style={{ color: "#A9CDEC" }}>Myrco</span>:{" "}
            <span style={{ color: "var(--sky)" }}>bizcochuelo esponjoso</span>,
            parejo y rico, con el horno que ya tenés
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Mirá el video y conocé el paso a paso del curso online de Miriam,
            desde cero y sin gastar de más.
          </p>

          <div className="relative mt-8">
            {VSL_VIDEO_URL !== "PEGAR_URL_DEL_VIDEO" ? (
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/vsl-poster.png"
                src={VSL_VIDEO_URL}
                className="aspect-video w-full rounded-3xl bg-black shadow-puffy"
              />
            ) : (
              <div className="group relative aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-pink/60 to-sky/60 shadow-puffy">
                <div className="absolute inset-0 grid place-items-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-white/95 shadow-puffy sm:h-24 sm:w-24">
                    <span className="text-3xl text-pink-strong">▶</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
                  VIDEO DE VENTAS · REEMPLAZAR
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <CTAButton>Quiero anotarme</CTAButton>
            <p className="text-xs text-muted-foreground">
              Acceso de por vida · Pago único
            </p>
          </div>
        </div>
      </section>

      {/* 2. Dolor */}
      <section className="bg-pink/15 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>
            ¿No sabés por qué tu bizcochuelo{" "}
            <span className="text-pink-strong">se hunde</span>, queda crudo por
            adentro o se pega al molde?
          </SectionTitle>
          <p className="mt-4 text-lg text-muted-foreground">
            Si algo de esto te suena, no sos vos. Es la técnica que nadie te enseñó.
          </p>

          <ul className="mx-auto mt-10 grid max-w-2xl gap-3 text-left">
            {[
              "Se hunde en el centro cuando lo sacás del horno.",
              "Queda crudo por adentro y quemado por afuera.",
              "Sale seco, apelmazado o gomoso.",
              "Se pega al molde y se rompe al desmoldarlo.",
              "Te queda disparejo y no podés apilarlo.",
            ].map((s) => (
              <li
                key={s}
                className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink text-white">
                  ✕
                </span>
                <span className="text-base">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Para quién */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionTitle>
              Este curso es <span className="text-pink-strong">para vos</span> si…
            </SectionTitle>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perfiles.map((p, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 rounded-3xl border border-border bg-white p-5 shadow-soft ${
                  i === 6
                    ? "sm:col-span-2 sm:w-[calc(50%-0.5rem)] sm:justify-self-center lg:col-span-1 lg:w-auto lg:col-start-2"
                    : ""
                }`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky font-display font-bold text-foreground">
                  {i + 1}
                </span>
                <p className="text-base leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Autoridad */}
      <section className="bg-sky/20 px-4 py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <SmartImage
            src="/images/miriam.jpg"
            alt="Miriam"
            placeholder="FOTO DE MIRIAM AQUÍ"
            aspect="aspect-[4/5]"
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl object-cover shadow-soft"
          />
          <div>
            <span className="inline-block rounded-full bg-pink px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Quién te enseña
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Hola, soy <span className="text-pink-strong">Miriam</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Egresada del IGA en Chef Internacional y Alta Cocina, técnica en
              conservación de alimentos, creadora del <strong>Método Myrco</strong>.
            </p>
            <ul className="mt-5 space-y-2 text-base">
              {[
                "+20 años haciendo tortas, desde las más sencillas hasta pisos para casamientos.",
                "+10 años enseñando repostería a principiantes y avanzadas.",
                "Docente en institutos con clases de hasta 30 alumnas.",
                "+400 alumnas pasaron por mis clases presenciales.",
                "Cientos de tortas para eventos y casamientos.",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-pink-strong" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Temario */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-sky/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
              7 módulos
            </span>
            <SectionTitle>
              <span className="mt-3 block">Qué vas a aprender adentro</span>
            </SectionTitle>
          </div>

          <div className="mt-10 space-y-3">
            {modulos.map((m) => (
              <details
                key={m.n}
                className="group rounded-3xl border border-border bg-white p-5 shadow-soft [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pink font-display text-lg font-bold text-white">
                    {m.n}
                  </span>
                  <span className="min-w-0 flex-1 font-display text-lg font-semibold">
                    {m.t}
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-pink-strong transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 pl-[3.75rem] text-muted-foreground">{m.d}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 text-center">
            <CTAButton>Quiero mi cupo</CTAButton>
          </div>
        </div>
      </section>

      {/* 6. Bonus */}
      <section className="bg-sky/20 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <SectionTitle>
              Bonus: <span className="text-pink-strong">7 sabores</span> + calculadora de costos
            </SectionTitle>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Cuando estés dentro del curso, podés sumar un bonus para ir más allá de la base.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
              <SmartImage
                src="/images/bonus/sabores.jpg"
                alt="Variantes de sabor"
                placeholder="IMAGEN 7 VARIANTES DE SABOR"
                aspect="aspect-[4/3]"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold">7 variantes de sabor</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  marmolado, chocolate, naranja, limón, zanahoria, banana y bizcochuelo de colores
                  (mi técnica exclusiva), más agregados de frutas y frutos secos.
                </p>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
              <SmartImage
                src="/images/bonus/calculadora.gif"
                alt="Calculadora de costos"
                placeholder="GIF CALCULADORA DE COSTOS"
                aspect="aspect-[4/3]"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold">Calculadora de costos</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Para saber cuánto te sale cada bizcochuelo y a cuánto conviene venderlo.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Diferenciales */}
      <section className="bg-pink/15 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionTitle>Por qué el Método Myrco es distinto</SectionTitle>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {diferenciales.map((d) => (
              <div
                key={d.t}
                className="rounded-3xl bg-white p-6 shadow-soft"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky/60">
                  <d.icon className="h-6 w-6 text-foreground" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{d.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonios */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionTitle>
              Alumnas que ya lo <span className="text-pink-strong">lograron</span>
            </SectionTitle>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <SmartImage
                key={i}
                src={`/images/testimonios/testimonio-${i}.jpg`}
                alt=""
                placeholder={`TESTIMONIO ${i}`}
                aspect="aspect-square"
                className="aspect-square w-full rounded-3xl object-cover shadow-soft"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Oferta */}
      <section id="oferta" className="px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-pink bg-white p-6 shadow-puffy sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-pink/40 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-sky/40 blur-2xl" />

            <div className="relative text-center">
              <span className="inline-block rounded-full bg-pink-strong px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                CUPOS LIMITADOS
              </span>
              <div>
                <span className="mt-2 inline-block rounded-full bg-sky px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground">
                  25% OFF · POR 48 HORAS
                </span>
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl">
                Curso de Bizcochuelo <br />
                <span className="text-pink-strong">Método Myrco</span>
              </h2>

              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
                  <del className="font-display text-2xl font-semibold text-muted-foreground decoration-2 sm:text-3xl">
                    $52.000
                  </del>
                  <span className="font-display text-5xl font-bold sm:text-6xl">
                    $39.000
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pago único · Acceso de por vida
                </p>
              </div>

              <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left">
                {[
                  "Acceso de por vida al curso",
                  "7 módulos completos en video",
                  "Consultas por WhatsApp con Miriam",
                  "Aprendé a tu ritmo, cuando quieras",
                  "Soporte personalizado por WhatsApp: los cupos son limitados para poder acompañarte de verdad.",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-pink-strong" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col items-center gap-3">
                <CTAButton href={CHECKOUT_URL} className="w-full sm:w-auto">
                  Inscribirme ahora
                </CTAButton>
                <a
                  href={WHATSAPP_URL}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-sky bg-white px-6 py-3 text-sm font-semibold text-foreground transition-all active:scale-95"
                  style={{ borderColor: "var(--sky)" }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="bg-sky/20 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <SectionTitle>Preguntas frecuentes</SectionTitle>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <SmartImage
            src="/images/logo.png"
            alt="Myrco Cakes"
            placeholder="LOGO MYRCO CAKES"
            aspect="aspect-[3/1]"
            className="h-16 w-auto object-contain"
          />
          <a
            href={INSTAGRAM_URL}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-pink-strong"
          >
            <Instagram className="h-4 w-4" />
            @myrco.cakes
          </a>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Myrco Cakes · Todos los derechos reservados
          </p>
          <a
            id="arrepentimiento-pendiente"
            href="#arrepentimiento-pendiente"
            className="text-xs text-muted-foreground underline underline-offset-4 hover:text-pink-strong"
          >
            Botón de arrepentimiento
          </a>
        </div>
      </footer>

      {/* CTA flotante mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 p-3 shadow-puffy backdrop-blur sm:hidden">
        <a
          href={CHECKOUT_URL}
          className="flex w-full items-center justify-center rounded-full bg-pink-strong px-6 py-3.5 text-base font-bold font-display text-white active:scale-95"
        >
          Quiero mi cupo · $39.000
        </a>
      </div>
      <div className="h-20 sm:hidden" />
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-3xl border border-border bg-white shadow-soft">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-4 p-5 text-left"
      >
        <span className="min-w-0 flex-1 font-display text-base font-semibold sm:text-lg">
          {q}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-pink-strong transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-muted-foreground">{a}</div>
      )}
    </div>
  );
}
