import type { Product } from "../../types/product";

interface ProductCardProps {
    item: Product;
}

const ProductCard = function ({ item }: ProductCardProps) {
    return (
        <div className="w-full bg-white rounded-lg overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-full h-64 bg-slate-100">
                <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-4">
                <h3 className="font-semibold text-slate-900 line-clamp-2 mb-2">{item.name}</h3>
                <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-purple-900">${item.price}</p>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm text-slate-600">{item.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductCard