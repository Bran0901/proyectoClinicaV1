"use client";
import { useState } from 'react';
import Image from 'next/image';
import Reveal from '@/components/ui/reveal';
import BookingModal from '@/components/sections/booking-modal';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="inicio" className="scroll-mt-30 pt-10 min-h-[80vh] flex items-center justify-center px-6 py-16 sm:py-20 bg-emerald-50">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* Columna Izquierda: Texto */}
        <Reveal from="left" className="space-y-6 text-center md:text-left">
          <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest text-teal-700 uppercase border border-teal-200 rounded-full transition-all hover:border-teal-500 hover:bg-teal-50 active:border-teal-500 active:bg-teal-50 cursor-default animate-float">
            Clinica
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900">
            Tu salud <br />
            <span className="text-teal-600">en las mejores manos.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-justify">
            Dedicado a la excelencia quirúrgica. Combinando experiencia clínica con tecnología médica de punta, brindo soluciones efectivas para recuperar tu calidad de vida. Un trato honesto y profesional que pone tu salud en el centro de cada decisión.
          </p>
          <div className="flex gap-4 pt-4 justify-center md:justify-start">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="relative px-8 py-3 bg-teal-600 text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:bg-teal-700 hover:scale-105 active:scale-95 group"
              >
                {/* Barrido de brillo (shimmer) al pasar el mouse o al tocar */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full group-active:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent"></span>
                <span className="relative z-10 uppercase tracking-widest text-sm">Agendar Cita</span>
              </button>
          </div>
        </Reveal>

        {/* Columna Derecha: Imagen */}
        <Reveal from="right" delay={150} className="relative h-[280px] sm:h-[340px] md:h-[400px] w-full rounded-3xl overflow-hidden border border-slate-200 group">
          {/* Fondo de desenfoque detrás de la imagen (efecto glow) */}
          <div className="absolute inset-0 bg-teal-300/30 blur-[100px] group-hover:bg-teal-300/50 group-active:bg-teal-300/50 transition-all"></div>
          
          <Image 
            src="/images/clinica2.jpg"
            alt="Dr. Juan Pérez, cirujano"
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-105 group-active:scale-110 group-active:brightness-105"
          />
        </Reveal>

      </div>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
