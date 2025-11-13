export const metadata = {
  title: 'Amenities - Kota Hostel',
  description: 'Explore all the world-class amenities and facilities we offer',
};

export default function AmenitiesPage() {
  const amenityCategories = [
    {
      title: 'Room Facilities',
      items: [
        { name: 'Air Conditioning', description: 'Climate control in all rooms' },
        { name: 'Study Table & Chair', description: 'Ergonomic furniture for comfortable study' },
        { name: 'Storage & Wardrobe', description: 'Ample space for your belongings' },
        { name: 'Attached/Shared Bathroom', description: 'Clean and hygienic bathrooms' },
        { name: 'Individual Beds', description: 'Comfortable beds with quality mattresses' },
        { name: 'Reading Lights', description: 'Dedicated lighting for late-night studies' },
      ],
    },
    {
      title: 'Common Facilities',
      items: [
        { name: 'WiFi Internet', description: 'High-speed internet throughout the hostel' },
        { name: 'Study Rooms', description: 'Quiet spaces for focused preparation' },
        { name: 'Common Area', description: 'Relaxation and socializing space' },
        { name: 'TV Room', description: 'Entertainment during break time' },
        { name: 'Reading Room', description: 'Library with reference books' },
        { name: 'Prayer Room', description: 'Peaceful space for meditation' },
      ],
    },
    {
      title: 'Food & Dining',
      items: [
        { name: 'Dining Hall', description: 'Spacious and clean dining area' },
        { name: 'Healthy Meals', description: '3 nutritious meals daily' },
        { name: 'Vegetarian Food', description: 'Pure vegetarian menu' },
        { name: 'Hygienic Kitchen', description: 'Maintained to highest standards' },
        { name: 'RO Water', description: 'Pure drinking water' },
        { name: 'Snack Counter', description: 'Tea, coffee, and light snacks available' },
      ],
    },
    {
      title: 'Security & Safety',
      items: [
        { name: '24/7 Security', description: 'Trained security personnel' },
        { name: 'CCTV Surveillance', description: 'Complete premises coverage' },
        { name: 'Fire Safety', description: 'Fire extinguishers and alarms' },
        { name: 'First Aid', description: 'Medical kit and basic treatment' },
        { name: 'Secure Entry', description: 'Biometric/card access system' },
        { name: 'Emergency Contact', description: 'Round-the-clock support' },
      ],
    },
    {
      title: 'Services',
      items: [
        { name: 'Laundry Service', description: 'Regular washing and ironing' },
        { name: 'Housekeeping', description: 'Daily room cleaning' },
        { name: 'Power Backup', description: 'Uninterrupted electricity supply' },
        { name: 'Water Supply', description: '24/7 hot and cold water' },
        { name: 'Maintenance', description: 'Quick resolution of issues' },
        { name: 'Courier Service', description: 'Package receiving facility' },
      ],
    },
    {
      title: 'Additional Perks',
      items: [
        { name: 'Parking Space', description: 'For bikes and bicycles' },
        { name: 'Visitor Lounge', description: 'Area to meet parents/guests' },
        { name: 'Notice Board', description: 'Important announcements' },
        { name: 'Complaint Box', description: 'For feedback and suggestions' },
        { name: 'Indoor Games', description: 'Chess, carrom, table tennis' },
        { name: 'Refrigerator', description: 'For storing personal items' },
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Amenities
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Everything you need for comfortable living and focused studying
          </p>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {amenityCategories.map((category, index) => (
              <div key={index}>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  {category.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="bg-blue-100 p-2 rounded-lg">
                            <svg
                              className="w-6 h-6 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {item.name}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Highlight Section */}
          <div className="mt-20 bg-blue-600 rounded-2xl p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-4">
              Continuously Improving
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              We regularly upgrade our facilities based on student feedback. Your comfort and success are our top priorities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/rooms"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200"
              >
                View Rooms
              </a>
              <a
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200"
              >
                Schedule a Visit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                question: 'Is WiFi available 24/7?',
                answer: 'Yes, we provide high-speed WiFi connectivity throughout the hostel, available 24/7 for all residents.',
              },
              {
                question: 'What about power cuts?',
                answer: 'We have full power backup with generators ensuring uninterrupted electricity supply at all times.',
              },
              {
                question: 'Are meals included in the rent?',
                answer: 'Yes, all our room packages include 3 nutritious vegetarian meals per day.',
              },
              {
                question: 'Is there a curfew time?',
                answer: 'We maintain reasonable timing guidelines to ensure safety and discipline, but we understand students study late. Details are discussed during admission.',
              },
              {
                question: 'Can parents visit?',
                answer: 'Yes, we have a dedicated visitor lounge where students can meet their parents and guests during designated hours.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
