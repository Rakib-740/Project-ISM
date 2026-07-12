import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES, APP_NAME } from '../constants/config';
import { Button } from '../components/common';

/**
 * Home page — landing screen with quick action links.
 */
function Home() {
  return (
    <div className="max-w-2xl mx-auto py-12 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <span className="text-3xl">📄</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-3">{APP_NAME}</h1>
      <p className="text-gray-500 text-base mb-8 leading-relaxed">
        মুদারাবা বিনিয়োগ চুক্তিপত্র স্বয়ংক্রিয়ভাবে তৈরি করুন।
        বিনিয়োগকারীর তথ্য, প্রকল্প এবং বিনিয়োগের পরিমাণ দিন — দলিল তৈরি হবে সাথে সাথে।
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to={ROUTES.GENERATE_DEED}>
          <Button variant="primary" size="lg">
            নতুন দলিল তৈরি করুন
          </Button>
        </Link>
      </div>

      {/* Developer Tools */}
      <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Developer Tools
        </p>
        <div className="flex justify-center">
          <Link to={ROUTES.PREVIEW_DEED}>
            <Button variant="ghost" size="sm">
              🛠 Preview Deed Template
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
        {[
          { icon: '🔍', title: 'বিনিয়োগকারী খুঁজুন', desc: 'নাম দিয়ে বিনিয়োগকারী সার্চ করুন' },
          { icon: '📋', title: 'প্রকল্প নির্বাচন', desc: 'সক্রিয় প্রকল্পগুলো থেকে বেছে নিন' },
          { icon: '🖨️', title: 'প্রিন্ট করুন', desc: 'A4 ফরম্যাটে দলিল প্রিন্ট করুন' },
        ].map((item) => (
          <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="text-2xl mb-2">{item.icon}</div>
            <h3 className="text-sm font-semibold text-gray-800 mb-1">{item.title}</h3>
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
