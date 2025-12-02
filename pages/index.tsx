import React, { useState } from 'react'
import { PROPERTYLISTINGSAMPLE, FILTER_PILLS } from '@/constants'
import { PropertyProps } from '@/interfaces'
import Pill from '@/components/common/Pill'
import PropertyCard from '@/components/property/PropertyCard'
import { Search, Filter } from 'lucide-react'

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const [properties, setProperties] = useState<PropertyProps[]>(PROPERTYLISTINGSAMPLE)

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter)
    
    if (filter === 'All') {
      setProperties(PROPERTYLISTINGSAMPLE)
    } else {
      const filtered = PROPERTYLISTINGSAMPLE.filter(property =>
        property.category.some(cat => 
          cat.toLowerCase().includes(filter.toLowerCase().replace(' ', ''))
        )
      )
      setProperties(filtered)
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative text-white py-16 md:py-24"
        style={{
          background: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Find your favorite place here!
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              The best prices for over 2 million properties worldwide.
            </p>
            
            {/* Search Bar */}
            <div className="bg-white rounded-xl p-2 shadow-2xl max-w-2xl">
              <div className="flex items-center">
                <Search className="w-5 h-5 text-gray-400 ml-3" />
                <input
                  type="text"
                  placeholder="Search destinations, properties, or amenities..."
                  className="flex-1 px-4 py-3 text-gray-900 focus:outline-none"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Discover Luxury Properties
            </h2>
            <div className="flex items-center space-x-2 text-gray-600">
              <Filter className="w-5 h-5" />
              <span className="text-sm">Filters</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3">
            <Pill
              label="All"
              isActive={activeFilter === 'All'}
              onClick={() => handleFilterClick('All')}
            />
            {FILTER_PILLS.map((filter) => (
              <Pill
                key={filter}
                label={filter}
                isActive={activeFilter === filter}
                onClick={() => handleFilterClick(filter)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Property Listings */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {properties.length} Luxury Properties
              </h2>
              <p className="text-gray-600">Discover your perfect stay</p>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Sort by: Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating: Highest First</option>
            </select>
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((property, index) => (
              <PropertyCard key={index} property={property} />
            ))}
          </div>

          {properties.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No properties found
              </h3>
              <p className="text-gray-500">
                Try adjusting your filters to find more properties
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}