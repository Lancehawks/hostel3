export const metadata = {
  title: 'About Us - Kota Hostel',
  description: 'Learn about Kota Hostel - Your trusted partner for comfortable and safe student accommodation in Kota, Rajasthan',
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-blue-600 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Kota Hostel
          </h1>
          <p className="text-lg md:text-xl text-blue-50 max-w-3xl mx-auto">
            Creating a home away from home for students since 2013
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded in 2013, Kota Hostel was born from a simple vision: to provide students with a safe, comfortable, and conducive environment for their academic journey in Kota.
                </p>
                <p>
                  Over the years, we've housed thousands of students who came to Kota with dreams of cracking competitive exams like JEE, NEET, and others. We understand the challenges students face when living away from home, and we've designed every aspect of our hostel to address these needs.
                </p>
                <p>
                  Today, we're proud to be one of Kota's most trusted hostels, with a track record of happy students, satisfied parents, and successful exam results.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop"
                alt="Hostel building"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-gray-50 rounded-2xl">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Student-First Approach</h3>
                <p className="text-gray-600">
                  Every decision we make is centered around student welfare, comfort, and success.
                </p>
              </div>

              <div className="text-center p-8 bg-gray-50 rounded-2xl">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Trust & Transparency</h3>
                <p className="text-gray-600">
                  We maintain open communication with students and parents, building relationships based on trust.
                </p>
              </div>

              <div className="text-center p-8 bg-gray-50 rounded-2xl">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Continuous Improvement</h3>
                <p className="text-gray-600">
                  We constantly upgrade our facilities and services based on feedback and changing needs.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-blue-600 rounded-3xl p-12 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">10+</div>
                <div className="text-blue-100">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">2000+</div>
                <div className="text-blue-100">Students Housed</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">150+</div>
                <div className="text-blue-100">Current Residents</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
                <div className="text-blue-100">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals committed to making your stay comfortable and productive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl text-center border-2 border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-blue-100">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&h=200&auto=format&fit=crop&crop=faces"
                  alt="Rajesh Kumar - Hostel Manager"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Rajesh Kumar</h3>
              <p className="text-blue-600 font-medium mb-3">Hostel Manager</p>
              <p className="text-gray-600 text-sm">
                15+ years of experience managing student accommodations
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl text-center border-2 border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-green-100">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop&crop=faces"
                  alt="Sunita Sharma - Warden"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Sunita Sharma</h3>
              <p className="text-blue-600 font-medium mb-3">Warden</p>
              <p className="text-gray-600 text-sm">
                Ensuring safety and well-being of all residents
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl text-center border-2 border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-orange-100">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop&crop=faces"
                  alt="Chef Ramesh"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Chef Ramesh</h3>
              <p className="text-blue-600 font-medium mb-3">Head Chef</p>
              <p className="text-gray-600 text-sm">
                Preparing nutritious and delicious meals daily
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Become Part of Our Family
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Experience the difference of living in a hostel that truly cares about your success
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:scale-105"
          >
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  );
}
