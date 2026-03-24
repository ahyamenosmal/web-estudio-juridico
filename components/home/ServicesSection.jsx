import Link from "next/link";
import {
  Scale,
  HeartHandshake,
  ShieldAlert,
  Landmark,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Derecho Laboral",
    subtitle: "Trabajadores y empleadores",
    description:
      "Asesoría y representación en despidos, tutela de derechos fundamentales, acoso laboral, cumplimiento normativo y auditorías laborales.",
    cases: [
      "Despido injustificado",
      "Autodespido",
      "Acoso laboral",
      "Auditoría laboral",
    ],
    icon: Scale,
  },
  {
    title: "Derecho de Familia",
    subtitle: "Protección y mediación familiar",
    description:
      "Acompañamiento legal en procesos de divorcio, pensión de alimentos, cuidado personal, visitas y medidas de protección.",
    cases: [
      "Divorcio",
      "Pensión de alimentos",
      "Cuidado personal",
      "Violencia intrafamiliar",
    ],
    icon: HeartHandshake,
  },
  {
    title: "Defensa del Deudor",
    subtitle: "Juicios ejecutivos y cobranzas",
    description:
      "Defensa estratégica frente a demandas por deuda, embargos, pagarés y negociación con acreedores.",
    cases: ["Embargos", "Juicios ejecutivos", "Pagarés", "Cheques"],
    icon: ShieldAlert,
  },
  {
    title: "Reorganización y Liquidación",
    subtitle: "Protección financiera",
    description:
      "Asesoría en procesos de reorganización financiera, renegociación de deudas y liquidación de bienes.",
    cases: [
      "Quiebra persona natural",
      "Reorganización empresa",
      "Renegociación",
    ],
    icon: Landmark,
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* 🔵 Imagen de fondo */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url('/FONDO.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* 🔵 Overlay blanco elegante */}
      <div className="absolute inset-0 -z-10 bg-white/72" />

      {/* 🔵 Grid institucional sutil (opcional pero muy pro) */}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
            Áreas de práctica
          </span>

          <h2 className="mt-4 text-[2.4rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[#2A2A2A] sm:text-[3rem]">
            Soluciones legales para los desafíos que enfrentas
          </h2>

          <p className="mt-6 text-[16px] leading-8 text-[#5A6A73]">
            Brindamos asesoría jurídica cercana, estratégica y transparente,
            acompañando cada caso con enfoque en resultados concretos.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-7 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative bg-white p-8 shadow-[0_18px_45px_rgba(42,42,42,0.06)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_28px_70px_rgba(42,42,42,0.12)]"
              >
                {/* barra lateral hover */}
                <div className="absolute left-0 top-0 h-full w-[3px] bg-[#005D7F] opacity-0 transition-all duration-300 group-hover:opacity-100" />

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#005D7F]/8 text-[#005D7F]">
                    <Icon size={22} />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#005D7F]">
                      {service.subtitle}
                    </p>

                    <h3 className="mt-2 text-[24px] font-semibold leading-[1.2] text-[#2A2A2A]">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-6 text-[15px] leading-8 text-[#5A6A73]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {service.cases.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 text-[14px] text-[#2A2A2A]"
                    >
                      <span className="mt-[9px] h-[4px] w-[4px] rounded-full bg-[#005D7F]" />
                      {c}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/servicios"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#005D7F] transition-all duration-300 group-hover:gap-3"
                >
                  Ver más
                  <ArrowRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
