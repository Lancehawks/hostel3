'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What are the room options and prices?',
      answer: 'We offer three types of accommodation: Single Room (₹8,000/month), Double Sharing (₹5,500/month), and Triple Sharing (₹4,000/month). All prices include meals, WiFi, laundry, and all amenities.',
    },
    {
      question: 'Are meals included in the rent?',
      answer: 'Yes! All room packages include 3 nutritious vegetarian meals per day (breakfast, lunch, and dinner). Our experienced chefs prepare hygienic and healthy food with quality ingredients.',
    },
    {
      question: 'What security measures do you have?',
      answer: 'We take security very seriously. Our hostel has 24/7 security personnel, complete CCTV surveillance, biometric/card access system, and secure entry/exit monitoring. We also have emergency contacts available round-the-clock.',
    },
    {
      question: 'Is WiFi available 24/7?',
      answer: 'Yes, we provide high-speed WiFi connectivity throughout the hostel, available 24/7 for all residents. We also have power backup generators ensuring uninterrupted internet access.',
    },
    {
      question: 'Can parents visit the hostel?',
      answer: 'Absolutely! We have a dedicated visitor lounge where students can meet their parents and guests during designated hours. We encourage parent visits and maintain transparent communication.',
    },
    {
      question: 'What is the admission process?',
      answer: 'You can book a room by contacting us through phone, WhatsApp, or by visiting our hostel. We recommend scheduling a visit to see the facilities. Required documents include ID proof, student ID, and guardian contact details.',
    },
    {
      question: 'Are there any additional charges?',
      answer: 'No hidden charges! Our all-inclusive pricing covers room, meals, WiFi, laundry, housekeeping, power backup, and all amenities. The only additional cost might be personal expenses or damage charges if applicable.',
    },
    {
      question: 'What is the refund policy?',
      answer: 'We have a fair refund policy. If you need to leave, advance notice is required. Please contact our management team to discuss specific terms and conditions regarding refunds.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers. Find everything you need to know about our hostel.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-blue-200 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 py-5 bg-gray-50 border-t-2 border-gray-100">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-blue-50 rounded-2xl p-8 border-2 border-blue-100">
          <p className="text-lg text-gray-700 mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300 hover:shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
