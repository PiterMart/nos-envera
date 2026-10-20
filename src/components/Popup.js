'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import styles from '../styles/Popup.module.css';
import { TransitionLink } from './TransitionLink';

export default function Popup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Present on all pages except /sala
    if (pathname && pathname !== '/sala' && !pathname.startsWith('/sala/')) {
      // Small delay on mount
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setIsOpen(false);
    }
  }, [pathname]);

  const handleClose = (e) => {
    // Prevent the click from triggering the parent link if clicked on the close button
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
  };

  // Avoid SSR hydration issues or rendering on /sala
  if (!mounted || !isOpen || !pathname || pathname === '/sala' || pathname.startsWith('/sala/')) return null;

  return (
    <div className={styles.popupContainer}>
      <button 
        className={styles.closeButton} 
        onClick={handleClose}
        aria-label="Cerrar anuncio"
        type="button"
      >
        &times;
      </button>
      <TransitionLink 
        href="/sala" 
        className={styles.imageWrapper}
        onClick={() => setIsOpen(false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="/espacio/SalaAlquilerBoton.PNG" 
          alt="Alquiler Sala" 
          className={styles.popupImage}
        />
      </TransitionLink>
    </div>
  );
}
