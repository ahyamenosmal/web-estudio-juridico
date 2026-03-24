import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  HeartHandshake,
  ShieldAlert,
  Landmark,
  Check,
} from "lucide-react";

const services = [
  {
    title: "Derecho Laboral",
    subtitle: "Asesoría a trabajadores y empresas",
    description:
      "Brindamos asesoría y representación en materias laborales, tanto para trabajadores que necesitan defender sus derechos como para empleadores que requieren cumplimiento normativo, prevención de litigios y defensa ante reclamos o fiscalizaciones.",
    icon: BriefcaseBusiness,
    sections: [
      {
        heading: "Servicios para trabajadores",
        items: [
          "Despidos injustificados y procedimientos de autodespido.",
          "Tutelas por vulneración de derechos fundamentales, incluso con ocasión del despido.",
          "Orientación en casos de acoso laboral y aplicación de Ley Karin.",
          "Gestión frente a incumplimientos contractuales del empleador.",
          "Revisión documental, orientación sobre indemnizaciones y cálculos iniciales.",
          "Representación en etapa administrativa y judicial.",
        ],
      },
      {
        heading: "Servicios para empleadores",
        items: [
          "Revisión y retroalimentación de cumplimiento laboral.",
          "Preparación ante fiscalizaciones de la Dirección del Trabajo.",
          "Asesoría en formalidades de despido.",
          "Auditorías laborales de contratos, anexos, liquidaciones, asistencia, reglamento interno y finiquitos.",
          "Representación ante tribunales laborales y reclamos administrativos.",
        ],
      },
    ],
  },
  {
    title: "Derecho de Familia",
    subtitle: "Protección y mediación familiar",
    description:
      "Acompañamos procesos familiares que requieren orientación jurídica clara, sensibilidad y estrategia, buscando proteger derechos y dar estabilidad en momentos especialmente delicados.",
    icon: HeartHandshake,
    sections: [
      {
        heading: "Materias que abordamos",
        items: [
          "Divorcio de mutuo acuerdo, unilateral o culposo.",
          "Juicios de alimentos: demanda, aumento, rebaja o cese.",
          "Relación directa y regular (visitas).",
          "Determinación de cuidado personal (tuición).",
          "Declaración de bienes familiares.",
          "Autorización de salida del país para menores y otras medidas de protección.",
        ],
      },
    ],
  },
  {
    title: "Derechos del Deudor",
    subtitle: "Defensa en juicios ejecutivos y cobranza judicial",
    description:
      "Defendemos a personas que enfrentan demandas por deuda, notificaciones judiciales, embargos o cobros que pueden ser revisados jurídicamente. En muchos casos existen defensas legales, errores formales, prescripción o alternativas de negociación.",
    icon: ShieldAlert,
    sections: [
      {
        heading: "Servicios principales",
        items: [
          "Defensa en juicios ejecutivos civiles.",
          "Presentación de excepciones y oposición a la ejecución.",
          "Revisión de pagarés, cheques y contratos.",
          "Defensa frente a embargos judiciales.",
          "Análisis de prescripción de deudas.",
          "Negociación directa con acreedores.",
          "Estrategias legales para proteger el patrimonio.",
        ],
      },
      {
        heading: "Enfoque del estudio",
        items: [
          "Análisis jurídico estratégico de la demanda y sus documentos.",
          "Protección de bienes y resguardo patrimonial.",
          "Negociación profesional con acreedores.",
          "Representación efectiva en tribunales.",
          "Claridad y acompañamiento durante todo el proceso.",
        ],
      },
    ],
  },
  {
    title: "Liquidaciones y Reorganización",
    subtitle: "Soluciones legales ante insolvencia",
    description:
      "Asesoramos en procesos de reorganización financiera y liquidación, entregando alternativas ordenadas y legales para enfrentar situaciones de insolvencia tanto en personas naturales como en empresas.",
    icon: Landmark,
    sections: [
      {
        heading: "Servicios relacionados",
        items: [
          "Liquidación voluntaria de personas naturales.",
          "Liquidación de empresas.",
          "Asesoramiento en reorganización financiera.",
          "Patrocinio en procesos legales de insolvencia.",
          "Orientación estratégica para una solución ordenada y legal.",
        ],
      },
    ],
  },
];

export default function ServiciosPage() {
  return (
    <main className="bg-[#FAFAFA]">
      {/* HERO INTERNO */}
      <section className="border-b border-[#A6A6A5]/20 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
            Servicios
          </span>

          <h1 className="mt-5 max-w-4xl text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#2A2A2A] sm:text-[3.2rem] lg:text-[4rem]">
            Áreas de práctica orientadas a resolver problemas legales reales
          </h1>

          <p className="mt-6 max-w-3xl text-[16px] leading-8 text-[#485761] sm:text-[18px]">
            Nos especializamos en áreas clave del derecho, brindando soluciones
            integrales a personas naturales y empresas, con una asesoría
            cercana, transparente y estratégicamente enfocada en resultados.
          </p>
        </div>
      </section>

      {/* BLOQUES DE SERVICIO */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="overflow-hidden border border-[#A6A6A5]/18 bg-white shadow-[0_12px_30px_rgba(42,42,42,0.04)]"
                >
                  <div className="h-[4px] w-full bg-gradient-to-r from-[#005D7F] to-[#1F6B85]" />

                  <div className="grid gap-8 px-7 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10 lg:py-10">
                    {/* IZQUIERDA */}
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#005D7F]/8 text-[#005D7F]">
                        <Icon size={22} />
                      </div>

                      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#005D7F]">
                        {service.subtitle}
                      </p>

                      <h2 className="mt-3 text-[2rem] font-semibold leading-[1.12] text-[#2A2A2A] sm:text-[2.3rem]">
                        {service.title}
                      </h2>

                      <p className="mt-5 text-[15px] leading-8 text-[#485761] sm:text-[16px]">
                        {service.description}
                      </p>
                    </div>

                    {/* DERECHA */}
                    <div className="space-y-8">
                      {service.sections.map((section) => (
                        <div key={section.heading}>
                          <h3 className="text-[18px] font-semibold text-[#2A2A2A]">
                            {section.heading}
                          </h3>

                          <ul className="mt-4 space-y-3">
                            {section.items.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#005D7F]/10 text-[#005D7F]">
                                  <Check size={12} />
                                </div>
                                <span className="text-[14px] leading-7 text-[#485761] sm:text-[15px]">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}

                      <div className="pt-2">
                        <Link
                          href="/contacto"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#005D7F] transition-all duration-300 hover:gap-3"
                        >
                          Consultar por este servicio
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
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
