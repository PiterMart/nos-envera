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
  const [phase, setPhase] = useState('idle'); // 'center' | 'fade-out-center' | 'corner'

  useEffect(() => {
    setMounted(true);

    // Present on all pages except the target convocatoria page
    const isTargetPage =
      pathname === TARGET_PATH || pathname?.startsWith(`${TARGET_PATH}/`);

    if (pathname && !isTargetPage) {
      const isHome = pathname === '/';

      if (isHome) {
        // Step 1: Open centered in the middle
        const openTimer = setTimeout(() => {
          setPhase('center');
          setIsOpen(true);
        }, 800);

        // Step 2: After 3 seconds visible in the middle, smoothly fade out from center
        const fadeOutTimer = setTimeout(() => {
          setPhase('fade-out-center');
        }, 3800);

        // Step 3: Once faded out from middle (750ms fade + brief pause), smoothly fade in at the corner
        const cornerTimer = setTimeout(() => {
          setPhase('corner');
        }, 4650);

        return () => {
          clearTimeout(openTimer);
          clearTimeout(fadeOutTimer);
          clearTimeout(cornerTimer);
        };
      } else {
        // On other pages, open directly in the corner position
        const openTimer = setTimeout(() => {
          setPhase('corner');
          setIsOpen(true);
        }, 800);

        return () => clearTimeout(openTimer);
      }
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

  const phaseClass =
    phase === 'center' ? styles.centered :
    phase === 'fade-out-center' ? styles.centerFadeOut :
    styles.corner;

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

