import { MENTIONS_LEGALES, POLITIQUE_CONFIDENTIALITE, POLITIQUE_COOKIES } from '../data';

// Page dédiée (URL /mentions-legales) : auparavant les mentions n'existaient
// que dans une fenêtre modale, sans adresse propre.
export default function PageMentionsLegales() {
  const sections = [
    { title: 'Éditeur du site', content: MENTIONS_LEGALES },
    { title: 'Données personnelles', content: POLITIQUE_CONFIDENTIALITE },
    { title: 'Cookies', content: POLITIQUE_COOKIES },
  ];

  return (
    <div className="w-full bg-[#fcfbfa] text-[#1a1c1c]">
      <section className="bg-[#051a0f] text-white py-16 md:py-24 relative">
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10 space-y-4">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#C5A059] block font-semibold">
            Informations légales
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-normal">Mentions légales</h1>
          <div className="w-16 h-0.5 bg-[#C5A059] mx-auto my-4"></div>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-6 md:px-12 space-y-12 text-left">
        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#051a0f] tracking-wide">{section.title}</h2>
            <div className="w-12 h-0.5 bg-[#C5A059]"></div>
            <p className="text-gray-700 font-sans text-sm md:text-base leading-relaxed whitespace-pre-line font-light">
              {section.content}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
