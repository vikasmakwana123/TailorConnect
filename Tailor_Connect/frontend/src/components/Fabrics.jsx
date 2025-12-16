import { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';

export default function Fabrics() {
  const [fabrics] = useState([
    {
      id: 1,
      name: 'Premium Cotton',
      price: 25,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Soft and breathable cotton fabric perfect for shirts and dresses.'
    },
    {
      id: 2,
      name: 'Silk Blend',
      price: 45,
      image: 'https://images.unsplash.com/photo-1582582494368-986c84ab2033?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Luxurious silk blend for elegant garments.'
    },
    {
      id: 3,
      name: 'Wool Suiting',
      price: 60,
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'High-quality wool for professional suits and jackets.'
    },
    {
      id: 4,
      name: 'Linen Blend',
      price: 30,
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Light and airy linen blend ideal for summer wear.'
    }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Choose Your Fabric
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover premium fabrics for your custom tailoring needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {fabrics.map((fabric) => (
            <div key={fabric.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={fabric.image}
                  alt={fabric.name}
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
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {fabric.name}
                </h3>
                <p className="text-gray-600 mb-3">
                  {fabric.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-black">
                    ${fabric.price}/yard
                  </span>
                  <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 flex items-center font-semibold">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
