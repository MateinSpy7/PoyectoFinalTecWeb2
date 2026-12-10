import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver al inicio de la página"
      title="Volver arriba"
      tabIndex={visible ? 0 : -1}
    >
      <Icon name="arrowUp" size={22} />
    </button>
  );
}
