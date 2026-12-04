interface BadgeProps {
  children: React.ReactNode;
  variant?: "brand" | "gold" | "neutral";
}

export default function Badge({
  children,
  variant = "brand",
}: BadgeProps) {
  const variants = {
    brand: "bg-brand/5 text-brand border-brand/10",
    gold: "bg-gold/15 text-charcoal border-gold/30",
    neutral: "bg-gray-100 text-gray-700 border-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
