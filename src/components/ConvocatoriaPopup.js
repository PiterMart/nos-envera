'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import styles from '../styles/Popup.module.css';
import { TransitionLink } from './TransitionLink';

const TARGET_PATH = '/evento/convocatoria-abierta-2027';

export default function ConvocatoriaPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState('idle'); // 'center' | 'corner'

  useEffect(() => {
    setMounted(true);

    // Present on all pages except the target convocatoria page
    const isTargetPage =
      pathname === TARGET_PATH || pathname?.startsWith(`${TARGET_PATH}/`);

    if (pathname && !isTargetPage) {
      const isHome = pathname === '/';

      const openTimer = setTimeout(() => {
        setPhase(isHome ? 'center' : 'corner');
        setIsOpen(true);
      }, 3000);

      return () => clearTimeout(openTimer);
    } else {
      setIsOpen(false);
      setPhase('idle');
    }
  }, [pathname]);

  const handleClose = (e) => {
    // Prevent the click from triggering the parent link if clicked on the close button
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
  };

  // Avoid SSR hydration issues or rendering on the target convocatoria page
  const isTargetPage =
    pathname === TARGET_PATH || pathname?.startsWith(`${TARGET_PATH}/`);
  if (!mounted || !isOpen || !pathname || isTargetPage) return null;

  const phaseClass = phase === 'center' ? styles.centered : styles.corner;

  return (
    <div className={`${styles.popupContainer} ${phaseClass}`}>
      <button
        className={styles.closeButton}
        onClick={handleClose}
        aria-label="Cerrar anuncio"
        type="button"
      >
        &times;
      </button>
      <TransitionLink
        href={TARGET_PATH}
        className={styles.imageWrapper}
        onClick={() => setIsOpen(false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/popup/PopupConvo.PNG"
          alt="Convocatoria Abierta 2027"
          className={styles.popupImage}
        />
      </TransitionLink>
    </div>
  );
}

