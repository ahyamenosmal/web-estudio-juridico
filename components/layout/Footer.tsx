import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

const services = [
  "Derecho Laboral",
  "Derecho de Familia",
  "Derechos del Deudor",
  "Liquidación y Reorganización",
];

export default function Footer() {
  return (
    <footer className="border-t border-[#A6A6A5]/20 bg-[#2A2A2A] text-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/LOGO.svg"
                alt="Pérez-Larraín Abogados"
                width={220}
                height={60}
                className="h-auto w-[170px] "
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#FAFAFA]/78">
              Estudio jurídico boutique enfocado en brindar asesoría legal
              cercana, transparente y estratégica a personas y empresas.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FAFAFA]">
              Navegación
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FAFAFA]/78 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FAFAFA]">
              Áreas de práctica
            </h3>

            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service} className="text-sm text-[#FAFAFA]/78">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FAFAFA]">
              Contacto
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href="tel:+56953534927"
                className="flex items-start gap-3 text-sm text-[#FAFAFA]/78 transition-colors duration-300 hover:text-white"
              >
                <Phone size={16} className="mt-1 shrink-0 text-[#538DBA]" />
                <span>+56 9 5353 4927</span>
              </a>

              <a
                href="mailto:contacto@lpabogados.com"
                className="flex items-start gap-3 text-sm text-[#FAFAFA]/78 transition-colors duration-300 hover:text-white"
              >
                <Mail size={16} className="mt-1 shrink-0 text-[#538DBA]" />
                <span>contacto@lpabogados.com</span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=José+Manuel+Irarrázaval+0180+oficina+207+Puente+Alto+Santiago+Región+Metropolitana"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-sm leading-7 text-[#FAFAFA]/78 transition-colors duration-300 hover:text-white"
              >
                <MapPin size={16} className="mt-1 shrink-0 text-[#538DBA]" />
                <span>
                  José Manuel Irarrázaval N° 0180, oficina 207, Puente Alto,
                  Santiago, Región Metropolitana
                </span>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/tuabogadacari/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#538DBA]"
              >
                <Instagram size={16} />
              </a>

              <a
                href="mailto:contacto@lpabogados.com"
                aria-label="Correo"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#538DBA]"
              >
                <Mail size={16} />
              </a>

              <a
                href="https://wa.me/56953534927"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F9D55] text-white transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#18864A]"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-sm text-[#FAFAFA]/60 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Pérez-Larraín Abogados. Todos los derechos reservados.</p>
            <p>Santiago, Chile</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
