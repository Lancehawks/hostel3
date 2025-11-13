export const metadata = {
  title: 'Our Rooms - Kota Hostel',
  description: 'Explore our comfortable and well-equipped hostel rooms designed for students',
};

export default function RoomsPage() {
  const rooms = [
    {
      title: 'Single Room',
      price: '₹8,000',
      period: 'per month',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop',
      features: [
        'Private room with attached bathroom',
        'Study table and chair',
        'Wardrobe and storage',
        'Air conditioning',
        'High-speed WiFi',
        'Daily housekeeping',
      ],
      popular: false,
    },
    {
      title: 'Double Sharing',
      price: '₹5,500',
      period: 'per person/month',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop',
      features: [
        'Shared room with 2 beds',
        'Individual study tables',
        'Shared bathroom',
        'Air conditioning',
        'High-speed WiFi',
        'Daily housekeeping',
      ],
      popular: true,
    },
    {
      title: 'Triple Sharing',
      price: '₹4,000',
      period: 'per person/month',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop',
      features: [
        'Shared room with 3 beds',
        'Individual study tables',
        'Shared bathroom',
        'Air conditioning',
        'High-speed WiFi',
        'Daily housekeeping',
      ],
      popular: false,
    },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4">
            <span className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20">
              Accommodation Options
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Rooms
          </h1>
          <p className="text-lg md:text-xl text-blue-50 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect accommodation that fits your needs and budget
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <div
                key={index}
                className={`bg-white border-2 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                  room.popular ? 'border-blue-500 shadow-xl' : 'border-gray-100 shadow-lg'
                }`}
              >
                {room.popular && (
                  <div className="bg-blue-600 text-white text-center py-2.5 font-bold text-sm tracking-wide">
                    ⭐ MOST POPULAR
                  </div>
                )}

                {/* Room Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Room Details */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {room.title}
                  </h3>
                  <div className="flex items-baseline mb-6 pb-6 border-b border-gray-100">
                    <span className="text-4xl font-bold text-blue-600">
                      {room.price}
                    </span>
                    <span className="text-gray-500 ml-2 text-sm">/{room.period}</span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {room.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <a
                    href="/contact"
                    className="block w-full bg-blue-600 text-white text-center py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              What's Included in All Rooms?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">Free Meals</h3>
                <p className="text-gray-600">3 healthy meals included daily</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">24/7 Electricity</h3>
                <p className="text-gray-600">Power backup included</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">All Utilities</h3>
                <p className="text-gray-600">Water, WiFi, and maintenance</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
