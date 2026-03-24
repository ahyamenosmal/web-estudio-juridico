import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/56953534927"
      target="_blank"
      rel="noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        items-center
        justify-center
        w-14
        h-14
        rounded-full
        bg-[#1F9D55]
        text-white
        shadow-[0_10px_25px_rgba(0,0,0,0.25)]
        transition-all
        duration-300
        hover:scale-110
        hover:bg-[#18864A]
      "
      aria-label="WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}