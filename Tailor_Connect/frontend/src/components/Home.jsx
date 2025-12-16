import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import { ShoppingCart, Heart } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Tailor Connect</h1>
          <p className="text-lg md:text-xl mb-8 md:mb-12 max-w-2xl mx-auto text-gray-300 leading-relaxed">
            Where craftsmanship meets technology. Connect with master tailors, discover unique designs, and experience fashion reimagined.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate('/products')}
              className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 text-base md:text-lg w-full sm:w-auto"
            >
              Shop Collection
            </button>
            <button
              onClick={() => navigate('/tailors')}
              className="border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 text-base md:text-lg w-full sm:w-auto"
            >
              Find Tailors
            </button>
          </div>
        </div>
      </div>

      {/* Featured Products Preview */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured This Month</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Handpicked pieces from our most talented artisans
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                  alt="Premium Suit"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  New
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  Premium Cotton
                </h3>
                <p className="text-gray-600 mb-3">
                  Soft and breathable cotton fabric perfect for shirts and dresses.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl md:text-3xl font-bold text-black">
                    $45/yard
                  </span>
                  <button
                    onClick={() => addToCart({
                      id: 1,
                      name: 'Premium Cotton',
                      price: 45,
                      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      description: 'Soft and breathable cotton fabric perfect for shirts and dresses.'
                    })}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 flex items-center font-semibold"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1582582494368-986c84ab2033?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                  alt="Silk Blend"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  New
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  Silk Blend
                </h3>
                <p className="text-gray-600 mb-3">
                  Luxurious silk blend for elegant garments.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl md:text-3xl font-bold text-black">
                    $75/yard
                  </span>
                  <button
                    onClick={() => addToCart({
                      id: 2,
                      name: 'Silk Blend',
                      price: 75,
                      image: 'https://images.unsplash.com/photo-1582582494368-986c84ab2033?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      description: 'Luxurious silk blend for elegant garments.'
                    })}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 flex items-center font-semibold"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                  alt="Wool Suiting"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  New
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  Wool Suiting
                </h3>
                <p className="text-gray-600 mb-3">
                  High-quality wool for professional suits and jackets.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl md:text-3xl font-bold text-black">
                    $95/yard
                  </span>
                  <button
                    onClick={() => addToCart({
                      id: 3,
                      name: 'Wool Suiting',
                      price: 95,
                      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      description: 'High-quality wool for professional suits and jackets.'
                    })}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 flex items-center font-semibold"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => navigate('/products')}
              className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 text-lg"
            >
              View All Products
            </button>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Tailor Connect?</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of traditional craftsmanship and modern convenience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <span className="text-white text-lg md:text-2xl">✂️</span>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Expert Artisans</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Connect with verified master tailors who bring decades of experience and passion to every stitch.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <span className="text-white text-lg md:text-2xl">💬</span>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Direct Communication</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Chat directly with your tailor, share your vision, and collaborate on custom designs that are uniquely yours.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <span className="text-white text-lg md:text-2xl">🚚</span>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Quality Guarantee</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Every piece undergoes rigorous quality checks. We're committed to perfection in every detail.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join thousands of fashion enthusiasts who have discovered their perfect style through Tailor Connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/signup')}
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 text-lg"
            >
              Create Account
            </button>
            <button
              onClick={() => navigate('/products')}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 text-lg"
            >
              Browse Collection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
