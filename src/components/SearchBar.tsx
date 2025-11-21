import { MapPin, Calendar, Users, Search } from "lucide-react";

export function SearchBar() {
  return (
    <div className="bg-white border border-gray-200 rounded-[20px] p-2 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex flex-col md:flex-row gap-0">
        {/* Location */}
        <div className="flex-1 px-5 py-4 border-b md:border-b-0 md:border-r border-gray-100 hover:bg-gray-50 rounded-[16px] transition-colors cursor-pointer">
          <label className="block text-gray-900 text-xs mb-1">Location</label>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Where to?" 
              className="bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400 w-full text-sm"
            />
          </div>
        </div>

        {/* Check-in */}
        <div className="flex-1 px-5 py-4 border-b md:border-b-0 md:border-r border-gray-100 hover:bg-gray-50 rounded-[16px] transition-colors cursor-pointer">
          <label className="block text-gray-900 text-xs mb-1">Check-in</label>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Add date" 
              className="bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400 w-full text-sm"
            />
          </div>
        </div>

        {/* Check-out */}
        <div className="flex-1 px-5 py-4 border-b md:border-b-0 md:border-r border-gray-100 hover:bg-gray-50 rounded-[16px] transition-colors cursor-pointer">
          <label className="block text-gray-900 text-xs mb-1">Check-out</label>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Add date" 
              className="bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400 w-full text-sm"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="flex-1 px-5 py-4 hover:bg-gray-50 rounded-[16px] transition-colors cursor-pointer">
          <label className="block text-gray-900 text-xs mb-1">Guests</label>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Add guests" 
              className="bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400 w-full text-sm"
            />
          </div>
        </div>

        {/* Search Button */}
        <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-[16px] transition-all flex items-center justify-center gap-2 mt-2 md:mt-0">
          <Search className="w-5 h-5" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
}
