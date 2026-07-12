import React from 'react';

function SignatureSection() {
  return (
    <div className="grid grid-cols-3 gap-6 mt-8 text-sm">
      <div className="signature-block" data-purpose="investor-signature">
        <p className="font-bold mb-8">সাহিব-আল-মাল (নিষ্ক্রিয় পক্ষ) এর</p>
        <div className="h-10"></div>
        <p>স্বাক্ষর: ____________________</p>
        <p><strong>নাম: মাজহারুল ইসলাম</strong></p>
        <p>তারিখ: ২০ জুন, ২০২৬</p>
      </div>
      <div className="signature-block" data-purpose="agency-signature-1">
        <p className="font-bold mb-8">মুদারিব (সক্রিয় পক্ষ) এর পক্ষে:</p>
        <div className="h-10"></div>
        <p>স্বাক্ষর: ____________________</p>
        <p><strong>নাম: মো. আল ইমরান ভূঁইয়া</strong></p>
        <p>পদবী: সিইও</p>
        <p>আইএসএম ইসলামিক ইনভেস্টমেন্ট এজেন্সি</p>
        <p>তারিখ: ২০ জুন, ২০২৬</p>
      </div>
      <div className="signature-block" data-purpose="agency-signature-2">
        <p className="font-bold mb-8">&nbsp;</p>
        <div className="h-10"></div>
        <p>স্বাক্ষর: ____________________</p>
        <p><strong>নাম: মো. শাহ আলম সংগ্রাম</strong></p>
        <p>পদবী: ফাউন্ডার ও ম্যানেজিং ডিরেক্টর</p>
        <p>আইএসএম ইসলামিক ইনভেস্টমেন্ট এজেন্সি</p>
        <p>তারিখ: ২০ জুন, ২০২৬</p>
      </div>
    </div>
  );
}

export default SignatureSection;
