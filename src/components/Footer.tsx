import { Page } from '../types';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { CONTACT, POLITIQUE_CONFIDENTIALITE, POLITIQUE_COOKIES } from '../data';
import NavLink from './NavLink';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  openModal: (title: string, content: string) => void;
}

export default function Footer({ setCurrentPage, openModal }: FooterProps) {
  const links = [
    {
      label: 'Politique de Confidentialité',
      content: POLITIQUE_CONFIDENTIALITE
    },
    {
      label: 'Paramètres des Cookies',
      content: POLITIQUE_COOKIES
    },
    {
      label: 'Rapport de Durabilité',
      content: 'EXIGENCE ÉCOLOGIQUE & ENGAGEMENT LOCAL :\nMTC RUN CONSTRUCTION s\'engage au quotidien pour un habitat vertueux :\n- 100% de nos bois de structure proviennent de forêts gérées de manière éco-responsable (FSC / PEFC).\n- Recyclage systématique des résidus de bois en paillage local ou énergie bois.'
    }
  ];

  return (
    <footer className="bg-[#03100a] text-white py-16 px-6 md:px-12 border-t border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Left column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl tracking-wider font-bold text-white">MTC RUN</span>
            <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></span>
          </div>
          <p className="text-gray-400 text-xs md:text-sm font-sans tracking-wide max-w-sm">
            © 2026 MTC RUN. Maîtrise Artisanale &amp; Excellence Architecturale.
          </p>

          {/* Coordonnées (nom, adresse, téléphone) : identiques au Kbis et à la fiche Google */}
          <address className="not-italic text-gray-400 text-xs font-sans leading-relaxed max-w-sm">
            MTC RUN CONSTRUCTION — charpente et menuiserie bois
            <br />
            45 Allée des Basilics, Bois Rouge, 97460 Saint-Paul, La Réunion
            <br />
            <a href={CONTACT.phoneHref} className="hover:text-[#C5A059] transition-colors duration-300">
              {CONTACT.phoneDisplay}
            </a>
            {' · '}
            <a href={`mailto:${CONTACT.email}`} className="hover:text-[#C5A059] transition-colors duration-300">
              {CONTACT.email}
            </a>
          </address>

          {/* Plan du site en liens texte : aide Google à découvrir chaque page */}
          <nav aria-label="Plan du site" className="flex flex-wrap gap-x-5 gap-y-2">
            {([
              ['accueil', 'Accueil'],
              ['prestations', 'Prestations'],
              ['galerie', 'Réalisations'],
              ['contact', 'Devis et contact'],
            ] as const).map(([page, label]) => (
              <NavLink
                key={page}
                page={page}
                navigate={(p) => {
                  setCurrentPage(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-gray-300 hover:text-[#C5A059] text-xs font-sans tracking-wider transition-colors duration-300"
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* QR vers la fiche Google : utile surtout pour passer de l'ordinateur au téléphone */}
          <div className="flex items-center gap-3 pt-2">
            <img
              src="/qr-avis-google.png"
              alt="QR code vers les avis Google de MTC RUN CONSTRUCTION"
              width={72}
              height={72}
              className="w-[72px] h-[72px] bg-white p-1 rounded-sm"
            />
            <span className="text-gray-500 text-[10px] font-sans uppercase tracking-widest leading-relaxed">
              Nos avis
              <br />
              Google
            </span>
          </div>

          {/* Réseaux sociaux : liens sortants réels, utiles aux visiteurs et au référencement */}
          <div className="flex items-center gap-4 pt-1">
            <a
              href="https://www.facebook.com/mtcrun.construction"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MTC RUN CONSTRUCTION sur Facebook"
              className="text-gray-400 hover:text-[#C5A059] transition-colors duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/mtcrun.construction"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MTC RUN CONSTRUCTION sur Instagram"
              className="text-gray-400 hover:text-[#C5A059] transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sebastien-boistel-48135442b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sébastien Boistel sur LinkedIn"
              className="text-gray-400 hover:text-[#C5A059] transition-colors duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-wrap gap-x-6 gap-y-3 justify-start md:justify-end max-w-xl">
          <a
            href={CONTACT.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C5A059] hover:text-white text-xs font-sans tracking-wider transition-colors duration-300"
          >
            ★ Consultez nos avis Google
          </a>
          <a
            href={`${CONTACT.googleBusinessUrl}/review`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C5A059] hover:text-white text-xs font-sans tracking-wider transition-colors duration-300"
          >
            Laissez-nous un avis
          </a>
          <NavLink
            page="mentions-legales"
            navigate={(p) => {
              setCurrentPage(p);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-gray-400 hover:text-[#C5A059] text-xs font-sans tracking-wider transition-colors duration-300"
          >
            Mentions Légales
          </NavLink>
          {links.map((link, idx) => (
            <button
              key={idx}
              onClick={() => openModal(link.label, link.content)}
              className="text-gray-400 hover:text-[#C5A059] text-xs font-sans tracking-wider transition-colors duration-300 focus:outline-none"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
