import { useState, useContext } from 'react';
import { ShoppingCart, Heart, MessageCircle, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Products() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [favorites, setFavorites] = useState(new Set());
  const [products] = useState([
    {
      id: 1,
      name: 'Custom Suit',
      price: 299,
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Handcrafted wool suit, perfect for formal occasions.',
      seller: 'Elite Tailors',
      rating: 4.8,
      reviews: 24
    },
    {
      id: 2,
      name: 'Evening Dress',
      price: 189,
      image: 'https://images.unsplash.com/photo-1566479179815-4ae9440e0db8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Elegant silk evening dress with intricate embroidery.',
      seller: 'Fashion Masters',
      rating: 4.9,
      reviews: 18
    },
    {
      id: 3,
      name: 'Casual Shirt',
      price: 79,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Comfortable cotton shirt, ideal for everyday wear.',
      seller: 'Urban Stitch',
      rating: 4.6,
      reviews: 32
    },
    {
      id: 4,
      name: 'Designer Jacket',
      price: 249,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Stylish leather jacket with modern design elements.',
      seller: 'Leather Crafts',
      rating: 4.7,
      reviews: 15
    },
    {
      id: 5,
      name: 'Wedding Gown',
      price: 599,
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Beautiful wedding gown with lace details and train.',
      seller: 'Bridal Dreams',
      rating: 5.0,
      reviews: 8
    },
    {
      id: 6,
      name: 'Business Blazer',
      price: 159,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Professional blazer for corporate environments.',
      seller: 'Corporate Tailors',
      rating: 4.5,
      reviews: 27
    }
  ]);

  const handleContact = (seller) => {
    navigate('/chat', { state: { seller } });
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Ready-to-Wear Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover beautifully crafted clothing from skilled tailors in your area
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`p-2 bg-white/80 backdrop-blur-sm rounded-full transition-colors ${
                      favorites.has(product.id) ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.has(product.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  New
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{product.rating} ({product.reviews})</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-3">{product.description}</p>
                <p className="text-sm text-gray-500 mb-4">by <span className="font-semibold text-black">{product.seller}</span></p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-black">${product.price}</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleContact(product.seller)}
                      className="p-2 text-gray-600 hover:text-black transition-colors"
                      title="Contact Seller"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 flex items-center font-semibold"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
