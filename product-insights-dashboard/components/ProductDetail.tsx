import { Product } from '@/types/product';

interface ProductDetailProps {
  product: Product | null;
  onClearSelection: () => void;
}

export default function ProductDetail({ product, onClearSelection }: ProductDetailProps) {
  if (!product) {
    return (
      <div className="bg-white shadow-sm rounded-lg border p-6 text-center">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Product Selected
        </h3>
        <p className="text-gray-500">
          Click on a product from the list to view details
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm rounded-lg border sticky top-8">
      <div className="px-6 py-4 border-b flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Product Details</h2>
        <button
          onClick={onClearSelection}
          className="text-gray-400 hover:text-gray-500 transition-colors"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Product Image */}
        <div>
          <img
            className="w-full h-64 object-cover rounded-lg"
            src={product.thumbnail}
            alt={product.title}
          />
        </div>

        {/* Product Info */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
          <p className="text-gray-600 mb-4">{product.description}</p>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-500">Brand:</span>
              <span className="ml-2 text-gray-900">{product.brand}</span>
            </div>
            <div>
              <span className="font-medium text-gray-500">Category:</span>
              <span className="ml-2 text-gray-900 capitalize">{product.category}</span>
            </div>
            <div>
              <span className="font-medium text-gray-500">Price:</span>
              <span className="ml-2 text-gray-900 font-semibold">${product.price}</span>
            </div>
            <div>
              <span className="font-medium text-gray-500">Discount:</span>
              <span className="ml-2 text-green-600 font-semibold">
                {product.discountPercentage}%
              </span>
            </div>
          </div>
        </div>

        {/* Rating and Stock */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium text-gray-700">Rating</span>
            <div className="flex items-center">
              <span className="text-lg font-semibold text-gray-900 mr-2">
                {product.rating}
              </span>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`h-5 w-5 ${
                      star <= Math.floor(product.rating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-700">Stock Level</span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                product.stock > 20
                  ? 'bg-green-100 text-green-800'
                  : product.stock > 10
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {product.stock} units
            </span>
          </div>
        </div>

        {/* Additional Images */}
        {product.images && product.images.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Additional Images</h4>
            <div className="grid grid-cols-3 gap-2">
              {product.images.slice(0, 3).map((image, index) => (
                <img
                  key={index}
                  className="h-20 w-full object-cover rounded-md"
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}