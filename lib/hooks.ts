import { useCallback, useEffect, useRef } from 'react';
import { useActiveSectionContext } from '@/context/active-section-context';
import { links } from '@/lib/data';
import type { SectionName } from '@/lib/types';

const ACTIVATION_LINE = 0.4;
const SCROLL_IDLE_MS = 150;

function getCurrentSection(): SectionName {
    const sections = links.flatMap(({ name, hash }) => {
        const element = document.getElementById(hash.slice(1));
        return element ? [{ name, element }] : [];
    });
    const { scrollHeight } = document.documentElement;
    const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
    if (atBottom && sections.length > 0) {
        return sections[sections.length - 1].name;
    }

    const line = window.innerHeight * ACTIVATION_LINE;
    let current: SectionName = links[0].name;
    for (const { name, element } of sections) {
        if (element.getBoundingClientRect().top <= line) {
            current = name;
        }
    }
    return current;
}

export function useScrollSpy() {
    const { activeSection, setActiveSection } = useActiveSectionContext();
    const isLocked = useRef(false);
    const idleTimer = useRef<ReturnType<typeof setTimeout>>();

    const unlock = useCallback(() => {
        clearTimeout(idleTimer.current);
        isLocked.current = false;
    }, []);
    const unlockWhenIdle = useCallback(() => {
        clearTimeout(idleTimer.current);
        idleTimer.current = setTimeout(unlock, SCROLL_IDLE_MS);
    }, [unlock]);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            if (!isLocked.current) {
                setActiveSection(getCurrentSection());
            }
        };
        const requestUpdate = () => {
            if (!frame) {
                frame = requestAnimationFrame(update);
            }
        };
        const handleScroll = () => {
            if (isLocked.current) {
                unlockWhenIdle();
            }
            requestUpdate();
        };

        requestUpdate();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', requestUpdate);
        window.addEventListener('wheel', unlock, { passive: true });
        window.addEventListener('touchmove', unlock, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(idleTimer.current);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', requestUpdate);
            window.removeEventListener('wheel', unlock);
            window.removeEventListener('touchmove', unlock);
        };
    }, [setActiveSection, unlock, unlockWhenIdle]);

    const selectSection = useCallback((name: SectionName) => {
        isLocked.current = true;
        setActiveSection(name);
        unlockWhenIdle();
    }, [setActiveSection, unlockWhenIdle]);

    return { activeSection, selectSection };
}
