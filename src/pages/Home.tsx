import { useEffect, useState } from "react";
import { PMark } from "@/components/Logo";
import { DoodleChat, DoodleClock, DoodleMail, DoodleSpeed, Squiggle } from "@/components/Doodles";
import { GlFondo } from "@/components/GlFondo";
import { Page } from "@/components/Layout";
import {
  CtaFinal,
  Diagnostico,
  GrillaPaises,
  Preguntas,
  ResumenRapido,
} from "@/components/sections";
import { FAQ_HOME } from "@/content/home";
import { DIAGNOSTICO, MAILTO, NIVELES, PAISES, SERVICIOS, nombrePais } from "@/site";

const pasos = [
  {
    n: "01",
    titulo: "pedís el diagnóstico",
    Icon: DoodleMail,
    color: "var(--grad-teal)",
    texto:
      "Llenás el formulario o me mandás un WhatsApp contando qué te vuelve loco. Sin formalidades.",
  },
  {
    n: "02",
    titulo: "miro tu setup",
    Icon: DoodleChat,
    color: "var(--grad-yellow)",
    texto:
      "Veinte minutos de llamada: reviso cómo laburás hoy y te digo qué se puede arreglar (y qué no).",
  },
  {
    n: "03",
    titulo: "lo hago",
    Icon: DoodleSpeed,
    color: "var(--grad-purple)",
    texto: "Presupuesto claro, lo construimos, lo dejo andando y te explico cómo funciona.",
  },
];

const ESCALONES = [
  { tag: "primero", titulo: "te ayudo a ordenarte", color: "var(--grad-teal)" },
  {
    tag: "después",
    titulo: "te ayudo a encontrar tus problemas más grandes",
    color: "var(--grad-yellow)",
  },
  { tag: "ahí", titulo: "te ayudo a automatizar y a bajar el laburo", color: "var(--grad-pink)" },
  {
    tag: "y al final",
    titulo: "te ayudo a juntar toda tu información en un solo lugar",
    color: "var(--grad-purple)",
  },
];

function Puntos({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-1" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span key={i} className={`h-2.5 w-2.5 rounded-full ${i <= n ? "bg-ink" : "bg-hairline"}`} />
      ))}
    </span>
  );
}

export default function Home() {
  const [paisIdx, setPaisIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPaisIdx((i) => (i + 1) % PAISES.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  const pais = PAISES[paisIdx]!;

  return (
    <Page ctaHref="#diagnostico">
      {/* Hero */}
      <section
        className="panel wash relative px-5 py-10 text-center sm:px-10 sm:py-16"
        aria-labelledby="hero-title"
      >
        <GlFondo preset="hero" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto w-[9rem] sm:w-[12rem]">
            <PMark
              className="mascot-idle h-auto w-full drop-shadow-[0_30px_45px_rgba(10,17,40,0.25)]"
              alt="Papurro, la P del logo, saludando"
              priority
            />
          </div>

          <p className="pill mt-5 px-3 py-1.5 text-xs sm:text-sm">
            Para tiendas de e-commerce en{" "}
            <span aria-live="polite">
              {nombrePais(pais, "es")} {pais.bandera}
            </span>
          </p>

          <h1 id="hero-title" className="mt-5 text-[3.1rem] leading-[1.04] sm:text-7xl md:text-8xl">
            sacate <span className="marker">laburo</span> de encima.
          </h1>

          {/* Primer párrafo después del H1: es el que levanta un crawler que no
              baja hasta el resumen. Arranca con sujeto para que se pueda citar suelto. */}
          <p className="mx-auto mt-5 max-w-md text-base font-semibold sm:text-lg">
            Tener un e-commerce se siente como mil tareas chiquitas. Soy Papurro: una sola persona
            que te ayuda a sacártelas, en tiendas de Uruguay, Argentina y Estados Unidos.
          </p>

          <a
            href="#diagnostico"
            className="btn-press btn-rainbow mt-7 px-6 py-4 text-lg sm:text-xl"
          >
            diagnóstico gratis de {DIAGNOSTICO.minutos} min →
          </a>

          <p className="mt-3 text-xs font-semibold text-ink-soft">
            Una persona, no una agencia. Contesto yo, no un bot.
          </p>
        </div>
      </section>

      {/* Respuesta corta: lo primero que levanta un buscador o un asistente de IA */}
      <section className="card p-5 sm:p-9" aria-labelledby="que-es-title">
        <h2 id="que-es-title" className="text-2xl sm:text-3xl">
          menos tareas chiquitas para tu <span className="marker">e-commerce</span>
        </h2>
        <div className="mt-5">
          <ResumenRapido>
            Papurro es una persona —no una agencia ni un bot— que ayuda a tiendas de e-commerce de
            Uruguay, Argentina y Estados Unidos a ordenarse, encontrar sus problemas más grandes,
            automatizar y juntar toda su información en un solo lugar: clientes, números, logística,
            despacho y atención al cliente. Presupuesto por proyecto, sin planes mensuales.
            Contacto:{" "}
            <a href={MAILTO} className="underline underline-offset-4">
              info@papurro.com
            </a>
            , con respuesta en 24 a 48 horas hábiles.
          </ResumenRapido>
        </div>
      </section>

      {/* La escalera: cómo te ayudo */}
      <section className="card p-5 sm:p-9" aria-labelledby="escalera-title">
        <h2 id="escalera-title" className="text-3xl sm:text-5xl">
          de a <span className="marker">un escalón</span>
        </h2>
        <Squiggle className="mt-3" />

        <ol className="mt-8 space-y-5">
          {ESCALONES.map(({ tag, titulo, color }) => (
            <li key={titulo} className="grid grid-cols-[8px_1fr] gap-4">
              <span className="rounded-full" style={{ background: color }} aria-hidden="true" />
              <div className="py-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-ink-soft">
                  {tag}
                </p>
                <h3 className="mt-1 text-2xl sm:text-3xl">{titulo}</h3>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Servicios */}
      <section className="card p-5 sm:p-9" aria-labelledby="servicios-title">
        <h2 id="servicios-title" className="text-3xl sm:text-5xl">
          ¿qué hacés, <span className="marker">papurro</span>?
        </h2>
        <Squiggle className="mt-3" />

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-ink-soft sm:text-sm">
          {NIVELES.map((n, i) => (
            <li key={n} className="flex items-center gap-2">
              <Puntos n={i + 1} />
              {n}
            </li>
          ))}
        </ul>

        <ul className="mt-5 border-t border-hairline">
          {SERVICIOS.map(({ id, titulo, corto, nivel }) => (
            <li
              key={id}
              className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-hairline py-4"
            >
              <div>
                <h3 className="text-lg sm:text-2xl">{titulo}</h3>
                <p className="mt-1 text-sm sm:text-base">{corto}</p>
              </div>
              <span>
                <Puntos n={nivel} />
                <span className="sr-only">{NIVELES[nivel - 1]}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <GrillaPaises />

      {/* Quién es */}
      <section className="card p-5 sm:p-9" aria-labelledby="quien-title">
        <h2 id="quien-title" className="text-3xl sm:text-5xl">
          ¿quién es <span className="marker">papurro</span>?
        </h2>
        <Squiggle className="mt-3" />

        <p className="mt-6 text-lg font-extrabold text-ink sm:text-xl">
          Papurro no es una agencia. No es un equipo. No es un bot con nombre simpático.
        </p>
        <div className="mt-4 max-w-2xl space-y-4 text-sm leading-relaxed sm:text-base">
          <p>
            Es <span className="marker font-extrabold">una persona</span>. Una sola. Con una
            computadora y una paciencia rara para los detalles.
          </p>
          <p>
            Trabajo con pocas tiendas a la vez, porque prefiero hacer bien tres cosas que hacer mal
            treinta.
          </p>
          <p>
            Si me escribís, te contesto yo. Si algo no lo sé hacer, te lo digo. Y si no te sirvo, te
            lo digo también.
          </p>
        </div>

        <a href={MAILTO} className="btn-press btn-rainbow mt-7 px-6 py-3 text-base">
          escribime →
        </a>
      </section>

      {/* Precios */}
      <section className="card p-5 sm:p-9" aria-labelledby="precio-title">
        <h2 id="precio-title" className="text-3xl sm:text-5xl">
          ¿cuánto <span className="marker">sale</span>?
        </h2>
        <Squiggle className="mt-3" />

        <p className="mt-6 text-sm leading-relaxed sm:text-base">
          Cada tienda es un lío distinto, así que no vendo planes de $X por mes con estrellitas y
          letra chica.
        </p>
        <p className="mt-4 text-lg font-extrabold text-ink sm:text-xl">
          Me contás qué te duele → miro tu setup → te paso un número.
        </p>
        <p className="mt-4 text-sm leading-relaxed sm:text-base">
          Presupuesto por proyecto. Sin sorpresas y sin permanencia.
        </p>

        <ul className="mt-6 flex flex-wrap gap-3">
          {["Sin planes mensuales", "Sin letra chica", "Sin vendedor encima"].map((t) => (
            <li key={t} className="pill px-4 py-2 text-xs sm:text-sm">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Cómo laburamos */}
      <section className="card p-5 sm:p-9" aria-labelledby="pasos-title">
        <h2 id="pasos-title" className="text-3xl sm:text-5xl">
          cómo <span className="marker">laburamos</span>
        </h2>
        <Squiggle className="mt-3" />

        <ol className="mt-8 grid gap-5 sm:grid-cols-3">
          {pasos.map(({ n, titulo, texto, Icon, color }) => (
            <li key={n} className="card card-hover border border-hairline p-5">
              <span
                className="pill-grad h-11 w-11 font-display text-base"
                style={{ backgroundImage: "none", background: color }}
              >
                {n}
              </span>
              <Icon className="mt-5 h-9 w-9 text-ink" />
              <h3 className="mt-4 text-xl">{titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed">{texto}</p>
            </li>
          ))}
        </ol>

        <p className="mt-7 flex items-center gap-3 rounded-3xl bg-[color-mix(in_oklab,var(--grad-teal)_10%,white)] px-5 py-4 text-sm font-semibold">
          <DoodleClock className="h-6 w-6 shrink-0 text-ink" />
          Contesto en 24-48hs hábiles. Soy uno solo, tené paciencia 🐶
        </p>
      </section>

      <Diagnostico />

      <Preguntas faqs={FAQ_HOME} />

      <CtaFinal />
    </Page>
  );
}
