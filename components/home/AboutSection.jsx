import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Scale,
  ShieldCheck,
  MessagesSquare,
} from "lucide-react";

const pillars = [
  {
    title: "Cercanía",
    description:
      "Acompañamos cada caso con atención personalizada, entendiendo el impacto real que tiene en la vida de nuestros clientes.",
    icon: MessagesSquare,
  },
  {
    title: "Transparencia",
    description:
      "Entregamos información clara durante todo el proceso, reduciendo la incertidumbre y fortaleciendo la confianza.",
    icon: ShieldCheck,
  },
  {
    title: "Estrategia",
    description:
      "Abordamos cada asunto con gestión proactiva, criterio jurídico y orientación a soluciones efectivas.",
    icon: Scale,
  },
];

const teamMembers = [
  {
    name: "Carolina Elisa Pérez Araneda",
    role: "Abogada · Derecho Laboral y Familia",
    description:
      "Especialista en materias laborales y de familia, con enfoque cercano, estratégico y orientado a soluciones efectivas.",
    image: "/SOCIO.PNG",
  },
  {
    name: "Camilo Ignacio Vicuña Bahamonde",
    role: "Abogado · Derecho del Deudor, Civil, Familia y Tributario",
    description:
      "Asesoría y representación en conflictos patrimoniales, defensa del deudor, materias civiles, familiares y tributarias.",
    image: "/SOCIO.PNG",
  },
  {
    name: "Maximiliano Larraín",
    role: "Asesor Jurídico · Derecho Laboral",
    description:
      "Apoyo jurídico en materias laborales, con foco en orientación, estrategia y acompañamiento del cliente.",
    image: "/SOCIO.PNG",
  },
];

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-[#Ffffff] pt-14 pb-0 lg:pt-18">
      {/* Fondo general */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[8%] h-[240px] w-[240px] rounded-full bg-[#538DBA]/10 blur-3xl" />
        <div className="absolute right-[-8%] top-[28%] h-[300px] w-[300px] rounded-full bg-[#005D7F]/10 blur-3xl" />
        <div className="absolute bottom-[-110px] left-1/2 h-[220px] w-[110%] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-[#5987A4]/10 via-[#538DBA]/8 to-[#005D7F]/10" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #2A2A2A 1px, transparent 1px), linear-gradient(to bottom, #2A2A2A 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(250,250,250,0.72),rgba(250,250,250,0.88))]" />
      </div>

      {/* SOBRE EL ESTUDIO */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-12">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -left-5 -top-5 hidden h-[88%] w-[82%] rounded-[28px] border border-[#005D7F]/12 bg-gradient-to-br from-[#005D7F]/8 to-transparent lg:block" />

            <div className="relative overflow-hidden rounded-[24px] border border-[#A6A6A5]/25 bg-white shadow-[0_20px_50px_rgba(42,42,42,0.06)]">
              <Image
                src="/EQUIPO.PNG"
                alt="Equipo Pérez-Larraín Abogados"
                width={900}
                height={1100}
                className="h-[430px] w-full object-cover sm:h-[540px]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#005D7F]/18 via-transparent to-transparent" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center text-[12px] font-semibold uppercase tracking-[0.18em] text-[#485761]">
              Sobre el estudio
            </span>

            <h2 className="mt-4 max-w-xl text-[2.3rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[#2A2A2A] sm:text-[2.8rem] lg:text-[3.2rem]">
              Cercanía, claridad y estrategia para acompañarte en cada etapa
            </h2>

            <p className="mt-6 max-w-2xl text-[15px] leading-8 text-[#485761] sm:text-[17px]">
              Pérez-Larraín Abogados es un estudio jurídico boutique enfocado en
              brindar asesoría legal con un trato cercano, comunicación clara y
              una gestión proactiva de cada caso.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#485761] sm:text-[17px]">
              Nuestro objetivo es entregar soluciones efectivas y acompañamiento
              real a personas y empresas, reduciendo la incertidumbre y
              fortaleciendo la confianza durante todo el proceso.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Atención personalizada y empática.",
                "Comunicación transparente en cada etapa.",
                "Defensa estratégica de tus derechos.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#005D7F]/10 text-[#005D7F]">
                    <Check size={14} />
                  </div>
                  <p className="text-sm leading-7 text-[#2A2A2A] sm:text-[15px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/nosotros"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#005D7F] px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[#485761]"
              >
                Conoce más
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/contacto"
                className="inline-flex items-center justify-center px-1 py-2 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:text-[#005D7F]"
              >
                Agenda tu consulta
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* PILARES FULL WIDTH */}

      <div
        className="relative mt-16 w-full py-20"
        style={{
          backgroundImage: "url('/FONDO.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* overlay institucional */}
        <div className="absolute inset-0 bg-[#CAE0F0]/80" />

        {/* contenido */}
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#485761]">
              Nuestros pilares
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-[22px] bg-white/90 shadow-[0_12px_28px_rgba(42,42,42,0.08)] ring-1 ring-black/[0.04] backdrop-blur-sm transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_18px_38px_rgba(42,42,42,0.12)]"
                >
                  <div className="h-[45px] w-full bg-gradient-to-r from-[#005D7F] to-[#1F6B85]" />

                  <div className="absolute left-6 top-[25px] flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-[#DCE4E8] text-[#1F6B85] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} />
                  </div>

                  <div className="px-6 pb-6 pt-10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F6B85]">
                      Pilar del estudio
                    </p>

                    <h3 className="mt-3 text-[19px] font-semibold leading-snug text-[#2A2A2A]">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-[14px] leading-7 text-[#5A6A73]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* EQUIPO */}
      <div className="relative mt-5 overflow-hidden pt-10 pb-20">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-3xl font-semibold text-[#2A2A2A] sm:text-4xl">
                Conoce a nuestro equipo
              </h3>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="group relative overflow-hidden border border-[#A6A6A5]/18 bg-white shadow-[0_10px_24px_rgba(42,42,42,0.05)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_16px_34px_rgba(42,42,42,0.08)]"
              >
                <div className="h-[5px] w-full bg-[#005D7F]" />

                <div className="relative overflow-hidden bg-[#EAEFF2]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={700}
                    height={820}
                    className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="px-6 py-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#005D7F]">
                    Equipo jurídico
                  </p>

                  <h4 className="mt-3 text-[24px] font-semibold leading-[1.18] text-[#2A2A2A]">
                    {member.name}
                  </h4>

                  <p className="mt-3 text-[15px] font-medium leading-7 text-[#005D7F]">
                    {member.role}
                  </p>

                  <div className="mt-4 h-px w-14 bg-[#A6A6A5]/30" />

                  <p className="mt-4 text-[15px] leading-8 text-[#5A6A73]">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
