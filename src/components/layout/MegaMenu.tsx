import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const categories = [
  { name: "Speciality Adhesive Tapes", href: "/products" },
  { name: "Clean Room Applications", href: "/products" },
  { name: "Autoclave Applications", href: "/products" },
  { name: "Hand Tools & Power Tools", href: "/products" },
  { name: "Diamond Coated Cutters", href: "/products" },
  { name: "Other Specialties", href: "/products" },
];

interface MegaMenuProps {
  onNavigate?: () => void;
}

export default function MegaMenu({ onNavigate }: MegaMenuProps) {
  return (
    <div className="grid gap-8 md:grid-cols-[1.2fr_2fr]">
      <div className="rounded-sm bg-cream p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
          Product catalogue
        </p>

        <h3 className="mt-4 font-heading text-2xl font-bold">
          Industrial sourcing solutions.
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          Explore our range of industrial products and sourcing solutions.
        </p>

        <Link
          to="/products"
          onClick={onNavigate}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
        >
          Explore all products <ChevronRight size={16} />
        </Link>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.href}
            onClick={onNavigate}
            className="flex items-center justify-between border-b border-gray-100 px-3 py-4 text-sm font-medium transition-colors hover:text-brand"
          >
            {category.name}
            <ChevronRight size={16} className="text-gold" />
          </Link>
        ))}
      </div>
    </div>
  );
}
