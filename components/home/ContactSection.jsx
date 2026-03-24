import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  ArrowUpRight,
} from "lucide-react";

const contactItems = [
  {
    title: "Teléfono",
    value: "+56 9 5353 4927",
    href: "tel:+56953534927",
    icon: Phone,
  },
  {
    title: "Correo",
    value: "contacto@lpabogados.com",
    href: "mailto:contacto@lpabogados.com",
    icon: Mail,
  },
  {
    title: "Instagram",
    value: "@tuabogadaCari",
    href: "https://www.instagram.com/tuabogadacari/",
    icon: Instagram,
    external: true,
  },
  {
    title: "Dirección",
    value:
      "José Manuel Irarrázaval N° 0180, oficina 207, Puente Alto, Santiago, Región Metropolitana",
    href: "https://www.google.com/maps/search/?api=1&query=José+Manuel+Irarrázaval+0180+oficina+207+Puente+Alto+Santiago+Región+Metropolitana",
    icon: MapPin,
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      {/* FONDO CON IMAGEN */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/FONDO.svg"
          alt=""
          className="h-full w-full object-cover opacity-[0.60]"
        />
        <div className="absolute inset-0 bg-white/60" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
              Contacto
            </span>

            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#2A2A2A] sm:text-4xl lg:text-5xl">
              Hablemos de tu caso con claridad y confianza.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#485761] sm:text-lg">
              Si necesitas orientación jurídica, puedes contactarnos por
              teléfono, correo, WhatsApp o visitarnos en nuestra oficina.
              Estamos aquí para acompañarte con cercanía, estrategia y
              transparencia.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/56953534927"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#1F9D55] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-[1px] hover:bg-[#18864A]"
              >
                <MessageCircle size={16} />
                Escríbenos por WhatsApp
              </a>

              <a
                href="tel:+56953534927"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#A6A6A5]/35 bg-white px-6 py-3 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:-translate-y-[1px] hover:border-[#005D7F] hover:text-[#005D7F]"
              >
                Llamar ahora
              </a>
            </div>

            <div className="mt-10 grid gap-4">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="group flex items-start gap-4 border border-[#A6A6A5]/18 bg-white p-5 transition-all duration-300 hover:-translate-y-[2px] hover:border-[#005D7F]/22 hover:shadow-[0_12px_30px_rgba(42,42,42,0.05)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#005D7F]/8 text-[#005D7F]">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#485761]">
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[#2A2A2A]">
                        {item.value}
                      </p>
                    </div>

                    {item.external && (
                      <ArrowUpRight
                        size={18}
                        className="ml-auto mt-1 shrink-0 text-[#A6A6A5] transition-colors duration-300 group-hover:text-[#005D7F]"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* FORMULARIO */}
          <div className="self-start border border-[#A6A6A5]/18 bg-white p-6 mt-7 shadow-[0_14px_35px_rgba(42,42,42,0.05)] sm:p-8">
            <div className="max-w-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#005D7F]">
                Formulario de contacto
              </p>

              <h3 className="mt-3 text-2xl font-semibold text-[#2A2A2A] sm:text-3xl">
                Cuéntanos brevemente tu consulta
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#485761]">
                Completa este formulario y te contactaremos a la brevedad para
                orientarte sobre tu caso.
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-2 block text-sm font-medium text-[#2A2A2A]"
                  >
                    Nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full rounded-[10px] border border-[#A6A6A5]/35 bg-[#FAFAFA] px-4 py-3 text-sm text-[#2A2A2A] outline-none transition-all duration-300 placeholder:text-[#A6A6A5] focus:border-[#005D7F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefono"
                    className="mb-2 block text-sm font-medium text-[#2A2A2A]"
                  >
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    placeholder="+56 9 ..."
                    className="w-full rounded-[10px] border border-[#A6A6A5]/35 bg-[#FAFAFA] px-4 py-3 text-sm text-[#2A2A2A] outline-none transition-all duration-300 placeholder:text-[#A6A6A5] focus:border-[#005D7F]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#2A2A2A]"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full rounded-[10px] border border-[#A6A6A5]/35 bg-[#FAFAFA] px-4 py-3 text-sm text-[#2A2A2A] outline-none transition-all duration-300 placeholder:text-[#A6A6A5] focus:border-[#005D7F]"
                />
              </div>

              <div>
                <label
                  htmlFor="asunto"
                  className="mb-2 block text-sm font-medium text-[#2A2A2A]"
                >
                  Asunto
                </label>
                <input
                  id="asunto"
                  name="asunto"
                  type="text"
                  placeholder="Ej. Consulta laboral"
                  className="w-full rounded-[10px] border border-[#A6A6A5]/35 bg-[#FAFAFA] px-4 py-3 text-sm text-[#2A2A2A] outline-none transition-all duration-300 placeholder:text-[#A6A6A5] focus:border-[#005D7F]"
                />
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-2 block text-sm font-medium text-[#2A2A2A]"
                >
                  Consulta
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  placeholder="Cuéntanos brevemente tu situación"
                  className="w-full resize-none rounded-[10px] border border-[#A6A6A5]/35 bg-[#FAFAFA] px-4 py-3 text-sm text-[#2A2A2A] outline-none transition-all duration-300 placeholder:text-[#A6A6A5] focus:border-[#005D7F]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-[10px] bg-[#005D7F] px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[#485761]"
              >
                Enviar consulta
              </button>
            </form>

            <div className="mt-8 border-t border-[#A6A6A5]/20 pt-6">
              <p className="text-sm leading-7 text-[#485761]">
                También puedes escribirnos directamente por WhatsApp si
                prefieres una respuesta más inmediata.
              </p>

              <a
                href="https://wa.me/56953534927"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#005D7F] transition-all duration-300 hover:gap-3"
              >
                Ir a WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
