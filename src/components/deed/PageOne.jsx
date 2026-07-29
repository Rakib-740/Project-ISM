import React from 'react';

function PageOne() {
  return (
    <main className="page-container" id="agreement-page-1">
      {/* BEGIN: Document Container */}
      {/* BEGIN: Main Content */}
      <section className="content-area">
        {/* BEGIN: Reference and Date */}
        <div className="flex-between mb-4 mt-2">
          <div className="bold-text">স্মারক নম্বর: A-2026-022-21-02</div>
          <div className="bold-text">তারিখ: ২০ জুন, ২০২৪</div>
        </div>
        {/* END: Reference and Date */}
        
        {/* BEGIN: Page Header */}
        <div className="text-center mb-6">
          <h1>মুদারাবা বিনিয়োগ ভিত্তিক চুক্তিপত্র</h1>
        </div>
        {/* END: Page Header */}
        
        {/* BEGIN: Section 1 - Mudarib */}
        <div className="mb-4">
          <h2 className="section-title">১. মুদারিব (সক্রিয় পক্ষ) এর তথ্য:</h2>
          <p className="text-sm">আইএসএম ইসলামিক ইনভেস্টমেন্ট এজেন্সি, ঠিকানা: মইশাই, সেনবাগ, নোয়াখালী, ট্রেড লাইসেন্স নং: 20257518085000048 এর পক্ষে,</p>
          <div className="sub-list mt-1 text-sm">
            <p><span className="bold-text">ক)</span> মো: শাহ আলম সংগ্রাম, ফাউন্ডার ও ম্যানেজিং ডিরেক্টর, আইএসএম ইসলামিক ইনভেস্টমেন্ট এজেন্সি। NID: 6464972873</p>
            <p>ঠিকানা: মইশাই, গাজীরহাট-৩৮৬৩, সেনবাগ, নোয়াখালী।</p>
            <p className="mt-1"><span className="bold-text">খ)</span> মো: আল ইমরান ভূঁইয়া, সিইও, আইএসএম ইসলামিক ইনভেস্টমেন্ট এজেন্সি। NID: 8246481020</p>
            <p>ঠিকানা: ৩৬১, কাশিনাথপুর, হালিশানগর — ৩৫০২, কুমিল্লা আদর্শ সদর, কুমিল্লা।</p>
          </div>
        </div>
        {/* END: Section 1  */}
        
        {/* BEGIN: Section 2 - Sahib-Al-Maal */}
        <div className="mb-4">
          <h2 className="section-title">২. সাহিব-আল-মাল (নিষ্ক্রিয় পক্ষ) এর তথ্য:</h2>
          <div className="sub-list text-sm">
            <p><span className="bold-text">ক)</span> শেয়ার আইডি: ISM-026</p>
            <p><span className="bold-text">খ)</span> পূর্ণ নাম: মাজহারুল ইসলাম</p>
            <p><span className="bold-text">গ)</span> জন্ম তারিখ: ০৩ অক্টোবর, ১৯৯৫</p>
            <p><span className="bold-text">ঘ)</span> পিতার নাম: মোশাররফ হোসেন</p>
            <p><span className="bold-text">ঙ)</span> জাতীয় পরিচয় পত্রের নাম্বার (NID): 8705631128</p>
            <p><span className="bold-text">চ)</span> মোবাইল নাম্বার: 01776300172</p>
            <p><span className="bold-text">ছ)</span> বর্তমান ঠিকানা: বাসা নম্বর: ৫৬, রইস নগর স্কুল রোড, রায়েরবাগ, কদমতলী, ঢাকা</p>
            <p><span className="bold-text">জ)</span> স্থায়ী ঠিকানা: বাসা: ৯১, মৌলভী বাড়ী, গ্রাম: দড়ি লুটের চর, ডাকঘর: লুটের চর - ৩৫১৬, উপজেলা: মেঘনা, জেলা: কুমিল্লা</p>
          </div>
        </div>
        {/* END: Section 2 */}
        
        {/* BEGIN: Section 3 - Nominee */}
        <div className="mb-4">
          <h2 className="section-title">৩. নমিনির তথ্য:</h2>
          <div className="sub-list text-sm">
            <p><span className="bold-text">ক)</span> নমিনির পূর্ণ নাম: মায়িদা আশরাফী তিশা</p>
            <p><span className="bold-text">খ)</span> নমিনির জাতীয় পরিচয় পত্রের নাম্বার (NID): 5124681858</p>
          </div>
        </div>
        {/* END: Section 3 */}
        
        {/* BEGIN: Section 4 - Investment Details */}
        <div className="mb-4">
          <h2 className="section-title">৪. বিনিয়োগ সংক্রান্ত তথ্য:</h2>
          <div className="sub-list text-sm">
            <p><span className="bold-text">ক)</span> প্রজেক্ট নং: ২১</p>
            <p><span className="bold-text">খ)</span> প্রজেক্টের নাম: ইম্পোর্টেড স্টক বিজনেস (প্রোডাক্ট - সয়াবিন তেল)</p>
            <p><span className="bold-text">গ)</span> বিনিয়োগের পরিমাণ (টাকায়): ২,০০,০০০ (দুই লক্ষ টাকা মাত্র)</p>
            <p><span className="bold-text">ঘ)</span> উক্ত চুক্তি এবং বিনিয়োগের মেয়াদ - ১২ মাস (২০ জুন, ২০২৪ থেকে ২০ জুন, ২০২৭)</p>
            <p className="mt-1">উক্ত সময়সীমার মধ্যে মুদারিব (সক্রিয় পক্ষ) কোনরূপ নিশ্চয়তা প্রদান ব্যতিরেকে অনধিক ৮ বার মূলধন পুনঃবিনিয়োগ এবং প্রতিবার পুনঃবিনিয়োগ শেষে সাহিব আল মাল (নিষ্ক্রিয় পক্ষ) এর সহিত লভ্যাংশ অথবা ক্ষতিবন্টন এর ব্যাপারে নীতিমালা অনুযায়ী সচেষ্ট হইবেন।</p>
            <p className="mt-2"><span className="bold-text">ঙ) লভ্যাংশ বন্টনের অনুপাত:</span></p>
            <div className="pl-8 font-bold">
              <p>মুদারিব (সক্রিয় পক্ষ) = ৫০%</p>
              <p>সাহিব-আল-মাল (নিষ্ক্রিয় পক্ষ) = ৫০%</p>
            </div>
            <p className="mt-2 text-justify"><span className="bold-text">চ)</span> ক্ষতির ক্ষেত্রে দায়ভার: মুদারাবা চুক্তিতে শরীয়াহ অনুযায়ী সাহিব-আল-মাল (নিষ্ক্রিয় পক্ষ) মূলধনের অনুপাতে ক্ষতির দায়ভার বহন করিবেন।</p>
          </div>
        </div>
        {/* END: Section 4 */}
        
        {/* BEGIN: Section 5 - Terms and Conditions */}
        <div className="mb-2">
          <h2 className="section-title">৫. শর্তাবলি:</h2>
          <div className="sub-list text-sm space-y-1">
            <p className="text-justify"><span className="bold-text">ক)</span> সাহিব-আল-মাল (নিষ্ক্রিয় পক্ষ) এই মর্মে নিশ্চয়তা প্রদান করিতেছেন যে, চুক্তিপত্রে উল্লেখিত নির্দিষ্ট মেয়াদ পূর্ণ হইবার পূর্বে মূলধন ফেরত চাহিবেন না।</p>
            <p className="text-justify"><span className="bold-text">খ)</span> জরুরি প্রয়োজনে চুক্তির মেয়াদ পূর্ণ হইবার পূর্বে সাহিব-আল-মাল (নিষ্ক্রিয় পক্ষ) মূলধন প্রত্যাহার করিতে পারিবেন। তবে শর্ত থাকিবে যে,</p>
            <p className="pl-4 text-justify"><span className="bold-text">৫.খ.১)</span> বিনিয়োগকৃত সমুদয় অর্থ ৩০ দিনের নোটিশ প্রদান সাপেক্ষে অথবা উপধারা <span className="bold-text">৪(ঘ)</span> -এ ধার্য কৃত সময় সীমা অতিবাহিত হইবার পর (যাহা পরে হইবে) সামগ্রিক ব্যবসায়িক স্থিতি নিরূপণ করার মাধ্যমে বুঝিয়া পাইবেন।</p>
            <p className="pl-4 text-justify"><span className="bold-text">৫.খ.২)</span> চুক্তিতে উল্লেখিত পুনঃবিনিয়োগ পর্বের মধ্যবর্তী সময়ে মূলধন প্রত্যাহারের নোটিশ প্রদান করিলে বর্তমান পুনঃবিনিয়োগ সম্পন্ন হইবার পূর্বে মূলধন প্রত্যাহার করা যাইবে না।</p>
            <p className="text-justify"><span className="bold-text">গ)</span> চুক্তিপত্রে উল্লেখিত বিনিয়োগের সময়সীমা শেষ হইয়া প্রজেক্ট হইতে লভ্যাংশ প্রাপ্ত হইলে তাহা <span className="bold-text">৪(ঙ)</span> অনুচ্ছেদে উল্লেখিত অনুপাতে বন্টন করা হইবে।</p>
          </div>
        </div>
        {/* END: Section 5 */}
      </section>
      {/* END: Main Content */}
    </main>
  );
}

export default PageOne;
