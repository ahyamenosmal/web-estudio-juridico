"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 border-b border-[#A6A6A5]/20 bg-[#FAFAFA]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 transition-transform duration-300 hover:-translate-y-[1px]"
        >
          <Image
            src="/LOGO.svg"
            alt="Logo Pérez-Larraín Abogados"
            width={210}
            height={54}
            priority
            className="h-auto w-[155px] sm:w-[180px] lg:w-[200px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "group relative px-3 py-2 text-[13px] uppercase tracking-[0.16em] transition-all duration-300",
                  "hover:-translate-y-[1px]",
                  active
                    ? "font-semibold text-[#2A2A2A]"
                    : "font-medium text-[#2A2A2A] hover:font-semibold hover:text-[#005D7F]",
                ].join(" ")}
              >
                {link.label}
                <span
                  className={[
                    "absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-[#005D7F] transition-all duration-300",
                    active ? "w-[70%]" : "w-0 group-hover:w-[70%]",
                  ].join(" ")}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="https://www.instagram.com/tuabogadacari/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[2px] hover:scale-105 hover:bg-[#538DBA] hover:shadow-sm"
          >
            <Instagram size={15} />
          </a>

          <a
            href="mailto:contacto@lpabogados.com"
            aria-label="Correo electrónico"
            title="contacto@lpabogados.com"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[2px] hover:scale-105 hover:bg-[#538DBA] hover:shadow-sm"
          >
            <Mail size={15} />
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=José+Manuel+Irarrázaval+0180+oficina+207+Puente+Alto+Santiago+Región+Metropolitana"
            target="_blank"
            rel="noreferrer"
            aria-label="Dirección"
            title="José Manuel Irarrázaval N° 0180, oficina 207, Puente Alto, Santiago"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[2px] hover:scale-105 hover:bg-[#538DBA] hover:shadow-sm"
          >
            <MapPin size={15} />
          </a>

          <a
            href="tel:+56953534927"
            aria-label="Llamar"
            title="+56 9 5353 4927"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA] transition-all duration-300 hover:-translate-y-[2px] hover:scale-105 hover:bg-[#538DBA] hover:shadow-sm"
          >
            <Phone size={15} />
          </a>

          <a
            href="https://wa.me/56953534927"
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex h-10 items-center gap-2 rounded-[20px] bg-[#1F9D55] px-4 text-[13px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-[2px] hover:scale-[1.02] hover:bg-[#18864A] hover:shadow-md"
          >
            <MessageCircle size={15} />
            +56 9 5353 4927
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A6A6A5]/30 bg-white text-[#2A2A2A] shadow-sm transition-all duration-300 hover:bg-[#005D7F] hover:text-[#FAFAFA] lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={[
          "overflow-hidden border-t border-[#A6A6A5]/20 bg-[#FAFAFA] transition-all duration-300 lg:hidden",
          open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={[
                  "rounded-xl px-4 py-3 text-sm uppercase tracking-[0.14em] transition-all duration-300",
                  "hover:-translate-y-[1px]",
                  isActive(link.href)
                    ? "font-semibold text-[#005D7F]"
                    : "font-medium text-[#2A2A2A] hover:font-semibold hover:text-[#005D7F]",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://www.instagram.com/tuabogadacari/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA]"
            >
              <Instagram size={16} />
            </a>

            <a
              href="mailto:contacto@lpabogados.com"
              aria-label="Correo electrónico"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA]"
            >
              <Mail size={16} />
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=José+Manuel+Irarrázaval+0180+oficina+207+Puente+Alto+Santiago+Región+Metropolitana"
              target="_blank"
              rel="noreferrer"
              aria-label="Dirección"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA]"
            >
              <MapPin size={16} />
            </a>

            <a
              href="tel:+56953534927"
              aria-label="Llamar"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#005D7F] text-[#FAFAFA]"
            >
              <Phone size={16} />
            </a>
          </div>

          <a
            href="https://wa.me/56953534927"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#18864A]"
          >
            <MessageCircle size={16} />
            +56 9 5353 4927
          </a>
        </div>
      </div>
    </header>
  );
}
