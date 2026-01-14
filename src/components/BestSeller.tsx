import Container from "./layout/Container";
import ProductCard from "./products/ProductCard";
import { ProductData } from "../data/ProductData";
import type { Product } from "../types/product";

const BestSeller = () => {
    return (
        <Container>
            <div className="py-8 md:py-12">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 md:mb-8">Best Sellers</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {ProductData.map((item: Product) => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </Container>
    );
};

export default BestSeller;
