import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-brand text-white hover:bg-brand-dark border border-brand",
    secondary:
      "bg-gold text-charcoal hover:bg-gold-light border border-gold",
    outline:
      "bg-transparent text-brand border border-brand hover:bg-brand hover:text-white",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
