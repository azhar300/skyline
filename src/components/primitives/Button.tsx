import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'on-dark' | 'ghost';
export type ButtonSize = 'default' | 'hero' | 'compact';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Trailing arrow that slides on hover - reserve for primary CTAs only, per DESIGN.md §7. */
  withArrow?: boolean;
  icon?: ReactNode;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeClasses: Record<ButtonSize, string> = {
  default: 'h-12 px-6 text-button', // 48px
  hero: 'h-14 px-8 text-button', // 56px
  compact: 'h-10 px-6 text-button', // 40px
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-cyan text-white hover:bg-cyan-hover hover:shadow-md disabled:bg-border disabled:text-text-muted disabled:hover:bg-border disabled:hover:shadow-none',
  secondary:
    'bg-transparent text-primary-navy border-[1.5px] border-primary-navy hover:bg-primary-navy/8 disabled:border-border disabled:text-text-muted disabled:hover:bg-transparent',
  'on-dark':
    'bg-transparent text-white border-[1.5px] border-white/40 hover:bg-white/10 disabled:border-white/20 disabled:text-white/40 disabled:hover:bg-transparent',
  ghost: 'bg-transparent text-blue hover:text-cyan hover:underline underline-offset-4 disabled:text-text-muted disabled:hover:no-underline',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold whitespace-nowrap transition-all duration-150 ease-in-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:shadow-focus';

function ButtonContent({
  loading,
  icon,
  withArrow,
  children,
}: {
  loading?: boolean;
  icon?: ReactNode;
  withArrow?: boolean;
  children: ReactNode;
}) {
  if (loading) {
    return (
      <>
        <Loader2 className="size-[18px] animate-spin" aria-hidden="true" />
        <span>{children}</span>
      </>
    );
  }
  return (
    <>
      {icon}
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="size-[18px] transition-transform duration-150 ease-in-out group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );
}

/**
 * Button primitive. Renders a react-router <Link> when `href` starts with
 * "/", a plain <a> for external hrefs, otherwise a <button>.
 * §7: never render more than one `primary` Button visible per viewport
 * section - that's a content-authoring rule, not enforced by this component.
 */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = 'primary', size = 'default', withArrow, icon, loading, className, children, href, ...rest }, ref) => {
    const isGhost = variant === 'ghost';
    const classes = cn(
      baseClasses,
      !isGhost && sizeClasses[size],
      isGhost && 'h-auto p-0',
      variantClasses[variant],
      'group',
      className,
    );

    if (href) {
      const isInternal = href.startsWith('/');
      if (isInternal) {
        return (
          <Link
            ref={ref as React.Ref<HTMLAnchorElement>}
            to={href}
            className={classes}
            {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            <ButtonContent loading={loading} icon={icon} withArrow={withArrow}>
              {children}
            </ButtonContent>
          </Link>
        );
      }
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          <ButtonContent loading={loading} icon={icon} withArrow={withArrow}>
            {children}
          </ButtonContent>
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={loading || (rest as ButtonHTMLAttributes<HTMLButtonElement>).disabled}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        <ButtonContent loading={loading} icon={icon} withArrow={withArrow}>
          {children}
        </ButtonContent>
      </button>
    );
  },
);
Button.displayName = 'Button';
