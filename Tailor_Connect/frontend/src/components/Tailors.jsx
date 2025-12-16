import React, { useState } from 'react';
import { MessageCircle, Star, MapPin, Phone, Mail, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Tailors() {
  const navigate = useNavigate();
  const [tailors] = useState([
    {
      id: 1,
      name: 'Elite Tailors',
      specialty: 'Custom Suits & Formal Wear',
      location: 'Downtown',
      rating: 4.9,
      reviews: 127,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Specializing in bespoke suits and formal wear with over 20 years of experience.',
      phone: '+1 (555) 123-4567',
      email: 'info@elitetailors.com',
      products: ['Custom Suits', 'Shirts', 'Trousers']
    },
    {
      id: 2,
      name: 'Fashion Masters',
      specialty: 'Evening Wear & Dresses',
      location: 'Uptown',
      rating: 4.8,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Expert designers creating stunning evening wear and wedding dresses.',
      phone: '+1 (555) 234-5678',
      email: 'contact@fashionmasters.com',
      products: ['Evening Dresses', 'Wedding Gowns', 'Bridal Wear']
    },
    {
      id: 3,
      name: 'Urban Stitch',
      specialty: 'Casual & Contemporary',
      location: 'Midtown',
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Modern tailoring for casual wear and contemporary fashion.',
      phone: '+1 (555) 345-6789',
      email: 'hello@urbanstitch.com',
      products: ['Casual Shirts', 'Jackets', 'Pants']
    },
    {
      id: 4,
      name: 'Leather Crafts',
      specialty: 'Leather & Outerwear',
      location: 'Industrial District',
      rating: 4.6,
      reviews: 73,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Specialists in leather jackets, coats, and premium outerwear.',
      phone: '+1 (555) 456-7890',
      email: 'orders@leathercrafts.com',
      products: ['Leather Jackets', 'Coats', 'Accessories']
    },
    {
      id: 5,
      name: 'Bridal Dreams',
      specialty: 'Wedding & Bridal',
      location: 'Wedding District',
      rating: 5.0,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Creating dream weddings with custom bridal wear and accessories.',
      phone: '+1 (555) 567-8901',
      email: 'dreams@bridaldreams.com',
      products: ['Wedding Dresses', 'Bridal Accessories', 'Veils']
    },
    {
      id: 6,
      name: 'Corporate Tailors',
      specialty: 'Business & Professional',
      location: 'Business District',
      rating: 4.5,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Professional tailoring for corporate environments and business attire.',
      phone: '+1 (555) 678-9012',
      email: 'service@corporatetailors.com',
      products: ['Business Suits', 'Dress Shirts', 'Blazers']
    }
  ]);

  const handleContact = (tailor) => {
    navigate('/chat', { state: { seller: tailor.name } });
  };

  const handleViewProducts = (tailor) => {
    navigate('/products', { state: { filter: tailor.name } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Meet Our Expert Tailors
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with skilled artisans who bring your fashion visions to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tailors.map((tailor) => (
            <div key={tailor.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tailor.image}
                  alt={tailor.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Available
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{tailor.name}</h3>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{tailor.rating} ({tailor.reviews})</span>
                  </div>
                </div>
                <p className="text-black font-semibold mb-2">{tailor.specialty}</p>
                <p className="text-gray-600 mb-3">{tailor.description}</p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  {tailor.location}
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    {tailor.phone}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    {tailor.email}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {tailor.products.map((product, index) => (
                    <span key={index} className="bg-gray-100 text-black text-xs px-2 py-1 rounded-full">
                      {product}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleContact(tailor)}
                    className="flex-1 bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center font-semibold"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact
                  </button>
                  <button
                    onClick={() => handleViewProducts(tailor)}
                    className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center font-semibold"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    View Products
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
