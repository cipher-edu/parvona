import { useRef, useEffect } from 'react';

// Telegram Login Widget — bot nomi .env VITE_TELEGRAM_BOT_NAME dan olinadi
export function TelegramLoginWidget({
  onAuth,
  disabled,
}: {
  onAuth: (data: Record<string, string | number>) => void;
  disabled?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const botName = (import.meta.env.VITE_TELEGRAM_BOT_NAME as string) || '';

  useEffect(() => {
    if (!botName || !containerRef.current) return;
    const container = containerRef.current;

    (window as Record<string, unknown>)['onTelegramAuth'] = (
      user: Record<string, string | number>,
    ) => { onAuth(user); };

    const script = document.createElement('script');
    script.async = true;
    script.src   = 'https://telegram.org/js/telegram-widget.js?22';
    script.setAttribute('data-telegram-login',  botName);
    script.setAttribute('data-size',            'large');
    script.setAttribute('data-onauth',          'onTelegramAuth(user)');
    script.setAttribute('data-request-access',  'write');
    container.appendChild(script);

    return () => {
      delete (window as Record<string, unknown>)['onTelegramAuth'];
      if (script.parentNode === container) container.removeChild(script);
    };
  }, [botName, onAuth]);

  if (!botName) return null;

  return (
    <div
      ref={containerRef}
      className={`flex justify-center ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
    />
  );
}
