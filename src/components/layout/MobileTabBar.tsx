import React, { useCallback, useId, useLayoutEffect, useRef } from 'react';

export interface MobileTabItem {
  id: string;
  label: string;
  color: string;
  icon: React.ReactNode;
  badge?: number;
  onSelect: () => void;
}

interface MobileTabBarProps {
  items: MobileTabItem[];
  activeId: string;
  ariaLabel?: string;
}

/**
 * Mobil rejim uchun egri chiziqli (notch) animatsion pastki navigatsiya paneli.
 */
export function MobileTabBar({ items, activeId, ariaLabel = 'Mobil navigatsiya' }: MobileTabBarProps) {
  const clipId = useId().replace(/:/g, '');
  const menuRef = useRef<HTMLElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(0, items.findIndex(i => i.id === activeId));

  const syncBorder = useCallback(() => {
    const menu = menuRef.current;
    const border = borderRef.current;
    const activeEl = itemRefs.current[activeIndex];
    if (!menu || !border || !activeEl) return;

    const slotEl = activeEl.parentElement;
    if (!slotEl) return;

    const menuRect = menu.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();
    const offset =
      slotRect.left - menuRect.left - (border.offsetWidth - slotRect.width) / 2;
    border.style.transform = `translate3d(${offset}px, 0, 0)`;
  }, [activeIndex]);

  useLayoutEffect(() => {
    syncBorder();
    const menu = menuRef.current;
    if (!menu || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncBorder);
    ro.observe(menu);
    return () => ro.disconnect();
  }, [syncBorder, items.length]);

  return (
    <div className="lg:hidden fixed bottom-3 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
      <div className="w-full max-w-[23rem] sm:max-w-[26rem] pointer-events-auto">
        <div className="anim-tab-wrap">
          <nav ref={menuRef} className="anim-tab-menu" aria-label={ariaLabel}>
            {items.map((item, i) => {
              const isActive = item.id === activeId;
              return (
                <div key={item.id} className="anim-tab-slot">
                  <button
                    ref={el => { itemRefs.current[i] = el; }}
                    type="button"
                    onClick={item.onSelect}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    title={item.label}
                    style={{ '--bgColorItem': item.color } as React.CSSProperties}
                    className={`anim-tab-item ${isActive ? 'is-active' : ''}`}
                  >
                    {item.icon}
                    {item.badge ? (
                      <span className="anim-tab-badge">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    ) : null}
                    <span className="sr-only">{item.label}</span>
                  </button>
                </div>
              );
            })}

            <div
              ref={borderRef}
              className="anim-tab-border"
              style={{ clipPath: `url(#anim-tab-clip-${clipId})` }}
              aria-hidden="true"
            />
          </nav>

          <svg className="anim-tab-svg" aria-hidden="true">
            <defs>
              <clipPath
                id={`anim-tab-clip-${clipId}`}
                clipPathUnits="objectBoundingBox"
                transform="scale(0.0049285362247413 0.021978021978022)"
              >
                <path d="M6.7,45.5c5.7,0.1,14.1-0.4,23.3-4c5.7-2.3,9.9-5,18.1-10.5c10.7-7.1,11.8-9.2,20.6-14.3c5-2.9,9.2-5.2,15.2-7c7.1-2.1,13.3-2.3,17.6-2.1c4.2-0.2,10.5,0.1,17.6,2.1c6.1,1.8,10.2,4.1,15.2,7c8.8,5,9.9,7.1,20.6,14.3c8.3,5.5,12.4,8.2,18.1,10.5c9.2,3.6,17.6,4.2,23.3,4H6.7z" />
              </clipPath>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
