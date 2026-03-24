import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  HeartHandshake,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

const featuredServices = [
  {
    title: "Derecho Laboral",
    subtitle: "Trabajadores y empleadores",
    description:
      "Asesoría y representación en despidos, tutela de derechos, acoso laboral, cumplimiento normativo y auditorías laborales.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Derecho de Familia",
    subtitle: "Protección y mediación familiar",
    description:
      "Divorcio, pensión de alimentos, cuidado personal, relación directa y regular, bienes familiares y medidas de protección.",
    icon: HeartHandshake,
  },
  {
    title: "Defensa del Deudor",
    subtitle: "Juicios ejecutivos y cobranzas",
    description:
      "Defensa frente a demandas por deuda, embargos, pagarés, cheques, prescripción y negociación con acreedores.",
    icon: ShieldAlert,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#BDD7E6]">
      {/* =========================
          FONDO HERO
      ========================= */}
      <div className="absolute inset-0 z-0">
        {/* SVG de fondo */}
        <Image
          src="/FONDO.svg"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.28]"
        />

        {/* velo institucional */}
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(250,250,250,0.45)_0%,rgba(189,215,230,0.38)_32%,rgba(189,215,230,0.28)_60%,rgba(189,215,230,0.40)_100%)]" />

        {/* blobs */}
        <div className="absolute left-[-8%] top-[18%] h-[320px] w-[320px] rounded-full bg-[#538DBA]/10 blur-3xl" />
        <div className="absolute right-[-10%] top-[5%] h-[360px] w-[360px] rounded-full bg-[#005D7F]/12 blur-3xl" />
        <div className="absolute bottom-[-120px] left-1/2 h-[260px] w-[110%] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-[#5987A4]/12 via-[#538DBA]/10 to-[#005D7F]/12" />
      </div>

      {/* =========================
          CONTENIDO HERO
      ========================= */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          {/* TEXTO */}
          <div className="max-w-2xl">
            <span className="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#485761]">
              Estudio jurídico boutique | Puente Alto · Santiago
            </span>

            <h1 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#2A2A2A] sm:text-4xl lg:text-[3.35rem]">
              Tu problema legal merece una solución clara y oportuna
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-8 text-[#485761] sm:text-[17px]">
              En Pérez-Larraín Abogados entregamos asesoría legal cercana,
              transparente y estratégica, acompañando a personas y empresas en
              materias laborales, de familia y defensa del deudor.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#005D7F] px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[#485761]"
              >
                Agenda tu consulta
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/servicios"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#A6A6A5]/35 bg-white/95 px-6 py-3 text-sm font-semibold text-[#2A2A2A] backdrop-blur-sm transition-all duration-300 hover:-translate-y-[1px] hover:border-[#005D7F] hover:text-[#005D7F]"
              >
                Ver servicios
              </Link>
            </div>
          </div>

          {/* IMAGEN HERO */}
          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden h-[88%] w-[82%] rounded-[28px] border border-[#005D7F]/12 bg-gradient-to-br from-[#005D7F]/8 to-transparent lg:block" />

            <div className="relative min-h-[320px] overflow-hidden rounded-[24px] border border-[#A6A6A5]/25 bg-white shadow-[0_22px_52px_rgba(42,42,42,0.08)] sm:min-h-[390px]">
              <Image
                src="/EQUIPO1.PNG"
                alt="Equipo Pérez-Larraín Abogados"
                fill
                priority
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-tr from-[#005D7F]/22 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/10 to-transparent" />
            </div>
          </div>
        </div>

        {/* =========================
            SERVICIOS DESTACADOS
        ========================= */}
        <div className="mt-14 lg:mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#485761]">
              Servicios destacados
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group relative overflow-hidden rounded-[22px] bg-[#Ffffff] shadow-[0_10px_24px_rgba(42,42,42,0.07)] ring-1 ring-black/[0.02] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_16px_34px_rgba(42,42,42,0.1)]"
                >
                  <div className="h-[45px] w-full bg-gradient-to-r from-[#005D7F] to-[#1F6B85]" />

                  <div className="absolute left-6 top-[25px] flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F3F4F5] bg-[#DCE4E8] text-[#1F6B85] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} />
                  </div>

                  <div className="px-6 pb-6 pt-10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F6B85]">
                      {service.subtitle}
                    </p>

                    <h3 className="mt-3 text-[19px] font-semibold leading-snug text-[#2A2A2A]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[14px] leading-7 text-[#5A6A73]">
                      {service.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#1F6B85] transition-all duration-300 group-hover:gap-3">
                      Conocer más
                      <ArrowRight size={15} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
