import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

import { LEGACY_REDIRECTS } from '../data/seoMeta';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(raw: string): string {
  if (!raw || raw === '/') return '/';
  let cleaned = raw.trim().replace(/\/+$/, '').toLowerCase();
  if (cleaned === '') cleaned = '/';
  const redirected = LEGACY_REDIRECTS[cleaned];
  return redirected ?? cleaned;
}

function scrollToHashOrTop(hash: string, smooth: boolean) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = smooth && !prefersReduced ? 'smooth' : 'auto';

  if (hash) {
    const targetId = hash.replace(/^#/, '');
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior });
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    hash: window.location.hash,
  }));

  useEffect(() => {
    const canonical = normalizePath(window.location.pathname);
    if (window.location.pathname !== canonical) {
      window.history.replaceState(
        null,
        '',
        `${canonical}${window.location.search}${window.location.hash}`
      );
    }
  }, [locationState.pathname]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      const nextHash = window.location.hash;
      if (window.location.pathname !== nextPath) {
        window.history.replaceState(null, '', `${nextPath}${window.location.search}${nextHash}`);
      }
      setLocationState({ pathname: nextPath, hash: nextHash });
      window.requestAnimationFrame(() => {
        scrollToHashOrTop(nextHash, false);
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('#')) {
      const targetUrl = `${normalizePath(window.location.pathname)}${to}`;
      window.history.pushState(null, '', targetUrl);
      setLocationState((prev) => ({ ...prev, hash: to }));
      scrollToHashOrTop(to, true);
      return;
    }

    const parsed = new URL(to, window.location.origin);
    const nextPath = normalizePath(parsed.pathname);
    const nextHash = parsed.hash;
    const currentPath = normalizePath(window.location.pathname);
    const targetUrl = `${nextPath}${nextHash}`;

    if (nextPath !== currentPath || nextHash !== window.location.hash) {
      window.history.pushState(null, '', targetUrl);
    }

    setLocationState({ pathname: nextPath, hash: nextHash });

    if (nextPath !== currentPath) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          scrollToHashOrTop(nextHash, Boolean(nextHash));
        });
      });
    } else {
      scrollToHashOrTop(nextHash, true);
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: locationState.pathname, hash: locationState.hash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function AppLink({ to, onClick, target, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      (target && target !== '_self')
    ) {
      return;
    }

    if (to.startsWith('mailto:') || to.startsWith('tel:') || to.startsWith('http://') || to.startsWith('https://')) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
}
