import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  Scale,
} from "lucide-react";

const values = [
  {
    title: "Cercanía",
    description:
      "Entendemos el impacto personal y profesional que tiene cada caso, por eso entregamos un acompañamiento real y personalizado.",
    icon: MessagesSquare,
  },
  {
    title: "Transparencia",
    description:
      "Mantenemos a nuestros clientes informados en cada etapa del proceso, con comunicación clara y honesta.",
    icon: ShieldCheck,
  },
  {
    title: "Gestión proactiva",
    description:
      "Abordamos cada asunto con estrategia, criterio jurídico y foco en generar soluciones efectivas.",
    icon: Scale,
  },
];

const teamMembers = [
  {
    name: "Carolina Elisa Pérez Araneda",
    role: "Abogada · Derecho Laboral y Familia",
    description:
      "Especialista en derecho laboral y de familia, con enfoque cercano, estratégico y orientado a soluciones efectivas.",
    image: "/SOCIO.png",
  },
  {
    name: "Camilo Ignacio Vicuña Bahamonde",
    role: "Abogado · Derecho del Deudor, Civil, Familia y Tributario",
    description:
      "Asesoría y representación en defensa del deudor, materias civiles, familiares y tributarias.",
    image: "/SOCIO.png",
  },
  {
    name: "Maximiliano Larraín",
    role: "Asesor Jurídico · Derecho Laboral",
    description:
      "Apoyo jurídico en materias laborales, con foco en orientación, estrategia y acompañamiento del cliente.",
    image: "/SOCIO.png",
  },
];

export default function NosotrosPage() {
  return (
    <main className="bg-[#FAFAFA]">
      {/* HERO INTERNO */}
      <section className="border-b border-[#A6A6A5]/20 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
            Nosotros
          </span>

          <h1 className="mt-5 max-w-4xl text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#2A2A2A] sm:text-[3.2rem] lg:text-[4rem]">
            Un estudio jurídico boutique enfocado en cercanía, claridad y
            resultados
          </h1>

          <p className="mt-6 max-w-3xl text-[16px] leading-8 text-[#485761] sm:text-[18px]">
            En Pérez-Larraín Abogados entendemos que cada problema legal impacta
            directamente en la vida de una persona o en el futuro de una
            empresa. Por eso, cada caso es abordado con prioridad, compromiso y
            una estrategia jurídica orientada a soluciones efectivas.
          </p>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#A6A6A5]/20 bg-white shadow-[0_18px_40px_rgba(42,42,42,0.06)]">
            <Image
              src="/EQUIPO.PNG"
              alt="Equipo Pérez-Larraín Abogados"
              width={1000}
              height={1200}
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
          </div>

          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
              Quiénes somos
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#2A2A2A] sm:text-4xl">
              Asesoría jurídica cercana, estratégica y comprometida
            </h2>

            <p className="mt-6 text-base leading-8 text-[#485761] sm:text-lg">
              Pérez-Larraín Abogados es un estudio jurídico boutique dedicado a
              ofrecer asesoramiento legal de excelencia, con un enfoque basado
              en la cercanía, la comunicación transparente y la gestión
              proactiva de los asuntos de sus clientes.
            </p>

            <p className="mt-5 text-base leading-8 text-[#485761]">
              Nuestro compromiso es generar soluciones efectivas, minimizando la
              incertidumbre y entregando la certeza que cada cliente necesita,
              mediante un servicio jurídico completo, empático y estratégico.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Asesoría legal cercana y personalizada.",
                "Comunicación transparente en cada etapa.",
                "Gestión proactiva y orientación a resultados.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#005D7F]/10 text-[#005D7F]">
                    <Check size={14} />
                  </div>
                  <p className="text-sm leading-7 text-[#2A2A2A] sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3 border-l-2 border-[#005D7F] pl-4">
              <MapPin size={18} className="mt-1 shrink-0 text-[#005D7F]" />
              <p className="text-sm leading-7 text-[#485761]">
                José Manuel Irarrázaval N° 0180, oficina 207, Puente Alto,
                Santiago, Región Metropolitana.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NUESTRO ENFOQUE - FULL WIDTH */}
      <section className="w-full bg-[#F3F6F8] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
              Nuestro enfoque
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#2A2A2A] sm:text-4xl">
              Una forma de ejercer el derecho basada en confianza y estrategia
            </h2>

            <p className="mt-5 text-[15px] leading-8 text-[#485761] sm:text-[17px]">
              Nuestro trabajo combina cercanía, comunicación clara y criterio
              jurídico para acompañar a cada cliente con soluciones efectivas y
              un enfoque humano.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="border-l-[3px] border-[#005D7F] bg-white px-6 py-6 shadow-[0_10px_24px_rgba(42,42,42,0.04)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_16px_34px_rgba(42,42,42,0.07)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#005D7F]/8 text-[#005D7F]">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-5 text-[22px] font-semibold text-[#2A2A2A]">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-[14px] leading-7 text-[#485761]">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
                Equipo
              </span>
              <h2 className="mt-3 text-3xl font-semibold text-[#2A2A2A] sm:text-4xl">
                El equipo detrás de Pérez-Larraín Abogados
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="group overflow-hidden rounded-[24px] border border-[#A6A6A5]/18 bg-white shadow-[0_12px_30px_rgba(42,42,42,0.05)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_18px_40px_rgba(42,42,42,0.08)]"
              >
                <div className="relative h-[280px] overflow-hidden bg-[#F2F4F5]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={700}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-[#2A2A2A]">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#005D7F]">
                    {member.role}
                  </p>

                  <div className="mx-auto mt-4 h-px w-16 bg-[#A6A6A5]/30" />

                  <p className="mt-4 text-sm leading-7 text-[#485761]">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-[#2A2A2A] py-16 text-[#FAFAFA] lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6A6A5]">
              Contacto
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
              Cuéntanos tu caso y evaluemos la mejor estrategia legal
            </h2>

            <p className="mt-4 text-base leading-8 text-[#D8D8D8]">
              Si necesitas orientación jurídica, estamos disponibles para
              acompañarte con una asesoría clara, cercana y orientada a
              soluciones.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#FAFAFA] px-6 py-3 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[#E9E9E9]"
            >
              Agenda tu consulta
              <ArrowRight size={16} />
            </Link>

            <a
              href="https://wa.me/56953534927"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[10px] border border-white/20 px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[1px] hover:border-white/40 hover:bg-white/5"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
