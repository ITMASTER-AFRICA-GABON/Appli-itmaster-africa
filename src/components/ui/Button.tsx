import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Loader } from 'lucide-react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  className?: string;
  href?: string;
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  disabled,
  href,
  ...props
}: ButtonProps) => {
  // Couleurs de marque en hex explicite (cyan #0891b2 / vert #16a34a),
  // pour ne plus dépendre d'une échelle "primary-500" / "accent-500" qui
  // n'existe pas dans la config Tailwind actuelle.
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0';

  const variants = {
    primary:
      'bg-[#0891b2] text-white hover:bg-[#0e7490] hover:shadow-lg hover:shadow-[#0891b2]/30 dark:bg-[#0e7490] dark:hover:bg-[#0891b2]',
    secondary:
      'bg-[#0e7490] text-white hover:bg-[#155e75] hover:shadow-lg hover:shadow-[#0e7490]/30 dark:bg-[#155e75] dark:hover:bg-[#0e7490]',
    accent:
      'bg-[#16a34a] text-white hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/30 dark:bg-[#15803d] dark:hover:bg-[#16a34a]',
    outline:
      'border-2 border-[#0891b2] text-[#0891b2] hover:bg-[#ecfeff] dark:border-[#67e8f9] dark:text-[#67e8f9] dark:hover:bg-white/10',
    ghost:
      'text-[#0891b2] hover:bg-[#ecfeff] dark:text-[#67e8f9] dark:hover:bg-white/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classNameString = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classNameString}>
        {loading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </Link>
    );
  }

  return (
    <button className={classNameString} disabled={disabled || loading} {...props}>
      {loading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
};