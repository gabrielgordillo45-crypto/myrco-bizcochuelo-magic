import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Play,
  Check,
  ChevronDown,
  MessageCircle,
  Clock,
  Award,
  Heart,
  Cake,
  Instagram,
} from "lucide-react";

// TODO: Reemplazar por el link real de Tiendup una vez creado el producto.
const CHECKOUT_URL = "https://tiendup.com/PLACEHOLDER-LINK-CHECKOUT";
// TODO: Reemplazar por el número real de WhatsApp de Myrco.
const WHATSAPP_URL = "https://wa.me/549XXXXXXXXXX";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Curso de Bizcochuelo — Método Myrco" },
      {
        name: "description",
        content:
          "Aprendé a hacer el bizcochuelo perfecto con el Método Myrco. Acceso de por vida, 7 módulos y consultas por WhatsApp.",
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

function CTAButton({
  children = "Quiero anotarme",
  href = "#oferta",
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
  { icon: Award, t: "Producción real para eventos", d: "Aprendé a escalar tus pedidos." },
  { icon: Check, t: "Desde cero, sin gastar de más", d: "Ingredientes accesibles." },
  { icon: Clock, t: "Acceso de por vida", d: "Mirá el curso a tu ritmo, cuando quieras." },
  { icon: MessageCircle, t: "Consultas por WhatsApp", d: "Contás conmigo para tus dudas." },
];

const faqs = [
  {
    q: "¿Cuánto dura el acceso al curso?",
    a: "El acceso es de por vida. Una vez que te inscribís, podés ver el curso cuando quieras y las veces que quieras, sin vencimiento.",
  },
  {
    q: "¿Necesito tener batidora?",
    a: "No. Te enseño la técnica con máquina y también a mano, así que podés hacer el curso con lo que ya tengas en tu cocina.",
  },
  {
    q: "¿Es para principiantes?",
    a: "Sí. El curso está pensado para arrancar desde cero, pero también sirve si ya tenés experiencia y querés perfeccionar la técnica.",
  },
  {
    q: "¿Cómo recibo el curso?",
    a: "Se accede desde la plataforma Tiendup con tu usuario y contraseña. Después de pagar recibís los datos de acceso por mail.",
  },
  {
    q: "¿Hay devolución?",
    a: "Ante cualquier duda antes de comprar, podés escribirme por WhatsApp y te respondo personalmente para que decidas con toda la información.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-pink text-white">
              <Cake className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold">
              <span className="text-pink-strong">Myrco</span>{" "}
              <span className="text-sky-600" style={{ color: "var(--sky)" }}>Cakes</span>
            </span>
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
            Curso online · Método Myrco
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Que el <span className="text-pink-strong">bizcochuelo</span> deje de
            ser tu <span style={{ color: "var(--sky)" }}>dolor de cabeza</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Mirá el video y descubrí el paso a paso para que te salga
            perfecto, siempre — con el horno y los ingredientes que ya tenés.
          </p>

          <div className="relative mt-8">
            <div className="group relative aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-pink/60 to-sky/60 shadow-puffy">
              <div className="absolute inset-0 grid place-items-center">
                <button
                  aria-label="Reproducir video de ventas"
                  className="grid h-20 w-20 place-items-center rounded-full bg-white/95 shadow-puffy transition-transform group-hover:scale-105 sm:h-24 sm:w-24"
                >
                  <Play className="h-8 w-8 translate-x-0.5 fill-pink-strong text-pink-strong sm:h-10 sm:w-10" />
                </button>
              </div>
              <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
                VIDEO DE VENTAS · REEMPLAZAR
              </div>
            </div>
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
                className="flex items-start gap-3 rounded-3xl border border-border bg-white p-5 shadow-soft"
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
          <Placeholder
            label="FOTO DE MIRIAM AQUÍ"
            aspect="aspect-[4/5]"
            className="mx-auto w-full max-w-sm bg-white"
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

      {/* 6. Diferenciales */}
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

      {/* 7. Testimonios */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionTitle>
              Alumnas que ya lo <span className="text-pink-strong">lograron</span>
            </SectionTitle>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-3xl border border-border bg-white p-6 shadow-soft"
              >
                <Placeholder
                  label={`FOTO ALUMNA ${i}`}
                  aspect="aspect-square"
                  className="mb-4 !rounded-2xl"
                />
                <p className="text-base italic text-foreground">
                  “Acá va el testimonio de una alumna que hizo el curso y le
                  cambió la vida en la cocina.”
                </p>
                <p className="mt-4 font-display font-semibold text-pink-strong">
                  Nombre de la alumna
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Oferta */}
      <section id="oferta" className="px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-pink bg-white p-6 shadow-puffy sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-pink/40 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-sky/40 blur-2xl" />

            <div className="relative text-center">
              <span className="inline-block rounded-full bg-pink-strong px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                Oferta de lanzamiento
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl">
                Curso de Bizcochuelo <br />
                <span className="text-pink-strong">Método Myrco</span>
              </h2>

              <div className="mt-6">
                <div className="font-display text-5xl font-bold sm:text-6xl">
                  $37.500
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

      {/* 9. FAQ */}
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
          <Placeholder
            label="LOGO MYRCO CAKES"
            aspect="aspect-[3/1]"
            className="w-48 !rounded-2xl"
          />
          <div className="font-display text-lg">
            <span className="text-pink-strong font-bold">Myrco</span>{" "}
            <span style={{ color: "var(--sky)" }} className="font-bold">Cakes</span>
          </div>
          <a
            href="https://instagram.com/myrco.cakes"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-pink-strong"
          >
            <Instagram className="h-4 w-4" />
            @myrco.cakes
          </a>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Myrco Cakes · Todos los derechos reservados
          </p>
        </div>
      </footer>

      {/* CTA flotante mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 p-3 shadow-puffy backdrop-blur sm:hidden">
        <a
          href={CHECKOUT_URL}
          className="flex w-full items-center justify-center rounded-full bg-pink-strong px-6 py-3.5 text-base font-bold font-display text-white active:scale-95"
        >
          Quiero mi cupo · $37.500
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
