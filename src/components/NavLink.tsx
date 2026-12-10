import { AnchorHTMLAttributes, MouseEvent } from 'react';
import { Page } from '../types';
import { pagePath } from '../seo';

interface NavLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  page: Page;
  navigate: (page: Page) => void;
}

/**
 * Vrai lien <a href> (lisible par Google) qui navigue sans recharger la page.
 * Ctrl/Cmd-clic et clic du milieu gardent le comportement normal du navigateur
 * (ouverture dans un nouvel onglet).
 */
export default function NavLink({ page, navigate, onClick, children, ...rest }: NavLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onClick?.(e);
    navigate(page);
  };
  return (
    <a href={pagePath(page)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
