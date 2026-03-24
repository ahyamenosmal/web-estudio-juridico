import {
  UserCheck,
  MessageSquareHeart,
  Scale,
  ShieldCheck,
} from "lucide-react";

const commitments = [
  {
    title: "Atención personalizada",
    text: "Cada caso es tratado con dedicación real, entendiendo su impacto personal y profesional.",
    icon: UserCheck,
  },
  {
    title: "Comunicación clara",
    text: "Información permanente y transparente en cada etapa del proceso jurídico.",
    icon: MessageSquareHeart,
  },
  {
    title: "Estrategia jurídica",
    text: "Análisis profundo y planificación para proteger tus derechos y lograr soluciones efectivas.",
    icon: Scale,
  },
  {
    title: "Confianza y resguardo",
    text: "Compromiso ético y profesional para acompañarte con seguridad y respaldo legal.",
    icon: ShieldCheck,
  },
];

export default function CommitmentSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      {/* blobs institucionales */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[-6%] top-[15%] h-[240px] w-[240px] rounded-full bg-[#538DBA]/8 blur-3xl" />
        <div className="absolute right-[-8%] bottom-[10%] h-[260px] w-[260px] rounded-full bg-[#005D7F]/8 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#485761]">
            Nuestro compromiso
          </span>

          <h2 className="mt-4 text-[2.3rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[#2A2A2A] sm:text-[2.8rem]">
            Una forma distinta de ejercer el derecho
          </h2>

          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-[#485761] sm:text-[17px]">
            Trabajamos con cercanía, claridad y enfoque estratégico para brindar
            soluciones jurídicas efectivas, acompañando a cada cliente durante
            todo su proceso legal.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-[22px] bg-[#fafafa] shadow-[0_10px_24px_rgba(42,42,42,0.07)] ring-1 ring-black/[0.02] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_16px_34px_rgba(42,42,42,0.1)]"
              >
                {/* franja */}
                <div className="h-[45px] w-full bg-gradient-to-r from-[#005D7F] to-[#1F6B85]" />

                {/* icono flotante */}
                <div className="absolute left-6 top-[25px] flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F3F4F5] bg-[#DCE4E8] text-[#1F6B85] shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Icon size={20} />
                </div>

                {/* contenido */}
                <div className="px-6 pb-6 pt-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F6B85]">
                    Compromiso
                  </p>

                  <h3 className="mt-3 text-[20px] font-semibold leading-snug text-[#2A2A2A]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-7 text-[#5A6A73]">
                    {item.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
