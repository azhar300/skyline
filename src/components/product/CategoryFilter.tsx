import { useNavigate } from 'react-router-dom';
import { Chip } from '@/components/primitives/Chip';
import { categoryMeta, type ProductCategory } from '@/data/products';

interface CategoryFilterProps {
  active?: ProductCategory;
}

/**
 * §5.3: filter state lives in the URL (route param), not component state -
 * makes filtered views shareable/bookmarkable. Navigating updates the route
 * rather than local state.
 */
export function CategoryFilter({ active }: CategoryFilterProps) {
  const navigate = useNavigate();

  return (
    <div className="sticky top-16 z-20 -mx-[clamp(1rem,4vw,2rem)] overflow-x-auto border-b border-border bg-white/95 px-[clamp(1rem,4vw,2rem)] py-4 backdrop-blur-md">
      <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
        <Chip active={!active} onClick={() => navigate('/products')}>
          All Products
        </Chip>
        {categoryMeta.map((c) => (
          <Chip key={c.category} active={active === c.category} onClick={() => navigate(`/products/${c.category}`)}>
            {c.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}
