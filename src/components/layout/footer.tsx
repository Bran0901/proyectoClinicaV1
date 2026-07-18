import Image from 'next/image';
import Reveal from '@/components/ui/reveal';
import { WHATSAPP_NUMBER } from '@/lib/contact';

export default function Footer() {
  const socialLinks = [
    { name: 'Facebook', url: 'https://es-la.facebook.com/', icon: '/icons/facebook.svg' },
    { name: 'Instagram', url: 'https://www.instagram.com/', icon: '/icons/instagram.svg' },
  ];

  const whatsappMessage = encodeURIComponent("Hola, me gustaría agendar una cita médica. ¡Quedo atento a su respuesta!");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <section className="bg-teal-950 w-full border-t border-teal-900 pt-16 pb-8">
      <footer className="max-w-xl mx-auto px-6 flex flex-col items-center gap-12 text-center">
        
        {/* Llamado a la acción */}
        <Reveal from="up" className="space-y-6">
          <h3 className="text-white text-2xl font-bold">¿Necesitas agendar una consulta?</h3>
          <p className="text-teal-100/80 text-sm text-center">
            Estamos para atender tu salud con cercanía y profesionalismo. ¡Escríbenos y con gusto te ayudamos!
          </p>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-teal-950 font-semibold rounded-full hover:bg-teal-50 active:bg-teal-50 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10"
          >
            Contactar por WhatsApp
          </a>
        </Reveal>

        {/* Redes Sociales */}
        <Reveal from="up" delay={150} className="flex gap-6">
          {socialLinks.map((social) => (
            <a 
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white active:bg-white transition-all duration-300 group hover:-translate-y-1 active:-translate-y-1"
            >
              <Image 
                src={social.icon} 
                alt={social.name} 
                width={22} 
                height={22} 
                className="invert opacity-80 group-hover:invert-0 group-active:invert-0 transition-all"
              />
            </a>
          ))}
        </Reveal>

        {/* Copyright */}
        <div className="text-teal-200/50 text-xs">
          <p>© 2026 Dr. Juan Pérez. Cirugía General.</p>
        </div>
      </footer>
    </section>
  );
}
