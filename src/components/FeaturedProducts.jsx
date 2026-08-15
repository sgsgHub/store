import ProductsGrid from './ProductsGrid';
import SectionTitle from './SectionTitle';

const FeaturedProducts = () => {
   return (
      <div className="pt-24">
         <div>
            <SectionTitle text="featured products" />
            <ProductsGrid />
         </div>
      </div>
   );
};

export default FeaturedProducts;
