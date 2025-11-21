import { SearchBar } from "./components/SearchBar";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Check } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="px-6 py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-gray-900">Groundbnb</div>
          
          <button className="px-6 py-2.5 text-gray-900 border border-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all">
            List Your Property
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="pt-20 pb-16 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full mb-8 text-sm text-gray-600">
            <Check className="w-4 h-4" />
            Zero hidden fees, verified hosts
          </div>

          <h1 className="text-gray-900 mb-6 leading-tight">
            Book Better, Travel Smarter
          </h1>
          
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Find verified stays with transparent pricing and trusted hosts. 
            Experience travel the way it should be.
          </p>

          {/* Search Bar */}
          <SearchBar />
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-3 gap-6 pb-20">
          <div className="md:col-span-2">
            <div className="relative rounded-[20px] overflow-hidden h-[500px] group">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
                alt="Modern home"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="relative rounded-[20px] overflow-hidden h-[242px] group">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80"
                alt="Interior space"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-[20px] overflow-hidden h-[242px] group">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
                alt="Living space"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-gray-100 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-gray-900 mb-2">10,000+</div>
              <p className="text-gray-600 text-sm">Verified Stays</p>
            </div>
            <div>
              <div className="text-gray-900 mb-2">50,000+</div>
              <p className="text-gray-600 text-sm">Happy Guests</p>
            </div>
            <div>
              <div className="text-gray-900 mb-2">4.9/5</div>
              <p className="text-gray-600 text-sm">Average Rating</p>
            </div>
            <div>
              <div className="text-gray-900 mb-2">100%</div>
              <p className="text-gray-600 text-sm">Verified Hosts</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="border-t border-gray-100 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 bg-gray-900 rounded-[20px] flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-gray-900 mb-3">Verified Hosts</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Every host is thoroughly vetted for your safety and peace of mind.
              </p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-gray-900 rounded-[20px] flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-gray-900 mb-3">Zero Hidden Fees</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Transparent pricing with no surprises. What you see is what you pay.
              </p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-gray-900 rounded-[20px] flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-gray-900 mb-3">Premium Quality</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Handpicked properties that meet our high standards for comfort.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
