/* All listings live here. To update the site, edit this file only.
   Every text has an English (en) and a Bangla (bn) version.

   kind: "dated"    = applications have announced dates (opens may be omitted if already open)
         "expected" = this year's dates are not announced; opens/closes are a guess
   verified: true = read on the host's own website on CHECKED_ON
   fit:  "good" | "ask" | "tough"
   places: cities from PLACES below, "abroad", or "any" for anywhere in India. Used by the "Where" filter.
   rules: used by the "Can I apply?" check. Only put rules a source actually states. */

window.CHECKED_ON = "2027-01-02";

window.LISTINGS = [
  {
    id: "imtech",
    kind: "dated",
    closes: "2027-01-04",
    fit: "good",
    paid: true, abroad: false, remote: false,
    places: ["Chandigarh"],
    name: { en: "CSIR-IMTECH student intern", bn: "CSIR-IMTECH স্টুডেন্ট ইন্টার্ন" },
    host: { en: "Institute of Microbial Technology", bn: "ইনস্টিটিউট অফ মাইক্রোবিয়াল টেকনোলজি" },
    city: { en: "Chandigarh", bn: "চণ্ডীগড়" },
    pay: { en: "₹5,000 a month", bn: "মাসে ₹৫,০০০" },
    length: { en: "2 months", bn: "২ মাস" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "Join one lab project on how two proteins, Rho and H-NS, control genes in bacteria. There is only one place.",
      bn: "ব্যাকটেরিয়ার জিন নিয়ন্ত্রণে Rho আর H-NS নামের দুটি প্রোটিন কীভাবে কাজ করে, সেই গবেষণায় যোগ দেওয়ার সুযোগ। আসন মাত্র একটি।"
    },
    todo: {
      en: ["Help with experiments on bacteria in a molecular biology lab.", "Work on one running project (number GAP-0245), so the topic is already decided.", "Learn how genes are switched on and off in bacteria."],
      bn: ["মলিকিউলার বায়োলজি ল্যাবে ব্যাকটেরিয়া নিয়ে পরীক্ষায় সাহায্য করা।", "একটি চলতি প্রকল্পে (নম্বর GAP-0245) কাজ করা, তাই বিষয় আগে থেকেই ঠিক করা আছে।", "ব্যাকটেরিয়ার জিন কীভাবে চালু ও বন্ধ হয়, তা শেখা।"]
    },
    who: {
      en: ["Students now studying for a bachelor's or master's degree in any biological science.", "B.Tech is given as an example. No year of study or minimum marks is mentioned.", "Good marks and an interest in molecular biology, biochemistry, genetics or microbiology help."],
      bn: ["যারা এখন জীববিজ্ঞানের যেকোনো শাখায় স্নাতক বা স্নাতকোত্তর পড়ছে।", "উদাহরণ হিসেবে B.Tech-এর নাম আছে। কোন বর্ষ বা কত নম্বর লাগবে, তা বলা নেই।", "ভালো নম্বর এবং মলিকিউলার বায়োলজি, বায়োকেমিস্ট্রি, জেনেটিক্স বা মাইক্রোবায়োলজিতে আগ্রহ থাকলে সুবিধা।"]
    },
    apply: {
      en: ["Open the official form. It is for Rolling Advertisement 2026-12-06.", "Enter your email and the OTP it sends you.", "Fill it in and submit before 4 January. Do not wait for the last day."],
      bn: ["অফিসিয়াল ফর্মটি খোলো। এটি Rolling Advertisement 2026-12-06-এর জন্য।", "ইমেল দাও, তারপর ইমেলে আসা OTP বসাও।", "৪ জানুয়ারির আগেই ফর্ম পূরণ করে জমা দাও। শেষ দিনের জন্য অপেক্ষা কোরো না।"]
    },
    unsure: {
      en: ["The notice does not give a start date. Ask if you can start after your semester exams.", "The notice does not say if a hostel is provided."],
      bn: ["বিজ্ঞপ্তিতে শুরুর তারিখ নেই। সেমেস্টার পরীক্ষার পরে শুরু করা যাবে কি না, জিজ্ঞেস করে নাও।", "হোস্টেল দেওয়া হবে কি না, বিজ্ঞপ্তিতে তা বলা নেই।"]
    },
    docs: ["cv", "letter", "marks"],
    rules: {},
    verified: true,
    link: "https://www.imtech.res.in/recruitment-form/rolling-advt-no-2026-12-06",
    sources: ["https://www.imtech.res.in/storage/app/uploads/admin/job-opening/Rolling%20Advt.%20No.%202026-12-06_6b2a080cc5519.pdf", "https://www.imtech.res.in/recruitment"]
  },
  {
    id: "jncasr",
    kind: "dated",
    closes: "2027-01-15",
    fit: "good",
    paid: true, abroad: false, remote: false,
    places: ["Bengaluru"],
    name: { en: "JNCASR Summer Research Fellowship", bn: "JNCASR সামার রিসার্চ ফেলোশিপ" },
    host: { en: "Jawaharlal Nehru Centre for Advanced Scientific Research", bn: "জওহরলাল নেহরু সেন্টার ফর অ্যাডভান্সড সায়েন্টিফিক রিসার্চ" },
    city: { en: "Bengaluru", bn: "বেঙ্গালুরু" },
    pay: { en: "₹12,500 a month + train fare", bn: "মাসে ₹১২,৫০০ + ট্রেন ভাড়া" },
    length: { en: "2 months, April to July", bn: "২ মাস, এপ্রিল থেকে জুলাইয়ের মধ্যে" },
    fee: { en: "₹500, paid online", bn: "₹৫০০, অনলাইনে" },
    summary: {
      en: "Spend two summer months doing real research with a scientist at one of India's best-known research centres.",
      bn: "দেশের অন্যতম নামী গবেষণাকেন্দ্রে একজন বিজ্ঞানীর সঙ্গে গ্রীষ্মের দুই মাস সত্যিকারের গবেষণা করার সুযোগ।"
    },
    todo: {
      en: ["Work full time on a small research project under a faculty member.", "Choose Life Sciences as your subject when you apply.", "Learn lab methods, how to read papers and how to present results."],
      bn: ["একজন অধ্যাপকের অধীনে ছোট একটি গবেষণা প্রকল্পে পুরো সময় কাজ করা।", "আবেদনের সময় বিষয় হিসেবে Life Sciences বেছে নেওয়া।", "ল্যাবের পদ্ধতি, গবেষণাপত্র পড়া আর ফলাফল উপস্থাপন করা শেখা।"]
    },
    who: {
      en: ["1st, 2nd and 3rd-year B.Tech students can apply under Life Sciences.", "At least 65% in Class 10 and in Class 12, both overall and in your main subjects without languages.", "At least 60% in the semesters you have finished."],
      bn: ["B.Tech প্রথম, দ্বিতীয় ও তৃতীয় বর্ষের পড়ুয়ারা Life Sciences বিভাগে আবেদন করতে পারে।", "দশম ও দ্বাদশ, দুটিতেই মোট নম্বরে এবং ভাষা বাদে মূল বিষয়গুলোতে অন্তত ৬৫%।", "শেষ হওয়া সেমেস্টারগুলোতে অন্তত ৬০% নম্বর।"]
    },
    apply: {
      en: ["Ask a teacher now if they will recommend you.", "Fill in the online form and pay the fee.", "When you submit, your teacher gets an email with an upload link. Remind them to finish it in time."],
      bn: ["একজন শিক্ষককে এখনই জিজ্ঞেস করো, তিনি তোমার জন্য সুপারিশপত্র দেবেন কি না।", "অনলাইন ফর্ম পূরণ করে ফি জমা দাও।", "ফর্ম জমা দিলেই শিক্ষকের কাছে আপলোড লিঙ্কসহ ইমেল যায়। সময়মতো কাজটা শেষ করতে তাঁকে মনে করিয়ে দাও।"]
    },
    unsure: {
      en: ["If you choose Chemical Biology instead of Life Sciences, you must have had Maths in Class 10 and 12.", "₹12,500 a month has to cover your stay and food too."],
      bn: ["Life Sciences-এর বদলে Chemical Biology বাছলে দশম ও দ্বাদশে অঙ্ক থাকতেই হবে।", "মাসের ₹১২,৫০০ থেকেই থাকা ও খাওয়ার খরচ চালাতে হবে।"]
    },
    docs: ["marks", "recommendation", "statement", "photo"],
    rules: { x: 65, xii: 65, sem: 60 },
    verified: true,
    link: "https://srfp.aitchnu.tech/landing",
    sources: ["https://www.jncasr.ac.in/academic/fandeprogrammes/srfp/"]
  },
  {
    id: "iicbskill",
    kind: "dated",
    closes: "2027-01-11",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Kolkata"],
    name: { en: "CSIR-IICB short lab course (you pay)", bn: "CSIR-IICB ছোট ল্যাব কোর্স (নিজের খরচে)" },
    host: { en: "Indian Institute of Chemical Biology, Skill Development Programme", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ কেমিক্যাল বায়োলজি, স্কিল ডেভেলপমেন্ট প্রোগ্রাম" },
    city: { en: "Kolkata", bn: "কলকাতা" },
    pay: { en: "No pay. You pay ₹5,000 to ₹6,000", bn: "ভাতা নেই। তোমাকে দিতে হবে ₹৫,০০০ থেকে ₹৬,০০০" },
    length: { en: "1 or 2 weeks in February", bn: "ফেব্রুয়ারিতে ১ বা ২ সপ্তাহ" },
    fee: { en: "Course fee ₹5,000 to ₹6,000, only if selected", bn: "কোর্স ফি ₹৫,০০০ থেকে ₹৬,০০০, শুধু নির্বাচিত হলে" },
    summary: {
      en: "This is a course, not an internship. You learn one lab skill, such as RT-PCR or gene cloning, at a government lab. It can help your CV for later applications.",
      bn: "এটি ইন্টার্নশিপ নয়, একটি কোর্স। সরকারি ল্যাবে RT-PCR বা জিন ক্লোনিংয়ের মতো একটি কাজ শেখানো হয়। পরের আবেদনগুলোর জন্য CV-তে কাজে লাগবে।"
    },
    todo: {
      en: ["Choose a course: RT-PCR, molecular cloning, bioinformatics, plant tissue culture, flow cytometry, microscopy and more.", "Attend classes and do hands-on practice in small groups.", "RT-PCR runs from 22 to 26 February. The other courses run from 15 to 26 February, Monday to Friday."],
      bn: ["একটি কোর্স বেছে নেওয়া: RT-PCR, মলিকিউলার ক্লোনিং, বায়োইনফরমেটিক্স, প্ল্যান্ট টিস্যু কালচার, ফ্লো সাইটোমেট্রি, মাইক্রোস্কোপি ইত্যাদি।", "ক্লাস করা আর ছোট দলে হাতে-কলমে কাজ শেখা।", "RT-PCR চলবে ২২ থেকে ২৬ ফেব্রুয়ারি। বাকি কোর্স ১৫ থেকে ২৬ ফেব্রুয়ারি, সোম থেকে শুক্র।"]
    },
    who: {
      en: ["Students still studying for, or finished with, a bachelor's or master's degree in science, technology or pharmacy.", "Some courses may ask for more. Check the one you want."],
      bn: ["বিজ্ঞান, প্রযুক্তি বা ফার্মাসিতে স্নাতক বা স্নাতকোত্তর পড়ছে, বা শেষ করেছে, এমন যে কেউ।", "কিছু কোর্সে বাড়তি শর্ত থাকতে পারে। পছন্দের কোর্সটি দেখে নাও।"]
    },
    apply: {
      en: ["Ask your head of department for permission on the form from the IICB website.", "Apply online before 5 pm on 11 January.", "Look for the result on 25 January.", "If you are selected, pay between 25 January and 1 February."],
      bn: ["IICB-র ওয়েবসাইটের নির্দিষ্ট ফর্মে বিভাগীয় প্রধানের অনুমতি নাও।", "১১ জানুয়ারি বিকেল ৫টার আগে অনলাইনে আবেদন করো।", "ফল দেখো ২৫ জানুয়ারি।", "নির্বাচিত হলে ২৫ জানুয়ারি থেকে ১ ফেব্রুয়ারির মধ্যে টাকা জমা দাও।"]
    },
    unsure: {
      en: ["The course falls during your semester. Check your class and exam dates first.", "The fee is not returned once you pay, unless IICB cancels the course.", "IICB asks for at least one COVID vaccine dose. It does not give you a place to stay."],
      bn: ["কোর্সটি সেমেস্টারের মধ্যে পড়ছে। আগে ক্লাস ও পরীক্ষার তারিখ দেখে নাও।", "টাকা একবার দিলে ফেরত পাওয়া যায় না, যদি না IICB নিজে কোর্স বাতিল করে।", "অন্তত একটি কোভিড টিকা নেওয়া থাকতে হবে। থাকার জায়গা দেওয়া হয় না।"]
    },
    docs: ["permission", "marks", "vaccine"],
    rules: {},
    verified: true,
    link: "https://iicb.res.in/academics/skill-development",
    sources: ["https://iicb.res.in/sites/default/files/news-events/Flyer%20SDP%202026.pdf"]
  },
  {
    id: "iicb",
    kind: "expected",
    opens: "2027-01-01",
    closes: "2027-01-31",
    fit: "ask",
    paid: false, abroad: false, remote: false,
    places: ["Kolkata"],
    name: { en: "CSIR-IICB internship", bn: "CSIR-IICB ইন্টার্নশিপ" },
    host: { en: "Indian Institute of Chemical Biology", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ কেমিক্যাল বায়োলজি" },
    city: { en: "Kolkata", bn: "কলকাতা" },
    pay: { en: "Not clear. Ask IICB", bn: "পরিষ্কার নয়। IICB-কে জিজ্ঞেস করো" },
    length: { en: "2 months to 1 year", bn: "২ মাস থেকে ১ বছর" },
    fee: { en: "None", bn: "লাগে না" },
    summary: {
      en: "Research training in Jadavpur, Kolkata. Email them before you do anything else, because the dates and the B.Tech rule are not clear.",
      bn: "কলকাতার যাদবপুরে গবেষণার প্রশিক্ষণ। তারিখ আর B.Tech-এর নিয়ম পরিষ্কার নয়, তাই সবার আগে তাদের ইমেল করো।"
    },
    todo: {
      en: ["Work on a research project with a scientist in biological or chemical sciences.", "Stay at least two months.", "Arrange your own place to stay. IICB does not provide one."],
      bn: ["জীববিজ্ঞান বা রসায়নের একজন বিজ্ঞানীর সঙ্গে গবেষণা প্রকল্পে কাজ করা।", "অন্তত দুই মাস থাকা।", "থাকার ব্যবস্থা নিজেকেই করতে হবে, IICB দেয় না।"]
    },
    who: {
      en: ["At least 65% in every exam from Class 10 onwards.", "The internship must be a compulsory part of your course.", "Students of a four-year degree “with Honours with Research”, or of a master's course. The notice does not name B.Tech."],
      bn: ["দশম শ্রেণি থেকে সব পরীক্ষায় অন্তত ৬৫% নম্বর।", "ইন্টার্নশিপ তোমার কোর্সের বাধ্যতামূলক অংশ হতে হবে।", "“Honours with Research” সহ চার বছরের ডিগ্রি বা স্নাতকোত্তরের পড়ুয়ারা। বিজ্ঞপ্তিতে B.Tech-এর নাম নেই।"]
    },
    apply: {
      en: ["Email hrg.iicb@csir.res.in and ask if B.Tech counts and when the next form opens. The email kit has a draft.", "Ask your department for a letter saying the internship is compulsory.", "Check the IICB news page from 1 January.", "When the form opens, apply online with your marksheets and the college recommendation letter in IICB's own format."],
      bn: ["hrg.iicb@csir.res.in-এ ইমেল করে জেনে নাও, B.Tech চলবে কি না আর পরের ফর্ম কবে খুলবে। ইমেল কিটে খসড়া আছে।", "ইন্টার্নশিপ যে বাধ্যতামূলক, তা জানিয়ে বিভাগ থেকে একটি চিঠি নাও।", "১ জানুয়ারি থেকে IICB-র খবরের পাতা দেখতে থাকো।", "ফর্ম খুললে মার্কশিট আর IICB-র নিজস্ব ছকে লেখা কলেজের সুপারিশপত্র দিয়ে অনলাইনে আবেদন করো।"]
    },
    unsure: {
      en: ["Other websites say a form is open from 1 to 31 January for May to December. On 1 January, IICB's own website did not show this.", "The only 2027 notice on IICB's website was for January to May, and it closed on 18 December.", "IICB also has a separate paid summer internship: ₹5,000 a month for 6 to 8 weeks between May and July, with forms in February and March. It asks for 60%. Its page names only final-year B.Sc. and M.Sc. students, so ask if 2nd-year B.Tech students can apply."],
      bn: ["অন্য ওয়েবসাইট বলছে, মে থেকে ডিসেম্বরের জন্য ফর্ম ১ থেকে ৩১ জানুয়ারি খোলা থাকবে। ১ জানুয়ারি IICB-র নিজের ওয়েবসাইটে এমন কিছু ছিল না।", "IICB-র ওয়েবসাইটে ২০২৭-এর একমাত্র বিজ্ঞপ্তিটি ছিল জানুয়ারি থেকে মে-র জন্য, আর সেটি ১৮ ডিসেম্বর বন্ধ হয়ে গেছে।", "IICB-র আলাদা একটি ভাতাসহ গ্রীষ্মকালীন ইন্টার্নশিপও আছে: মে থেকে জুলাইয়ের মধ্যে ৬ থেকে ৮ সপ্তাহ, মাসে ₹৫,০০০, ফর্ম ফেব্রুয়ারি ও মার্চে। ৬০% নম্বর লাগে। পাতায় শুধু শেষ বর্ষের B.Sc. ও M.Sc. পড়ুয়াদের কথা লেখা, তাই দ্বিতীয় বর্ষের B.Tech আবেদন করতে পারে কি না জিজ্ঞেস করো।"]
    },
    docs: ["marks", "recommendation", "compulsory", "statement", "photo"],
    rules: { x: 65, xii: 65, sem: 65, compulsory: true },
    verified: true,
    link: "https://iicb.res.in/news",
    sources: ["https://iicb.res.in/sites/default/files/news-events/Notification%20CSIR-IICB%20Internship%20Program-%202027%20updated.pdf", "https://iicb.res.in/academics/summer-internship", "https://www.biotecnika.org/2026/12/csir-iicb-internship-2027-2/"]
  },
  {
    id: "iiscphcco",
    kind: "dated",
    closes: "2027-01-31",
    fit: "ask",
    paid: true, abroad: false, remote: false,
    places: ["Bengaluru"],
    name: { en: "IISc cancer computing summer training", bn: "IISc ক্যানসার কম্পিউটিং সামার ট্রেনিং" },
    host: { en: "Param Hansa Centre for Computational Oncology, Indian Institute of Science", bn: "পরম হংস সেন্টার ফর কম্পিউটেশনাল অঙ্কোলজি, ইন্ডিয়ান ইনস্টিটিউট অফ সায়েন্স" },
    city: { en: "Bengaluru", bn: "বেঙ্গালুরু" },
    pay: { en: "₹15,000 mentioned, not confirmed", bn: "₹১৫,০০০-এর উল্লেখ আছে, নিশ্চিত নয়" },
    length: { en: "6 weeks, 17 May to 25 June 2027", bn: "৬ সপ্তাহ, ১৭ মে থেকে ২৫ জুন ২০২৭" },
    fee: { en: "None, according to one website", bn: "একটি ওয়েবসাইট অনুযায়ী লাগে না" },
    summary: {
      en: "Learn how computers and maths are used to study cancer, at one of India's top institutes. About 25 bachelor's students were taken in past years.",
      bn: "দেশের সেরা প্রতিষ্ঠানগুলোর একটিতে কম্পিউটার ও অঙ্ক দিয়ে ক্যানসার নিয়ে গবেষণা শেখার সুযোগ। আগের বছরগুলোতে প্রায় ২৫ জন স্নাতক পড়ুয়া নেওয়া হয়েছিল।"
    },
    todo: {
      en: ["Attend lectures and guest talks on campus.", "Do hands-on computer sessions. This is dry lab work, not work at a bench."],
      bn: ["ক্যাম্পাসে ক্লাস ও অতিথি বিজ্ঞানীদের বক্তৃতায় যোগ দেওয়া।", "কম্পিউটারে হাতে-কলমে কাজ করা। এটি ড্রাই ল্যাবের কাজ, বেঞ্চে বসে পরীক্ষা নয়।"]
    },
    who: {
      en: ["Bachelor's students. Life sciences is on the list, according to one website.", "No rule about year of study or marks was found. Ask first."],
      bn: ["স্নাতক স্তরের পড়ুয়া। একটি ওয়েবসাইট অনুযায়ী তালিকায় জীববিজ্ঞানও আছে।", "কোন বর্ষ বা কত নম্বর লাগবে, তা পাওয়া যায়নি। আগে জিজ্ঞেস করে নাও।"]
    },
    apply: {
      en: ["Open the IISc page and look for the 2027 notice.", "Check the last date and if 2nd-year students can apply.", "If it is open, apply online early."],
      bn: ["IISc-এর পাতা খুলে ২০২৭-এর বিজ্ঞপ্তি খোঁজো।", "শেষ তারিখ আর দ্বিতীয় বর্ষের পড়ুয়ারা আবেদন করতে পারে কি না, দেখে নাও।", "ফর্ম খোলা থাকলে আগেভাগে অনলাইনে আবেদন করো।"]
    },
    unsure: {
      en: ["Two websites give 31 January as the last date. We could not open IISc's own page to confirm it.", "The pay is mentioned on one website only."],
      bn: ["দুটি ওয়েবসাইটে শেষ তারিখ ৩১ জানুয়ারি লেখা। IISc-এর নিজের পাতা খুলে আমরা মিলিয়ে দেখতে পারিনি।", "ভাতার কথা শুধু একটি ওয়েবসাইটে লেখা আছে।"]
    },
    docs: ["cv", "marks", "statement"],
    rules: {},
    link: "https://be.iisc.ac.in/~mkjolly/summer-training-program-at-param-hansa-centre-for-computational-oncology/",
    sources: ["https://www.biotecnika.org/2026/12/iisc-bengaluru-offers-phcco-summer-school-2027/", "https://pharmastuff.org/job/iisc-phcco-summer-training"]
  },
  {
    id: "amgen",
    kind: "dated",
    closes: "2027-02-01",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad", "Hyderabad"],
    name: { en: "Amgen Scholars Asia", bn: "Amgen Scholars Asia" },
    host: { en: "Universities in Singapore, Tokyo, Kyoto, Beijing and Hyderabad", bn: "সিঙ্গাপুর, টোকিও, কিয়োটো, বেজিং ও হায়দ্রাবাদের বিশ্ববিদ্যালয়" },
    city: { en: "Abroad or Hyderabad", bn: "বিদেশে বা হায়দ্রাবাদে" },
    pay: { en: "Paid, amount depends on the university", bn: "ভাতা আছে, পরিমাণ বিশ্ববিদ্যালয় অনুযায়ী" },
    length: { en: "One summer", bn: "এক গ্রীষ্ম" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "A funded summer of biotechnology research at a top Asian university. Very competitive, but 2nd-year students can try.",
      bn: "এশিয়ার সেরা কোনো বিশ্ববিদ্যালয়ে খরচসহ এক গ্রীষ্মের বায়োটেকনোলজি গবেষণা। প্রতিযোগিতা খুব বেশি, তবে দ্বিতীয় বর্ষের পড়ুয়ারাও চেষ্টা করতে পারে।"
    },
    todo: {
      en: ["Do a research project in a university lab.", "Meet students from across Asia at a symposium in Japan in early August. Travel and stay are paid for.", "The National University of Singapore, for example, runs from 31 May to 5 August. It gives SGD 6,000, housing, up to SGD 1,500 for flights, and pays the visa fees."],
      bn: ["বিশ্ববিদ্যালয়ের ল্যাবে একটি গবেষণা প্রকল্প করা।", "আগস্টের শুরুতে জাপানের সিম্পোজিয়ামে এশিয়ার নানা দেশের পড়ুয়াদের সঙ্গে দেখা করা। যাতায়াত ও থাকার খরচ দেওয়া হয়।", "যেমন, ন্যাশনাল ইউনিভার্সিটি অফ সিঙ্গাপুরে চলে ৩১ মে থেকে ৫ আগস্ট। তারা ৬,০০০ সিঙ্গাপুর ডলার, থাকার জায়গা, বিমান ভাড়ার জন্য সর্বোচ্চ ১,৫০০ সিঙ্গাপুর ডলার ও ভিসার ফি দেয়।"]
    },
    who: {
      en: ["Bachelor's students at a university in Asia. Any nationality.", "You must have finished at least your first year.", "You must go back to your course for at least one semester afterwards.", "Hyderabad (IIIT) reportedly wants two full years finished by 6 June 2027."],
      bn: ["এশিয়ার কোনো বিশ্ববিদ্যালয়ে স্নাতক স্তরের পড়ুয়া। যেকোনো দেশের নাগরিক হতে পারে।", "অন্তত প্রথম বর্ষ শেষ হয়ে থাকতে হবে।", "পরে অন্তত এক সেমেস্টারের জন্য নিজের কোর্সে ফিরতে হবে।", "জানা গেছে, হায়দ্রাবাদ (IIIT) চায় ৬ জুন ২০২৭-এর মধ্যে পুরো দুই বছর শেষ হোক।"]
    },
    apply: {
      en: ["Pick your universities. Each one has its own form.", "Check that you have a passport, or apply for one now.", "Ask teachers for recommendation letters early.", "Submit by 31 January. Closing times on 1 February differ by city."],
      bn: ["কোন কোন বিশ্ববিদ্যালয়ে আবেদন করবে, ঠিক করো। প্রতিটির ফর্ম আলাদা।", "পাসপোর্ট আছে কি না দেখো, না থাকলে এখনই আবেদন করো।", "সুপারিশপত্রের জন্য শিক্ষকদের আগে থেকেই বলে রাখো।", "৩১ জানুয়ারির মধ্যে জমা দাও। ১ ফেব্রুয়ারির শেষ সময় শহর অনুযায়ী আলাদা।"]
    },
    unsure: {
      en: ["For Beijing, Tsinghua University says 1 March but Amgen's site says 1 February. Apply by the earlier date to be safe.", "Singapore helps with flights. For the other universities, check each one's page.", "Singapore starts on 31 May, so check that your exams end before then. You must also buy your own health and travel insurance."],
      bn: ["বেজিংয়ের জন্য সিংহুয়া বিশ্ববিদ্যালয় বলছে ১ মার্চ, কিন্তু Amgen-এর সাইটে ১ ফেব্রুয়ারি। নিরাপদ থাকতে আগের তারিখের মধ্যেই আবেদন করো।", "সিঙ্গাপুর বিমান ভাড়ায় সাহায্য করে। অন্য বিশ্ববিদ্যালয়ের জন্য তাদের নিজের পাতা দেখো।", "সিঙ্গাপুরে শুরু ৩১ মে, তাই পরীক্ষা তার আগে শেষ হবে কি না দেখো। স্বাস্থ্য ও ভ্রমণ বিমাও নিজেকে কিনতে হবে।"]
    },
    docs: ["marks", "recommendation", "statement", "cv", "passport"],
    rules: {},
    link: "https://amgenscholars.com",
    sources: ["https://www.dbs.nus.edu.sg/outreach/amgen-scholars-program/", "https://www.biotecnika.org/2026/11/amgen-scholars-asia-program-2027-nus-2/", "https://psigenei.com/blog/amgen-scholars-program-india"]
  },
  {
    id: "ngsf",
    kind: "dated",
    closes: "2027-03-30",
    fit: "good",
    paid: true, abroad: false, remote: true,
    places: ["any"],
    name: { en: "NGSF research internship", bn: "NGSF রিসার্চ ইন্টার্নশিপ" },
    host: { en: "Any Indian institute where a professor accepts you", bn: "ভারতের যেকোনো প্রতিষ্ঠান, যেখানে কোনো অধ্যাপক তোমাকে নিতে রাজি" },
    city: { en: "Anywhere in India, or remote", bn: "ভারতের যেকোনো জায়গায়, অথবা বাড়ি থেকে" },
    pay: { en: "₹6,000 a month (₹3,000 if remote)", bn: "মাসে ₹৬,০০০ (বাড়ি থেকে হলে ₹৩,০০০)" },
    length: { en: "2 to 3 months, May to July", bn: "২ থেকে ৩ মাস, মে থেকে জুলাই" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "You find a professor who agrees to take you, and NGSF pays you. This lets you choose the topic and the city.",
      bn: "তুমি এমন একজন অধ্যাপক খুঁজে নেবে যিনি তোমাকে নিতে রাজি, আর ভাতা দেবে NGSF। তাই বিষয় আর শহর দুটোই নিজে বাছতে পারবে।"
    },
    todo: {
      en: ["Do life science research in a professor's lab at another institute.", "Or do computational biology from home.", "On-site interns also get their train fare back."],
      bn: ["অন্য কোনো প্রতিষ্ঠানে অধ্যাপকের ল্যাবে জীববিজ্ঞানের গবেষণা করা।", "অথবা বাড়ি থেকে কম্পিউটেশনাল বায়োলজির কাজ করা।", "ল্যাবে গিয়ে কাজ করলে ট্রেন ভাড়াও ফেরত পাওয়া যায়।"]
    },
    who: {
      en: ["2nd or 3rd-year students of a four-year degree at an Indian institute. A 2nd-year B.Tech student fits.", "The professor must work at a different institute from yours.", "The professor should have been faculty for at least 3 years and have at least 3 papers as the lead author.", "You cannot get this money if another programme is already paying you, or if the lab charges you a fee."],
      bn: ["ভারতীয় প্রতিষ্ঠানে চার বছরের ডিগ্রির দ্বিতীয় বা তৃতীয় বর্ষের পড়ুয়া। B.Tech দ্বিতীয় বর্ষ হলে চলবে।", "অধ্যাপককে তোমার কলেজের বাইরের কোনো প্রতিষ্ঠানের হতে হবে।", "অধ্যাপকের অন্তত ৩ বছর পড়ানোর অভিজ্ঞতা আর প্রধান লেখক হিসেবে অন্তত ৩টি গবেষণাপত্র থাকা উচিত।", "অন্য কোনো প্রোগ্রাম ভাতা দিলে, বা ল্যাব ফি নিলে, এই টাকা পাওয়া যাবে না।"]
    },
    apply: {
      en: ["List 15 to 20 professors whose work you like.", "Write to each one separately. The email kit has a draft.", "Once one says yes, fill in the NGSF form with their acceptance.", "Apply early, because forms are read as they come in. Interviews are in April and results before 30 April."],
      bn: ["যাঁদের কাজ তোমার ভালো লাগে, এমন ১৫ থেকে ২০ জন অধ্যাপকের তালিকা করো।", "প্রত্যেককে আলাদা করে লেখো। ইমেল কিটে খসড়া আছে।", "কেউ রাজি হলে তাঁর সম্মতিপত্রসহ NGSF ফর্ম পূরণ করো।", "আগেভাগে আবেদন করো, কারণ ফর্ম যেমন আসে তেমনই দেখা হয়। ইন্টারভিউ এপ্রিলে, ফল ৩০ এপ্রিলের আগে।"]
    },
    unsure: {
      en: ["NGSF does not find a professor for you. Start writing in January, because replies take weeks.", "The form closes at “12:00 midnight on March 30”. To be safe, submit by 29 March.", "Remote interns can be at most 20% of those chosen."],
      bn: ["NGSF তোমার জন্য অধ্যাপক খুঁজে দেয় না। উত্তর আসতে কয়েক সপ্তাহ লাগে, তাই জানুয়ারি থেকেই লেখা শুরু করো।", "ফর্ম বন্ধ হবে “৩০ মার্চ রাত ১২টায়”। নিরাপদ থাকতে ২৯ মার্চের মধ্যে জমা দাও।", "যারা সুযোগ পাবে, তাদের সর্বোচ্চ ২০% বাড়ি থেকে কাজ করতে পারবে।"]
    },
    docs: ["cv", "acceptance", "marks"],
    rules: {},
    verified: true,
    link: "https://ngsf.in/ngs-internship-program/",
    sources: ["https://ngsf.in/ngs-internship-program/appguidelines/"]
  },
  {
    id: "enveda",
    kind: "expected",
    opens: "2026-12-29",
    closes: "2027-02-20",
    fit: "ask",
    paid: false, abroad: false, remote: false,
    places: ["Hyderabad"],
    name: { en: "Enveda research intern, biology", bn: "Enveda রিসার্চ ইন্টার্ন, বায়োলজি" },
    host: { en: "Enveda, a biotech company that looks for medicines in plants", bn: "Enveda, উদ্ভিদ থেকে ওষুধ খোঁজে এমন একটি বায়োটেক কোম্পানি" },
    city: { en: "Hyderabad", bn: "হায়দ্রাবাদ" },
    pay: { en: "Not stated, ask first", bn: "জানানো হয়নি, আগে জিজ্ঞেস করো" },
    length: { en: "6 weeks, at the office", bn: "৬ সপ্তাহ, অফিসে গিয়ে" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "Use Python and machine learning on biology data at a biotech company. A good match only if you already know some coding.",
      bn: "একটি বায়োটেক কোম্পানিতে জীববিজ্ঞানের তথ্য নিয়ে Python ও মেশিন লার্নিং দিয়ে কাজ। আগে থেকে কিছুটা কোডিং জানলে তবেই ভালো মিল।"
    },
    todo: {
      en: ["Clean and study biology data sets on a computer.", "Try machine learning on questions from early drug research.", "Write down your methods and present your results to the team."],
      bn: ["কম্পিউটারে জীববিজ্ঞানের তথ্য গুছিয়ে বিশ্লেষণ করা।", "ওষুধ গবেষণার শুরুর দিকের প্রশ্নে মেশিন লার্নিং ব্যবহার করে দেখা।", "কাজের পদ্ধতি লিখে রাখা আর দলের সামনে ফলাফল তুলে ধরা।"]
    },
    who: {
      en: ["Students doing a B.Tech in Biotechnology, or who finished one recently.", "You need to know Python, machine learning and basic biology."],
      bn: ["B.Tech বায়োটেকনোলজির পড়ুয়া, অথবা সদ্য পাশ করেছে এমন কেউ।", "Python, মেশিন লার্নিং ও সাধারণ জীববিজ্ঞান জানা দরকার।"]
    },
    apply: {
      en: ["Open Enveda's job page and look for “Research Intern, Biology” in Hyderabad.", "Ask if 2nd-year students can apply, when it starts and if it is paid.", "Apply soon. Companies often close a post once it is filled."],
      bn: ["Enveda-র চাকরির পাতা খুলে হায়দ্রাবাদের “Research Intern, Biology” খোঁজো।", "দ্বিতীয় বর্ষের পড়ুয়ারা পারবে কি না, কবে শুরু আর ভাতা আছে কি না, জিজ্ঞেস করো।", "তাড়াতাড়ি আবেদন করো। লোক পেয়ে গেলে কোম্পানি প্রায়ই আগেই পদ বন্ধ করে দেয়।"]
    },
    unsure: {
      en: ["The last date of 20 February comes from one job website only.", "We could not open Enveda's own notice. Check that the post is still there.", "The start date is not given, so it may clash with your classes."],
      bn: ["শেষ তারিখ ২০ ফেব্রুয়ারি, এই তথ্য শুধু একটি চাকরির ওয়েবসাইটের।", "Enveda-র নিজের বিজ্ঞপ্তি আমরা খুলে দেখতে পারিনি। পদটি এখনও আছে কি না দেখে নাও।", "কবে শুরু, তা জানানো হয়নি, তাই ক্লাসের সঙ্গে সময় মিলে যেতে পারে।"]
    },
    docs: ["cv", "letter"],
    rules: {},
    link: "https://jobs.lever.co/enveda",
    sources: ["https://www.biotecnika.org/2026/12/enveda-research-internship-hyderabad/", "https://syronza.com/jobs/col-0f988980f77c"]
  },
  {
    id: "weizmann",
    kind: "dated",
    closes: "2027-01-20",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Kupcinet-Getz summer programme", bn: "কুপচিনেট-গেটস সামার প্রোগ্রাম" },
    host: { en: "Weizmann Institute of Science, Israel", bn: "ভাইজমান ইনস্টিটিউট অফ সায়েন্স, ইজরায়েল" },
    city: { en: "Rehovot, Israel", bn: "রেহোভোট, ইজরায়েল" },
    pay: { en: "US$1,100 in total (2026)", bn: "মোট ১,১০০ মার্কিন ডলার (২০২৬)" },
    length: { en: "8 weeks, 15 June to 10 August 2027", bn: "৮ সপ্তাহ, ১৫ জুন থেকে ১০ আগস্ট ২০২৭" },
    fee: { en: "Not known", bn: "জানা নেই" },
    summary: {
      en: "Summer research at a well-known science institute in Israel. You can apply after finishing your first year, but you need very high marks.",
      bn: "ইজরায়েলের একটি নামী বিজ্ঞান প্রতিষ্ঠানে গ্রীষ্মের গবেষণা। প্রথম বর্ষ শেষ হলেই আবেদন করা যায়, তবে নম্বর খুব বেশি লাগে।"
    },
    todo: {
      en: ["Join a research group and work on a science project over the summer."],
      bn: ["একটি গবেষকদলে যোগ দিয়ে গ্রীষ্মজুড়ে বিজ্ঞানের একটি প্রকল্পে কাজ করা।"]
    },
    who: {
      en: ["Students of science, maths or computer science who have finished their first year.", "A GPA of 3.6 out of 4, or equal to that."],
      bn: ["বিজ্ঞান, গণিত বা কম্পিউটার সায়েন্সের পড়ুয়া, যাদের প্রথম বর্ষ শেষ হয়েছে।", "৪-এর মধ্যে ৩.৬ GPA, বা তার সমান নম্বর।"]
    },
    apply: {
      en: ["Fill in the form on the official page. Submit by 18 January to be safe.", "Ask a teacher for a recommendation now. You need at least one.", "Read the Indian government's travel advice for Israel and talk to your family first."],
      bn: ["অফিসিয়াল পাতার ফর্ম পূরণ করো। নিরাপদ থাকতে ১৮ জানুয়ারির মধ্যে জমা দাও।", "এখনই একজন শিক্ষককে সুপারিশের কথা বলো। অন্তত একটি লাগবে।", "ইজরায়েল যাওয়া নিয়ে ভারত সরকারের পরামর্শ পড়ো, আগে বাড়িতে কথা বলো।"]
    },
    unsure: {
      en: ["Two Weizmann websites give 20 January as the last date, but one other website says 15 January. Check the date on the form.", "Some websites give slightly different programme dates, 16 June to 12 August.", "The pay and rules here are from the 2026 programme.", "Some websites say housing is free and up to US$400 of the flight is paid. Check this on the official page."],
      bn: ["ভাইজমানের দুটি ওয়েবসাইটে শেষ তারিখ ২০ জানুয়ারি, তবে অন্য একটি ওয়েবসাইটে ১৫ জানুয়ারি। ফর্মে তারিখটা মিলিয়ে নাও।", "কিছু ওয়েবসাইটে প্রোগ্রামের তারিখ একটু আলাদা, ১৬ জুন থেকে ১২ আগস্ট।", "এখানকার ভাতা ও নিয়ম ২০২৬-এর প্রোগ্রামের।", "কিছু ওয়েবসাইট বলছে থাকা বিনামূল্যে আর বিমান ভাড়ার ৪০০ ডলার পর্যন্ত দেওয়া হয়। অফিসিয়াল পাতায় মিলিয়ে নাও।"]
    },
    docs: ["cv", "marks", "statement", "recommendation", "passport"],
    rules: {},
    link: "https://info.weizmann.ac.il/en/kupcinet-getz-international/",
    sources: ["https://info.weizmann.ac.il/en/research-opportunities", "https://www.weizmann.org.uk/education/summer-science-schools/kupcinet-getz-international-summer-science-school", "https://simplytk.com/research-internships"]
  },
  {
    id: "nitrourkela",
    kind: "expected",
    opens: "2027-02-15",
    closes: "2027-03-16",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Rourkela"],
    name: { en: "NIT Rourkela Summer Internship", bn: "NIT রাউরকেলা সামার ইন্টার্নশিপ" },
    host: { en: "National Institute of Technology Rourkela", bn: "ন্যাশনাল ইনস্টিটিউট অফ টেকনোলজি রাউরকেলা" },
    city: { en: "Rourkela, Odisha", bn: "রাউরকেলা, ওড়িশা" },
    pay: { en: "No pay (2026)", bn: "ভাতা নেই (২০২৬)" },
    length: { en: "About 2 months, mid-May to mid-July", bn: "প্রায় ২ মাস, মে-র মাঝামাঝি থেকে জুলাইয়ের মাঝামাঝি" },
    fee: { en: "Hostel and food about ₹7,500 a month", bn: "হোস্টেল ও খাবার মাসে প্রায় ₹৭,৫০০" },
    summary: {
      en: "A summer project at a national engineering institute, with Life Science on the list. Last year B.Tech students could join once they had sat their 4th-semester exams.",
      bn: "একটি জাতীয় ইঞ্জিনিয়ারিং প্রতিষ্ঠানে গ্রীষ্মের প্রকল্প, তালিকায় লাইফ সায়েন্সও আছে। গত বছর চতুর্থ সেমেস্টারের পরীক্ষা দিলেই B.Tech পড়ুয়ারা যোগ দিতে পারত।"
    },
    todo: {
      en: ["Work on a project with a professor in the Life Science department.", "Stay for the whole period. Bring your own bedding if you live in the hostel."],
      bn: ["লাইফ সায়েন্স বিভাগের একজন অধ্যাপকের সঙ্গে প্রকল্পে কাজ করা।", "পুরো সময় থাকা। হোস্টেলে থাকলে বিছানাপত্র নিজে নিয়ে যেতে হবে।"]
    },
    who: {
      en: ["Last year: B.Tech students of other colleges who had sat at least the 4th-semester exam.", "Last year: a good academic record. No exact marks were given."],
      bn: ["গত বছর: অন্য কলেজের B.Tech পড়ুয়া, যারা অন্তত চতুর্থ সেমেস্টারের পরীক্ষা দিয়েছে।", "গত বছর: ভালো ফল দরকার ছিল। নির্দিষ্ট নম্বর লেখা ছিল না।"]
    },
    apply: {
      en: ["Check the official page from the middle of February.", "Keep the marksheets of all your finished semesters ready to upload.", "Apply online, and ask for a hostel place early. They go to whoever asks first."],
      bn: ["ফেব্রুয়ারির মাঝামাঝি থেকে অফিসিয়াল পাতা দেখো।", "শেষ হওয়া সব সেমেস্টারের মার্কশিট আপলোডের জন্য তৈরি রাখো।", "অনলাইনে আবেদন করো, হোস্টেলের জায়গাও আগেভাগে চেয়ে রাখো। যে আগে চায়, সে আগে পায়।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "We do not know when the form opened last year. The last date was 16 March.", "The internship starts in mid-May. Ask if that is fine when your 4th-semester exams end later."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "গত বছর ফর্ম কবে খুলেছিল, জানা নেই। শেষ তারিখ ছিল ১৬ মার্চ।", "ইন্টার্নশিপ শুরু মে-র মাঝামাঝি। তোমার চতুর্থ সেমেস্টারের পরীক্ষা তার পরে শেষ হলে চলবে কি না, জিজ্ঞেস করো।"]
    },
    docs: ["marks", "cv"],
    rules: {},
    link: "https://eapplication.nitrkl.ac.in/internship/",
    sources: ["https://www.masaischool.com/blog/nit-summer-internship-2027/"]
  },
  {
    id: "iitdharwad",
    kind: "expected",
    opens: "2027-03-30",
    closes: "2027-04-12",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Dharwad"],
    name: { en: "IIT Dharwad Summer Internship", bn: "IIT ধারওয়াড় সামার ইন্টার্নশিপ" },
    host: { en: "Indian Institute of Technology Dharwad", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ টেকনোলজি ধারওয়াড়" },
    city: { en: "Dharwad, Karnataka", bn: "ধারওয়াড়, কর্ণাটক" },
    pay: { en: "No pay and no travel money (2026)", bn: "ভাতা বা যাতায়াত খরচ নেই (২০২৬)" },
    length: { en: "1 to 2 months, mid-May to mid-July", bn: "১ থেকে ২ মাস, মে-র মাঝামাঝি থেকে জুলাইয়ের মাঝামাঝি" },
    fee: { en: "Not clear, ask", bn: "স্পষ্ট নয়, জিজ্ঞেস করো" },
    summary: {
      en: "A summer project with an IIT professor, open to bachelor's students of any college. Last year's biology topics included the brain, blood vessels and cancer.",
      bn: "একজন IIT অধ্যাপকের সঙ্গে গ্রীষ্মের প্রকল্প, যেকোনো কলেজের স্নাতক পড়ুয়াদের জন্য খোলা। গত বছর জীববিজ্ঞানের বিষয়ের মধ্যে ছিল মস্তিষ্ক, রক্তনালি ও ক্যানসার।"
    },
    todo: {
      en: ["Choose the Biosciences and Bioengineering department and a professor in the form.", "Work on that professor's research project for at least one month."],
      bn: ["ফর্মে বায়োসায়েন্সেস ও বায়োইঞ্জিনিয়ারিং বিভাগ আর একজন অধ্যাপক বেছে নেওয়া।", "সেই অধ্যাপকের গবেষণা প্রকল্পে অন্তত এক মাস কাজ করা।"]
    },
    who: {
      en: ["Last year: bachelor's and master's students of recognised Indian colleges. We found no year-of-study limit.", "Last year: CGPA 6.5 or 65% in your latest finished semester."],
      bn: ["গত বছর: স্বীকৃত ভারতীয় কলেজের স্নাতক ও স্নাতকোত্তরের পড়ুয়া। কোন বর্ষ লাগবে, এমন কোনো শর্ত চোখে পড়েনি।", "গত বছর: শেষ হওয়া সর্বশেষ সেমেস্টারে CGPA ৬.৫ বা ৬৫%।"]
    },
    apply: {
      en: ["Get a bonafide certificate with your principal's signature and seal in March.", "Look for the form at the end of March. Last year it was open for only two weeks.", "Fill in every part. Incomplete forms were not considered."],
      bn: ["মার্চেই অধ্যক্ষের সই ও সিলসহ বোনাফাইড সার্টিফিকেট নিয়ে রাখো।", "মার্চের শেষে ফর্ম খোঁজো। গত বছর মাত্র দুই সপ্তাহ খোলা ছিল।", "ফর্মের সব অংশ পূরণ করো। অসম্পূর্ণ ফর্ম দেখা হয়নি।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "We could not confirm hostel and food costs. Ask before you apply.", "Many people apply: more than 10,000 in 2025.", "It started on 11 May last year. Ask if you can join after your exams."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "থাকা-খাওয়ার খরচ আমরা নিশ্চিত করতে পারিনি। আবেদনের আগে জিজ্ঞেস করো।", "অনেকে আবেদন করে: ২০২৫-এ ১০,০০০-এরও বেশি।", "গত বছর শুরু হয়েছিল ১১ মে। পরীক্ষার পরে যোগ দেওয়া যাবে কি না, জিজ্ঞেস করো।"]
    },
    docs: ["photo", "cv", "marks", "bonafide"],
    rules: { sem: 65 },
    link: "https://www.iitdh.ac.in/academic-internship",
    sources: ["https://www.iitdh.ac.in/sites/default/files/2026-04/Web%20Page_Summer%20Internship%202026.pdf"]
  },
  {
    id: "johninnes",
    kind: "dated",
    closes: "2027-01-15",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "John Innes Centre Summer School", bn: "জন ইনেস সেন্টার সামার স্কুল" },
    host: { en: "John Innes Centre, United Kingdom", bn: "জন ইনেস সেন্টার, যুক্তরাজ্য" },
    city: { en: "Norwich, United Kingdom", bn: "নরউইচ, যুক্তরাজ্য" },
    pay: { en: "Living money and housing. Flights may not be fully paid", bn: "থাকা ও খরচের টাকা আছে। বিমান ভাড়া পুরোটা না-ও মিলতে পারে" },
    length: { en: "8 weeks, 28 June to 20 August 2027", bn: "৮ সপ্তাহ, ২৮ জুন থেকে ২০ আগস্ট ২০২৭" },
    fee: { en: "None, according to one website", bn: "একটি ওয়েবসাইট অনুযায়ী লাগে না" },
    summary: {
      en: "Eight weeks of plant and microbe research at a famous UK institute. It is meant for students in the middle years of a degree, so moving from 2nd to 3rd year fits.",
      bn: "যুক্তরাজ্যের এক বিখ্যাত প্রতিষ্ঠানে আট সপ্তাহ উদ্ভিদ ও জীবাণু নিয়ে গবেষণা। ডিগ্রির মাঝের বছরের পড়ুয়াদের জন্য, তাই দ্বিতীয় থেকে তৃতীয় বর্ষে ওঠার সময়টা মানানসই।"
    },
    todo: {
      en: ["Do a research project in a lab at the institute.", "Stay for the full eight weeks."],
      bn: ["প্রতিষ্ঠানের একটি ল্যাবে গবেষণা প্রকল্প করা।", "পুরো আট সপ্তাহ থাকা।"]
    },
    who: {
      en: ["Students registered on a degree course.", "Not in your first or final year.", "Free for all eight weeks, from 28 June."],
      bn: ["কোনো ডিগ্রি কোর্সে ভর্তি থাকা পড়ুয়া।", "প্রথম বা শেষ বর্ষে থাকলে চলবে না।", "২৮ জুন থেকে পুরো আট সপ্তাহ ফাঁকা থাকতে হবে।"]
    },
    apply: {
      en: ["Ask a teacher now if they will be your referee. They get an email and must reply by 25 January.", "Choose three projects and write everything in the online form. Extra papers are not accepted.", "Submit by 14 January to be safe. The form closes at midnight UK time on 15 January.", "Results are expected by 8 March."],
      bn: ["এখনই একজন শিক্ষককে রেফারি হতে বলো। তিনি ইমেল পাবেন, ২৫ জানুয়ারির মধ্যে উত্তর দিতে হবে।", "তিনটি প্রকল্প বেছে নিয়ে সব তথ্য অনলাইন ফর্মেই লেখো। আলাদা কাগজ নেওয়া হয় না।", "নিরাপদ থাকতে ১৪ জানুয়ারির মধ্যে জমা দাও। ফর্ম বন্ধ হবে ১৫ জানুয়ারি যুক্তরাজ্যের সময় মধ্যরাতে।", "ফল জানা যাবে ৮ মার্চের মধ্যে।"]
    },
    unsure: {
      en: ["The amount for 2027 is not given. An older page said £250 a week and free housing.", "An older page said students from outside Europe could get back half of the travel cost, up to £500. Ask if this still applies.", "You will need a passport and a UK visa. Ask who pays the visa fee."],
      bn: ["২০২৭-এর টাকার পরিমাণ লেখা নেই। পুরোনো একটি পাতায় সপ্তাহে £২৫০ ও বিনামূল্যে থাকার কথা ছিল।", "পুরোনো একটি পাতায় ছিল, ইউরোপের বাইরের পড়ুয়ারা যাতায়াত খরচের অর্ধেক, সর্বোচ্চ £৫০০ ফেরত পেতে পারে। এখনও তা আছে কি না, জিজ্ঞেস করো।", "পাসপোর্ট ও যুক্তরাজ্যের ভিসা লাগবে। ভিসার ফি কে দেবে, জিজ্ঞেস করো।"]
    },
    docs: ["marks", "recommendation", "passport"],
    rules: {},
    link: "https://jic.ac.uk/training-careers/summer-schools/international-undergraduate/",
    sources: ["https://jic.ac.uk/training-careers/summer-schools/international-undergraduate/international-undergraduate-summer-school-faqs/", "https://opportunities.jic.ac.uk/summerprogramme/FAQs.htm"]
  },
  {
    id: "stowers",
    kind: "dated",
    closes: "2027-01-16",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Stowers Summer Scholars", bn: "স্টাওয়ার্স সামার স্কলার্স" },
    host: { en: "Stowers Institute for Medical Research, USA", bn: "স্টাওয়ার্স ইনস্টিটিউট ফর মেডিক্যাল রিসার্চ, আমেরিকা" },
    city: { en: "Kansas City, USA", bn: "ক্যানসাস সিটি, আমেরিকা" },
    pay: { en: "$5,000, plus housing and travel between your college and Kansas City", bn: "$৫,০০০, সঙ্গে থাকা এবং কলেজ থেকে ক্যানসাস সিটি যাতায়াত" },
    length: { en: "8 weeks, 7 June to 30 July 2027", bn: "৮ সপ্তাহ, ৭ জুন থেকে ৩০ জুলাই ২০২৭" },
    fee: { en: "No fee to take part", bn: "যোগ দিতে কোনো ফি নেই" },
    summary: {
      en: "Paid biology research at a well-known American institute. Students from other countries can apply after one full year of college. Very competitive.",
      bn: "আমেরিকার এক নামী প্রতিষ্ঠানে ভাতাসহ জীববিজ্ঞান গবেষণা। কলেজের পুরো এক বছর শেষ হলে অন্য দেশের পড়ুয়ারাও আবেদন করতে পারে। প্রতিযোগিতা খুব বেশি।"
    },
    todo: {
      en: ["Work full time in a research lab for eight weeks."],
      bn: ["আট সপ্তাহ একটি গবেষণা ল্যাবে পুরো সময় কাজ করা।"]
    },
    who: {
      en: ["At least one year of a bachelor's degree finished.", "Aged 18 or over, studying biology, engineering or a similar subject.", "Free for the whole programme. A shorter stay is not allowed."],
      bn: ["স্নাতক স্তরের অন্তত এক বছর শেষ হতে হবে।", "বয়স ১৮ বা তার বেশি, বিষয় জীববিজ্ঞান, ইঞ্জিনিয়ারিং বা এর কাছাকাছি কিছু।", "পুরো সময় ফাঁকা থাকতে হবে। কম দিন থাকা যায় না।"]
    },
    apply: {
      en: ["Check that your 4th-semester exams end before 7 June.", "Ask your teachers for recommendation letters today. The letters must also arrive by the last date.", "Leave several days for the form. It has long written answers.", "Submit by 16 January, 11:59 pm US Eastern time. That is 10:29 am on 17 January in India."],
      bn: ["দেখে নাও তোমার চতুর্থ সেমেস্টারের পরীক্ষা ৭ জুনের আগে শেষ হবে কি না।", "আজই শিক্ষকদের কাছে সুপারিশপত্র চাও। চিঠিও শেষ তারিখের মধ্যে পৌঁছতে হবে।", "ফর্মের জন্য কয়েক দিন হাতে রাখো। লম্বা লিখিত উত্তর দিতে হয়।", "আমেরিকার পূর্বাঞ্চলের সময় ১৬ জানুয়ারি রাত ১১:৫৯-এর মধ্যে জমা দাও। ভারতে তখন ১৭ জানুয়ারি সকাল ১০:২৯।"]
    },
    unsure: {
      en: ["The institute says it pays for travel between your college and Kansas City. Ask if that covers the full flight from India.", "You will need a passport and a US visa. The institute says it helps chosen students with the visa."],
      bn: ["প্রতিষ্ঠান বলছে, কলেজ থেকে ক্যানসাস সিটি যাতায়াতের খরচ তারা দেয়। ভারত থেকে পুরো বিমান ভাড়া এর মধ্যে পড়ে কি না, জিজ্ঞেস করো।", "পাসপোর্ট ও আমেরিকার ভিসা লাগবে। প্রতিষ্ঠান বলছে, নির্বাচিত পড়ুয়াদের ভিসার কাজে সাহায্য করে।"]
    },
    docs: ["marks", "recommendation", "cv", "passport"],
    rules: {},
    link: "https://www.stowers.org/gradschool/summer-scholars",
    sources: ["https://www.stowers.org/gradschool/summer-scholars-faq", "https://www.biotecnika.com/stowers-summer-scholars-2027/"]
  },
  {
    id: "rockefeller",
    kind: "dated",
    closes: "2027-02-01",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Rockefeller University SURF", bn: "রকফেলার ইউনিভার্সিটি SURF" },
    host: { en: "The Rockefeller University, USA", bn: "দ্য রকফেলার ইউনিভার্সিটি, আমেরিকা" },
    city: { en: "New York, USA", bn: "নিউ ইয়র্ক, আমেরিকা" },
    pay: { en: "$6,500 and free housing", bn: "$৬,৫০০ ও বিনামূল্যে থাকা" },
    length: { en: "10 weeks, 7 June to 13 August 2027", bn: "১০ সপ্তাহ, ৭ জুন থেকে ১৩ আগস্ট ২০২৭" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "Ten weeks of paid research at one of the world's best biology universities. 2nd and 3rd-year students from any country can apply, but only about 25 of 700 get in.",
      bn: "বিশ্বের সেরা জীববিজ্ঞান বিশ্ববিদ্যালয়গুলোর একটিতে দশ সপ্তাহ ভাতাসহ গবেষণা। যেকোনো দেশের দ্বিতীয় ও তৃতীয় বর্ষের পড়ুয়া আবেদন করতে পারে, তবে ৭০০ জনে সুযোগ পায় প্রায় ২৫ জন।"
    },
    todo: {
      en: ["Work on a research project in a Rockefeller lab."],
      bn: ["রকফেলারের একটি ল্যাবে গবেষণা প্রকল্পে কাজ করা।"]
    },
    who: {
      en: ["In 2nd or 3rd year of college when you apply.", "Students from other countries can apply."],
      bn: ["আবেদনের সময় কলেজের দ্বিতীয় বা তৃতীয় বর্ষে থাকতে হবে।", "অন্য দেশের পড়ুয়ারাও আবেদন করতে পারে।"]
    },
    apply: {
      en: ["Check that your 4th-semester exams end before 7 June.", "Ask two teachers for recommendation letters now.", "Write a personal statement of up to two pages.", "Submit by 31 January to be safe. The last date is 1 February in the USA.", "Results are expected by mid-March."],
      bn: ["দেখে নাও তোমার চতুর্থ সেমেস্টারের পরীক্ষা ৭ জুনের আগে শেষ হবে কি না।", "এখনই দুজন শিক্ষকের কাছে সুপারিশপত্র চাও।", "সর্বোচ্চ দুই পাতার একটি ব্যক্তিগত বিবৃতি লেখো।", "নিরাপদ থাকতে ৩১ জানুয়ারির মধ্যে জমা দাও। আমেরিকায় শেষ তারিখ ১ ফেব্রুয়ারি।", "ফল জানা যাবে মার্চের মাঝামাঝি।"]
    },
    unsure: {
      en: ["We found nothing about flights. Ask if you must pay for them.", "You will need a passport and a US visa. Ask what help they give."],
      bn: ["বিমান ভাড়া নিয়ে কিছু পাওয়া যায়নি। নিজেকে দিতে হবে কি না, জিজ্ঞেস করো।", "পাসপোর্ট ও আমেরিকার ভিসা লাগবে। কী সাহায্য পাওয়া যায়, জিজ্ঞেস করো।"]
    },
    docs: ["marks", "recommendation", "statement", "cv", "passport"],
    rules: {},
    link: "https://www.rockefeller.edu/education-and-training/surf/",
    sources: ["https://www.rockefeller.edu/education-and-training/surf/application-information/"]
  },
  {
    id: "sainsbury",
    kind: "dated",
    opens: "2027-01-15",
    closes: "2027-03-31",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Sainsbury Laboratory summer research", bn: "সেইন্সবেরি ল্যাবরেটরি সামার রিসার্চ" },
    host: { en: "Sainsbury Laboratory, University of Cambridge, UK", bn: "সেইন্সবেরি ল্যাবরেটরি, কেমব্রিজ বিশ্ববিদ্যালয়, ব্রিটেন" },
    city: { en: "Cambridge, UK", bn: "কেমব্রিজ, ব্রিটেন" },
    pay: { en: "Living-cost support, amount not given", bn: "থাকা-খাওয়ার খরচে সাহায্য, পরিমাণ জানানো হয়নি" },
    length: { en: "Not given", bn: "জানানো হয়নি" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "A summer plant biology project at Cambridge. The lab welcomes students from other universities, but ask about visas and flights before you apply.",
      bn: "কেমব্রিজে গ্রীষ্মে উদ্ভিদ জীববিজ্ঞানের প্রকল্প। ল্যাবটি অন্য বিশ্ববিদ্যালয়ের পড়ুয়াদেরও নেয়, তবে আবেদনের আগে ভিসা ও বিমান ভাড়ার কথা জিজ্ঞেস করো।"
    },
    todo: {
      en: ["Work on a research project in the lab. You have to be there in person."],
      bn: ["ল্যাবে একটি গবেষণা প্রকল্পে কাজ করা। সশরীরে থাকতে হবে।"]
    },
    who: {
      en: ["Studying for your first bachelor's degree in a related science subject.", "Not in your final year.", "A strong record of good marks."],
      bn: ["সংশ্লিষ্ট বিজ্ঞান বিষয়ে প্রথম স্নাতক ডিগ্রির পড়ুয়া।", "শেষ বর্ষের পড়ুয়া হলে চলবে না।", "বরাবর ভালো নম্বর।"]
    },
    apply: {
      en: ["Email the lab and ask if students from India can get the support and a visa.", "Write a 500-word cover letter about why you want to do plant research.", "Apply online between 15 January and 31 March. Results come by 30 April."],
      bn: ["ল্যাবকে ইমেল করে জেনে নাও, ভারতের পড়ুয়ারা আর্থিক সাহায্য ও ভিসা পাবে কি না।", "কেন উদ্ভিদ নিয়ে গবেষণা করতে চাও, তা নিয়ে ৫০০ শব্দের কভার লেটার লেখো।", "১৫ জানুয়ারি থেকে ৩১ মার্চের মধ্যে অনলাইনে আবেদন করো। ফল জানা যাবে ৩০ এপ্রিলের মধ্যে।"]
    },
    unsure: {
      en: ["The page does not say how much money you get or how many weeks it lasts.", "It does not clearly say if students from outside the UK can apply.", "We found nothing about flights or visa help."],
      bn: ["কত টাকা পাওয়া যায় আর কত সপ্তাহ চলে, পাতায় লেখা নেই।", "ব্রিটেনের বাইরের পড়ুয়ারা আবেদন করতে পারে কি না, স্পষ্ট লেখা নেই।", "বিমান ভাড়া বা ভিসার সাহায্য নিয়ে কিছু পাওয়া যায়নি।"]
    },
    docs: ["letter", "marks", "cv", "passport"],
    rules: {},
    link: "https://www.slcu.cam.ac.uk/careers/undergraduates/summer-research-projects",
    sources: ["https://www.slcu.cam.ac.uk/careers/undergraduates/undergraduate-summer-research-placements"]
  },
  {
    id: "dresden",
    kind: "dated",
    closes: "2027-01-12",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Max Planck Dresden research internship", bn: "ম্যাক্স প্ল্যাঙ্ক ড্রেসডেন রিসার্চ ইন্টার্নশিপ" },
    host: { en: "Max Planck research school (IMPRS) and partners, Dresden, Germany", bn: "ম্যাক্স প্ল্যাঙ্ক রিসার্চ স্কুল (IMPRS) ও সহযোগীরা, ড্রেসডেন, জার্মানি" },
    city: { en: "Dresden, Germany", bn: "ড্রেসডেন, জার্মানি" },
    pay: { en: "About €1,000 a month", bn: "মাসে প্রায় €১,০০০" },
    length: { en: "About 3 months, in summer 2027", bn: "প্রায় ৩ মাস, ২০২৭-এর গ্রীষ্মে" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "Paid lab research in Germany for strong students from any university outside Dresden. You can apply if your 4th semester ends before it starts. Very competitive.",
      bn: "ড্রেসডেনের বাইরের যেকোনো বিশ্ববিদ্যালয়ের ভালো পড়ুয়াদের জন্য জার্মানিতে ভাতাসহ ল্যাবের গবেষণা। শুরুর আগে চতুর্থ সেমেস্টার শেষ হলে আবেদন করা যায়। প্রতিযোগিতা খুব বেশি।"
    },
    todo: {
      en: ["Work on a research project with a group in Dresden.", "Agree the exact dates with your group. They can be flexible."],
      bn: ["ড্রেসডেনের একটি গবেষকদলের সঙ্গে প্রকল্পে কাজ করা।", "দলের সঙ্গে কথা বলে সঠিক তারিখ ঠিক করা। তারিখ কিছুটা বদলানো যায়।"]
    },
    who: {
      en: ["Bachelor's students must finish at least four semesters before the internship starts.", "You must stay enrolled at your college for the whole internship.", "Very good marks and strong English."],
      bn: ["স্নাতক পড়ুয়াদের ইন্টার্নশিপ শুরুর আগে অন্তত চারটি সেমেস্টার শেষ করতে হবে।", "পুরো সময় নিজের কলেজে ভর্তি থাকতে হবে।", "খুব ভালো নম্বর ও ভালো ইংরেজি।"]
    },
    apply: {
      en: ["Open the online form now and read the project list.", "Write about your studies, your interests and what you want to learn.", "Put the projects you like in order.", "Submit by 11 January to be safe. The form closes on 12 January at 3 pm in Germany, which is 7:30 pm in India.", "If chosen, you get a video interview between 22 February and 5 March."],
      bn: ["এখনই অনলাইন ফর্ম খুলে প্রকল্পের তালিকা পড়ো।", "তোমার পড়াশোনা, আগ্রহ আর কী শিখতে চাও, তা লেখো।", "পছন্দের প্রকল্পগুলো পরপর সাজাও।", "নিরাপদ থাকতে ১১ জানুয়ারির মধ্যে জমা দাও। ফর্ম বন্ধ হবে ১২ জানুয়ারি জার্মানির বেলা ৩টেয়, ভারতে তখন সন্ধ্যা ৭:৩০।", "বাছাই হলে ২২ ফেব্রুয়ারি থেকে ৫ মার্চের মধ্যে ভিডিও ইন্টারভিউ হবে।"]
    },
    unsure: {
      en: ["Three months may be longer than your summer break. Ask if a shorter stay is possible.", "They say they help with travel, visa and housing, but not how much they pay. Ask first.", "We could not confirm if recommendation letters are needed. Check the form early."],
      bn: ["তিন মাস তোমার গ্রীষ্মের ছুটির চেয়ে বেশি হতে পারে। কম দিন থাকা যায় কি না জিজ্ঞেস করো।", "তারা যাতায়াত, ভিসা ও থাকার ব্যাপারে সাহায্য করে বলছে, তবে কত টাকা দেয় তা লেখা নেই। আগে জিজ্ঞেস করো।", "সুপারিশপত্র লাগবে কি না, নিশ্চিত হওয়া যায়নি। আগেভাগে ফর্মটা দেখে নাও।"]
    },
    docs: ["cv", "marks", "statement", "passport"],
    rules: {},
    link: "https://imprs.mpi-cbg.de/3768/Internships",
    sources: ["https://dipp.cmcb.tu-dresden.de/ausschreibung?0=&amp=&call=internships-2027", "https://www.biotecnika.com/imprs-dresden-internship-2027/"]
  },
  {
    id: "smtb",
    kind: "dated",
    closes: "2027-01-15",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "SMTB life sciences summer grant", bn: "SMTB লাইফ সায়েন্সেস সামার গ্রান্ট" },
    host: { en: "School of Molecular and Theoretical Biology, for a lab you find", bn: "স্কুল অফ মলিকিউলার অ্যান্ড থিওরেটিক্যাল বায়োলজি, ল্যাব তোমার পছন্দের" },
    city: { en: "Any country, wherever your lab is", bn: "যে দেশে তোমার ল্যাব, সেখানে" },
    pay: { en: "Return flight and living costs. Amount not given", bn: "যাতায়াতের বিমান ভাড়া ও থাকা-খাওয়ার খরচ। পরিমাণ লেখা নেই" },
    length: { en: "6 weeks to 3 months, in summer 2027", bn: "৬ সপ্তাহ থেকে ৩ মাস, ২০২৭-এর গ্রীষ্মে" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "Money for a summer of research in a biology lab anywhere in the world. You must find the lab yourself, and it must say yes before 15 January.",
      bn: "পৃথিবীর যেকোনো জায়গার জীববিজ্ঞান ল্যাবে এক গ্রীষ্ম গবেষণার খরচ। ল্যাব নিজেকেই খুঁজতে হবে, আর ১৫ জানুয়ারির আগে তাদের রাজি হতে হবে।"
    },
    todo: {
      en: ["Do a life sciences research project in the lab that agreed to take you."],
      bn: ["যে ল্যাব রাজি হয়েছে, সেখানে জীববিজ্ঞানের একটি গবেষণা প্রকল্প করা।"]
    },
    who: {
      en: ["Bachelor's or master's students who have not been admitted to a PhD.", "You need a host lab before you apply.", "One application only, for one lab."],
      bn: ["স্নাতক বা স্নাতকোত্তর পড়ুয়া, যারা এখনও PhD-তে ভর্তি হয়নি।", "আবেদনের আগেই একটি ল্যাব ঠিক করতে হবে।", "একটিই আবেদন, একটি ল্যাবের জন্য।"]
    },
    apply: {
      en: ["Email labs today. Say who you are, why their work interests you, and that this grant could pay your costs.", "Ask the lab that says yes to email its confirmation straight to the programme, with your dates and a line saying it will help with your visa.", "Write your research plan and why you want to go.", "Fill in the form and add your CV in English.", "Submit by 14 January to be safe. It closes at 23:59 UTC on 15 January, which is 5:29 am on 16 January in India.", "Results come by mid-April."],
      bn: ["আজই ল্যাবগুলোকে ইমেল করো। তুমি কে, তাদের কাজ কেন ভালো লাগে, আর এই গ্রান্ট তোমার খরচ দিতে পারে, তা লেখো।", "যে ল্যাব রাজি হবে, তাকে বলো সরাসরি প্রোগ্রামকে ইমেলে সম্মতি জানাতে। তাতে তোমার তারিখ আর ভিসায় সাহায্যের কথা থাকবে।", "গবেষণার পরিকল্পনা আর কেন যেতে চাও, তা লেখো।", "ফর্ম পূরণ করে ইংরেজিতে লেখা CV যোগ করো।", "নিরাপদ থাকতে ১৪ জানুয়ারির মধ্যে জমা দাও। বন্ধ হবে ১৫ জানুয়ারি ২৩:৫৯ UTC-তে, ভারতে তখন ১৬ জানুয়ারি ভোর ৫:২৯।", "ফল জানা যাবে এপ্রিলের মাঝামাঝির মধ্যে।"]
    },
    unsure: {
      en: ["We found no rule about country, but India is not named either. Email them to check.", "The amount for living costs is not given.", "We could not confirm if your lab can be in India."],
      bn: ["কোন দেশের পড়ুয়া চলবে, তেমন কোনো নিয়ম পাইনি, তবে ভারতের নামও লেখা নেই। ইমেল করে জেনে নাও।", "থাকা-খাওয়ার জন্য কত টাকা, তা লেখা নেই।", "ল্যাব ভারতে হতে পারে কি না, নিশ্চিত হওয়া যায়নি।"]
    },
    docs: ["acceptance", "statement", "cv", "passport"],
    rules: {},
    link: "https://molbioschool.org/en/school/news/summer-internships-2027/",
    sources: ["https://molbioschool.org/en/alumni/scholarship/"]
  },
  {
    id: "aalto",
    kind: "dated",
    opens: "2027-01-07",
    closes: "2027-01-31",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Aalto University summer research, Finland", bn: "আলটো ইউনিভার্সিটি সামার রিসার্চ, ফিনল্যান্ড" },
    host: { en: "Aalto University Science Institute (AScI), Finland", bn: "আলটো ইউনিভার্সিটি সায়েন্স ইনস্টিটিউট (AScI), ফিনল্যান্ড" },
    city: { en: "Espoo and Helsinki, Finland", bn: "এসপো ও হেলসিঙ্কি, ফিনল্যান্ড" },
    pay: { en: "Salary from €2,000 a month, plus €800 for travel", bn: "মাসে €২,০০০ থেকে বেতন, সঙ্গে যাতায়াতের জন্য €৮০০" },
    length: { en: "About 12 weeks, June to August", bn: "প্রায় ১২ সপ্তাহ, জুন থেকে আগস্ট" },
    fee: { en: "None mentioned", bn: "কোনো ফি-র উল্লেখ নেই" },
    summary: {
      en: "A well-paid summer job as a research assistant in Finland, open to students worldwide from 2nd year. Most projects are physics, computing or materials, so few suit biotechnology.",
      bn: "ফিনল্যান্ডে গবেষণা সহকারীর ভালো বেতনের গ্রীষ্মকালীন কাজ, দ্বিতীয় বর্ষ থেকে সব দেশের পড়ুয়াদের জন্য। বেশিরভাগ প্রকল্প পদার্থবিদ্যা, কম্পিউটার বা উপাদান নিয়ে, তাই বায়োটেকনোলজির উপযোগী প্রকল্প কম।"
    },
    todo: {
      en: ["Work full time on one research project on campus.", "One 2027 project that takes bachelor's students grows fungus threads (mycelium) to make new materials."],
      bn: ["ক্যাম্পাসে একটি গবেষণা প্রকল্পে পুরো সময় কাজ করা।", "২০২৭-এর একটি প্রকল্পে স্নাতক পড়ুয়া নেয়, সেখানে ছত্রাকের সুতো (মাইসেলিয়াম) দিয়ে নতুন উপাদান তৈরি হয়।"]
    },
    who: {
      en: ["Students in at least their 2nd year, from any country.", "Very good marks and excellent English.", "Your studies should suit the project you pick."],
      bn: ["অন্তত দ্বিতীয় বর্ষের পড়ুয়া, যেকোনো দেশের।", "খুব ভালো নম্বর ও খুব ভালো ইংরেজি।", "যে প্রকল্প বাছবে, তোমার পড়াশোনা তার সঙ্গে মানানসই হতে হবে।"]
    },
    apply: {
      en: ["Read the 2027 project list now. Each project says if bachelor's students can apply.", "Pick one to three projects.", "Ask a teacher for a recommendation letter now.", "Read the How to Apply page for the papers you must attach.", "The form opens on 7 January. Submit by 30 January to be safe. It closes at 3:29 am on 1 February in India.", "Interviews are in February, and results come in March."],
      bn: ["এখনই ২০২৭-এর প্রকল্পের তালিকা পড়ো। স্নাতক পড়ুয়া চলবে কি না, প্রতিটিতে লেখা আছে।", "এক থেকে তিনটি প্রকল্প বাছো।", "এখনই একজন শিক্ষকের কাছে সুপারিশপত্র চাও।", "কোন কোন কাগজ লাগবে, তা How to Apply পাতায় পড়ে নাও।", "ফর্ম খুলবে ৭ জানুয়ারি। নিরাপদ থাকতে ৩০ জানুয়ারির মধ্যে জমা দাও। ভারতের সময়ে বন্ধ হবে ১ ফেব্রুয়ারি ভোর ৩:২৯।", "ইন্টারভিউ ফেব্রুয়ারিতে, ফল মার্চে।"]
    },
    unsure: {
      en: ["We could not read the whole project list, so we do not know how many projects suit biotechnology.", "It runs until August, so it may clash with your 5th semester.", "They help you look for low-cost student housing, but you seem to pay for it yourself."],
      bn: ["প্রকল্পের পুরো তালিকা আমরা পড়তে পারিনি, তাই বায়োটেকনোলজির উপযোগী কতগুলো আছে জানি না।", "এটি আগস্ট পর্যন্ত চলে, তাই পঞ্চম সেমেস্টারের সঙ্গে মিলে যেতে পারে।", "কম খরচের স্টুডেন্ট হাউজিং খুঁজতে তারা সাহায্য করে, তবে খরচ সম্ভবত নিজেকেই দিতে হবে।"]
    },
    docs: ["cv", "marks", "recommendation", "statement", "passport"],
    rules: {},
    link: "https://www.aalto.fi/en/aalto-university-science-institute-asci/aalto-university-science-institute-international-summer-research-programme",
    sources: ["https://www.aalto.fi/sites/default/files/2026-12/AScI_summer_research_project_list_2027.pdf", "https://iiserconnect.com/aalto-asci-summer-research-programme-2027/"]
  },
  {
    id: "tezpur",
    kind: "expected",
    opens: "2027-04-01",
    closes: "2027-04-30",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Tezpur"],
    name: { en: "Tezpur University Summer Internship", bn: "তেজপুর বিশ্ববিদ্যালয় সামার ইন্টার্নশিপ" },
    host: { en: "Tezpur University, a central university", bn: "তেজপুর বিশ্ববিদ্যালয়, একটি কেন্দ্রীয় বিশ্ববিদ্যালয়" },
    city: { en: "Tezpur, Assam", bn: "তেজপুর, আসাম" },
    pay: { en: "None mentioned, and there is a fee", bn: "ভাতার উল্লেখ নেই, উল্টে ফি আছে" },
    length: { en: "30 to 45 days, June to July", bn: "৩০ থেকে ৪৫ দিন, জুন থেকে জুলাই" },
    fee: { en: "₹5,000 (2026)", bn: "₹৫,০০০ (২০২৬)" },
    summary: {
      en: "A short summer project in Assam, with molecular biology and biotechnology on the list. Last year it had no rule about year of study, but you pay a fee.",
      bn: "আসামে গ্রীষ্মের একটি ছোট প্রকল্প, তালিকায় মলিকিউলার বায়োলজি ও বায়োটেকনোলজি আছে। গত বছর কোন বর্ষ তার কোনো নিয়ম ছিল না, তবে ফি দিতে হয়।"
    },
    todo: {
      en: ["Work with a professor on a topic such as bioinformatics or plant chemicals.", "Write a detailed report at the end to get your certificate."],
      bn: ["বায়োইনফরমেটিক্স বা উদ্ভিদের রাসায়নিকের মতো বিষয়ে একজন অধ্যাপকের সঙ্গে কাজ করা।", "সার্টিফিকেট পেতে শেষে একটি বিস্তারিত রিপোর্ট লেখা।"]
    },
    who: {
      en: ["Last year: bachelor's and master's students."],
      bn: ["গত বছর: স্নাতক ও স্নাতকোত্তরের পড়ুয়া।"]
    },
    apply: {
      en: ["Check the Tezpur University notices in April.", "Choose a topic under Molecular Biology and Biotechnology.", "Fill in the online form. Ask internship@tezu.ernet.in about a hostel room."],
      bn: ["এপ্রিলে তেজপুর বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি দেখো।", "মলিকিউলার বায়োলজি ও বায়োটেকনোলজির একটি বিষয় বেছে নাও।", "অনলাইন ফর্ম পূরণ করো। হোস্টেলের ব্যাপারে internship@tezu.ernet.in-এ জিজ্ঞেস করো।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "Last year's exact opening day is not known. The last date was 30 April.", "The notice does not say if interns get a hostel room."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "গত বছর ঠিক কবে ফর্ম খুলেছিল, জানা নেই। শেষ তারিখ ছিল ৩০ এপ্রিল।", "ইন্টার্নরা হোস্টেল পাবে কি না, বিজ্ঞপ্তিতে লেখা নেই।"]
    },
    docs: ["cv", "marks"],
    rules: {},
    link: "https://www.tezu.ernet.in",
    sources: ["https://www.tezu.ernet.in/notice/2026/April/ntc-SIP2026.pdf"]
  },
  {
    id: "iiserpune",
    kind: "expected",
    opens: "2027-02-02",
    closes: "2027-02-20",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Pune"],
    name: { en: "IISER Pune Summer Student Programme", bn: "IISER পুণে সামার স্টুডেন্ট প্রোগ্রাম" },
    host: { en: "Indian Institute of Science Education and Research", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ সায়েন্স এডুকেশন অ্যান্ড রিসার্চ" },
    city: { en: "Pune", bn: "পুণে" },
    pay: { en: "No pay, free hostel (2026)", bn: "ভাতা নেই, হোস্টেল বিনামূল্যে (২০২৬)" },
    length: { en: "4 to 8 weeks, May to July", bn: "৪ থেকে ৮ সপ্তাহ, মে থেকে জুলাই" },
    fee: { en: "Not announced", bn: "এখনও জানানো হয়নি" },
    summary: {
      en: "Pick up to two projects from a list and work on one at IISER Pune over the summer. Last year 2nd-year B.Tech students could apply.",
      bn: "তালিকা থেকে সর্বোচ্চ দুটি প্রকল্প বেছে গ্রীষ্মে IISER পুণেতে একটিতে কাজ করার সুযোগ। গত বছর B.Tech দ্বিতীয় বর্ষের পড়ুয়ারা আবেদন করতে পেরেছিল।"
    },
    todo: {
      en: ["Work on a short project with an IISER Pune research group.", "Pay for your own travel and food. The hostel was free last year."],
      bn: ["IISER পুণের কোনো গবেষকদলের সঙ্গে ছোট একটি প্রকল্পে কাজ করা।", "যাতায়াত ও খাবারের খরচ নিজের। গত বছর হোস্টেল বিনামূল্যে ছিল।"]
    },
    who: {
      en: ["Last year: 2nd, 3rd or 4th-year BSc, BTech or BE students from other colleges.", "Last year: at least 60% marks overall."],
      bn: ["গত বছর: অন্য কলেজের BSc, BTech বা BE-র দ্বিতীয়, তৃতীয় বা চতুর্থ বর্ষের পড়ুয়া।", "গত বছর: মোট অন্তত ৬০% নম্বর।"]
    },
    apply: {
      en: ["Check the IISER Pune website from the start of February.", "Read the project list and choose at most two.", "Fill in the online form. Last year it was open for under three weeks."],
      bn: ["ফেব্রুয়ারির শুরু থেকে IISER পুণের ওয়েবসাইট দেখতে থাকো।", "প্রকল্পের তালিকা পড়ে সর্বোচ্চ দুটি বেছে নাও।", "অনলাইন ফর্ম পূরণ করো। গত বছর ফর্ম তিন সপ্তাহেরও কম খোলা ছিল।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।"]
    },
    docs: ["cv", "marks", "statement"],
    rules: { sem: 60 },
    link: "https://www.iiserpune.ac.in",
    sources: ["https://govtinternship.com/iiser-pune-summer-internship/"]
  },
  {
    id: "iitgn",
    kind: "expected",
    opens: "2027-02-16",
    closes: "2027-03-05",
    fit: "ask",
    paid: true, abroad: false, remote: false,
    places: ["Gandhinagar"],
    name: { en: "IIT Gandhinagar SRIP", bn: "IIT গান্ধীনগর SRIP" },
    host: { en: "Summer Research Internship Program", bn: "সামার রিসার্চ ইন্টার্নশিপ প্রোগ্রাম" },
    city: { en: "Gandhinagar", bn: "গান্ধীনগর" },
    pay: { en: "About ₹2,000 a week (last year)", bn: "সপ্তাহে প্রায় ₹২,০০০ (গত বছর)" },
    length: { en: "About 10 weeks, May to July", bn: "প্রায় ১০ সপ্তাহ, মে থেকে জুলাই" },
    fee: { en: "Not announced", bn: "এখনও জানানো হয়নি" },
    summary: {
      en: "A paid summer of research at an IIT. Look for biology or bioengineering projects in the list when it opens.",
      bn: "একটি IIT-তে ভাতাসহ গ্রীষ্মকালীন গবেষণা। চালু হলে তালিকায় বায়োলজি বা বায়োইঞ্জিনিয়ারিংয়ের প্রকল্প খুঁজে দেখো।"
    },
    todo: {
      en: ["Work on a professor's research project on campus.", "The best interns may be considered for an award."],
      bn: ["ক্যাম্পাসে থেকে একজন অধ্যাপকের গবেষণা প্রকল্পে কাজ করা।", "সেরা ইন্টার্নদের পুরস্কারের জন্য বিবেচনা করা হতে পারে।"]
    },
    who: {
      en: ["Bachelor's and master's students from Indian institutions.", "Guides suggest 2nd-year B.Tech students can apply, but they do not agree on the exact rule."],
      bn: ["ভারতীয় প্রতিষ্ঠানের স্নাতক ও স্নাতকোত্তর পড়ুয়া।", "বিভিন্ন গাইড অনুযায়ী B.Tech দ্বিতীয় বর্ষ আবেদন করতে পারে, তবে সঠিক নিয়ম নিয়ে মতভেদ আছে।"]
    },
    apply: {
      en: ["Check the SRIP website from mid-February.", "Get your marksheets, statement of purpose and a recommendation letter ready before that.", "Apply on the SRIP portal."],
      bn: ["ফেব্রুয়ারির মাঝামাঝি থেকে SRIP ওয়েবসাইট দেখতে থাকো।", "তার আগেই মার্কশিট, SOP আর সুপারিশপত্র তৈরি রাখো।", "SRIP পোর্টালে আবেদন করো।"]
    },
    unsure: {
      en: ["The 2027 dates, pay and rules are not announced yet."],
      bn: ["২০২৭-এর তারিখ, ভাতা ও নিয়ম এখনও জানানো হয়নি।"]
    },
    docs: ["marks", "recommendation", "statement"],
    rules: {},
    link: "https://srip.iitgn.ac.in",
    sources: ["https://atyant.in/guides/iit-gandhinagar-research-internship", "https://theglobalscholarship.org/internships/summer-research-internship-by-iit-gandhinagar"]
  },
  {
    id: "iithyd",
    kind: "expected",
    opens: "2027-02-20",
    closes: "2027-03-14",
    fit: "good",
    paid: true, abroad: false, remote: false,
    places: ["Hyderabad"],
    name: { en: "IIT Hyderabad SURE", bn: "IIT হায়দ্রাবাদ SURE" },
    host: { en: "Summer Undergraduate Research Exposure", bn: "সামার আন্ডারগ্র্যাজুয়েট রিসার্চ এক্সপোজার" },
    city: { en: "Hyderabad", bn: "হায়দ্রাবাদ" },
    pay: { en: "₹15,000 for 2 months (2026)", bn: "২ মাসে মোট ₹১৫,০০০ (২০২৬)" },
    length: { en: "1 to 2 months, May to July", bn: "১ থেকে ২ মাস, মে থেকে জুলাই" },
    fee: { en: "Not announced", bn: "এখনও জানানো হয়নি" },
    summary: {
      en: "A big programme for students from outside IIT Hyderabad. Last year it had 250 places, with 100 only for women.",
      bn: "IIT হায়দ্রাবাদের বাইরের পড়ুয়াদের জন্য বড় প্রোগ্রাম। গত বছর ২৫০টি আসন ছিল, তার ১০০টি শুধু মেয়েদের জন্য।"
    },
    todo: {
      en: ["Work on a research project with an IIT Hyderabad professor.", "Choose one month, one and a half months or two months.", "Hostel is provided. You pay for food."],
      bn: ["IIT হায়দ্রাবাদের একজন অধ্যাপকের সঙ্গে গবেষণা প্রকল্পে কাজ করা।", "এক মাস, দেড় মাস বা দুই মাস, যেকোনোটা বেছে নেওয়া।", "হোস্টেল দেওয়া হয়। খাবারের খরচ নিজের।"]
    },
    who: {
      en: ["Last year: 2nd or 3rd-year B.Tech students of any branch, from outside IIT Hyderabad.", "Last year: you had to be in the top 20% of your class."],
      bn: ["গত বছর: IIT হায়দ্রাবাদের বাইরের, যেকোনো শাখার B.Tech দ্বিতীয় বা তৃতীয় বর্ষের পড়ুয়া।", "গত বছর: ক্লাসের সেরা ২০%-এর মধ্যে থাকতে হত।"]
    },
    apply: {
      en: ["Check the IIT Hyderabad website every few days in February.", "Ask your department for proof of your class rank.", "Apply quickly. Last year the form was open for about two weeks."],
      bn: ["ফেব্রুয়ারিতে কয়েক দিন পরপর IIT হায়দ্রাবাদের ওয়েবসাইট দেখো।", "ক্লাসে তোমার র‍্যাঙ্কের প্রমাণপত্র বিভাগ থেকে নিয়ে রাখো।", "দ্রুত আবেদন করো। গত বছর ফর্ম প্রায় দুই সপ্তাহ খোলা ছিল।"]
    },
    unsure: {
      en: ["The 2027 call is not out. In the last four cycles it opened between 4 and 28 February."],
      bn: ["২০২৭-এর বিজ্ঞপ্তি বেরোয়নি। গত চারবার এটি ৪ থেকে ২৮ ফেব্রুয়ারির মধ্যে খুলেছিল।"]
    },
    docs: ["marks", "rank", "statement"],
    rules: { top20: true },
    link: "https://www.iith.ac.in",
    sources: ["https://news.careers360.com/iit-hyderabad-sure-internship-2026-apply-march-10-dates-fellowship-selection-eligibility-250-seats-women-iith-ac-in/amp", "https://www.iith.ac.in/news/2026/02/27/Summer-Undergraduate-Research-Exposure/"]
  },
  {
    id: "ncdc",
    kind: "expected",
    opens: "2027-05-01",
    closes: "2027-05-31",
    fit: "ask",
    paid: false, abroad: false, remote: false,
    places: ["Delhi"],
    name: { en: "NCDC internship", bn: "NCDC ইন্টার্নশিপ" },
    host: { en: "National Centre for Disease Control, Biochemistry division", bn: "ন্যাশনাল সেন্টার ফর ডিজিজ কন্ট্রোল, বায়োকেমিস্ট্রি বিভাগ" },
    city: { en: "Delhi", bn: "দিল্লি" },
    pay: { en: "No pay mentioned", bn: "ভাতার উল্লেখ নেই" },
    length: { en: "Up to 6 months, from 1 July", bn: "সর্বোচ্চ ৬ মাস, ১ জুলাই থেকে" },
    fee: { en: "₹500 by demand draft", bn: "₹৫০০, ডিমান্ড ড্রাফটে" },
    summary: {
      en: "See how a government lab tracks diseases. The Biochemistry division accepts B.Tech Biotechnology, but has only 2 places a year.",
      bn: "একটি সরকারি ল্যাব কীভাবে রোগের ওপর নজর রাখে, তা কাছ থেকে দেখার সুযোগ। বায়োকেমিস্ট্রি বিভাগ B.Tech বায়োটেকনোলজি নেয়, তবে বছরে আসন মাত্র ২টি।"
    },
    todo: {
      en: ["Train in the Biochemistry division of a national public health lab.", "The cycle starts on 1 July, so it may overlap with your 5th semester."],
      bn: ["দেশের জনস্বাস্থ্য ল্যাবের বায়োকেমিস্ট্রি বিভাগে প্রশিক্ষণ নেওয়া।", "শুরু ১ জুলাই, তাই পঞ্চম সেমেস্টারের ক্লাসের সঙ্গে সময় মিলে যেতে পারে।"]
    },
    who: {
      en: ["B.Tech Biotechnology is on the list, next to MSc, PhD and MPH.", "The page does not say if you must have finished the degree. Ask first."],
      bn: ["তালিকায় MSc, PhD ও MPH-এর পাশে B.Tech বায়োটেকনোলজিও আছে।", "ডিগ্রি শেষ হতে হবে কি না, পাতায় তা বলা নেই। আগে জিজ্ঞেস করে নাও।"]
    },
    apply: {
      en: ["Ask your college if you can miss classes from July.", "Look for the notice on the NCDC website in late April.", "Apply between 1 and 31 May."],
      bn: ["জুলাই থেকে ক্লাসে ছুটি পাওয়া যাবে কি না, কলেজে জিজ্ঞেস করো।", "এপ্রিলের শেষে NCDC-র ওয়েবসাইটে বিজ্ঞপ্তি খোঁজো।", "১ থেকে ৩১ মে-র মধ্যে আবেদন করো।"]
    },
    unsure: {
      en: ["The May window is NCDC's usual rule. The notice for July 2027 is not out yet."],
      bn: ["মে মাসে আবেদন নেওয়াই NCDC-র সাধারণ নিয়ম। জুলাই ২০২৭-এর বিজ্ঞপ্তি এখনও বেরোয়নি।"]
    },
    docs: ["cv", "marks", "noc", "draft"],
    rules: {},
    link: "https://ncdc.mohfw.gov.in/includes/Work_With_Us/internship.php",
    sources: ["https://www.biotecnika.org/2026/11/ncdc-internship-2026/"]
  },
  {
    id: "vbc",
    kind: "dated",
    closes: "2027-01-11",
    fit: "tough",
    paid: true, abroad: true, remote: false,
    places: ["abroad"],
    name: { en: "Vienna BioCenter Summer School", bn: "ভিয়েনা বায়োসেন্টার সামার স্কুল" },
    host: { en: "Vienna BioCenter, Austria", bn: "ভিয়েনা বায়োসেন্টার, অস্ট্রিয়া" },
    city: { en: "Vienna, Austria", bn: "ভিয়েনা, অস্ট্রিয়া" },
    pay: { en: "About €820 a month after tax, plus housing, travel and visa costs", bn: "কর বাদে মাসে প্রায় €৮২০, সঙ্গে থাকা, যাতায়াত ও ভিসার খরচ" },
    length: { en: "2 months, July and August", bn: "২ মাস, জুলাই ও আগস্ট" },
    fee: { en: "No application fee", bn: "আবেদনের ফি নেই" },
    summary: {
      en: "A funded summer of life science research in Vienna, open to every nationality. Very competitive, and you need some lab experience already.",
      bn: "ভিয়েনায় খরচসহ এক গ্রীষ্মের জীববিজ্ঞান গবেষণা, সব দেশের পড়ুয়ার জন্য খোলা। প্রতিযোগিতা খুব বেশি, আর আগে থেকে ল্যাবে কাজের অভিজ্ঞতা লাগবে।"
    },
    todo: {
      en: ["Do a research project in a Vienna BioCenter lab, 1 July to 31 August 2027."],
      bn: ["১ জুলাই থেকে ৩১ আগস্ট ২০২৭ পর্যন্ত ভিয়েনা বায়োসেন্টারের ল্যাবে একটি গবেষণা প্রকল্প করা।"]
    },
    who: {
      en: ["Two full years of university finished before 30 June 2027.", "At least three months of lab or research experience.", "Still enrolled in your course when the programme starts."],
      bn: ["৩০ জুন ২০২৭-এর আগে বিশ্ববিদ্যালয়ে পুরো দুই বছর শেষ হতে হবে।", "অন্তত তিন মাসের ল্যাব বা গবেষণার অভিজ্ঞতা।", "প্রোগ্রাম শুরুর সময়ও নিজের কোর্সে ভর্তি থাকতে হবে।"]
    },
    apply: {
      en: ["Check that your 4th semester ends before 30 June.", "Open the official page and choose the Open Program.", "Submit by 11 January, 11 pm Vienna time. That is 3:30 am on 12 January in India.", "Results are due by 1 March."],
      bn: ["দেখে নাও তোমার চতুর্থ সেমেস্টার ৩০ জুনের আগে শেষ হবে কি না।", "অফিসিয়াল পাতা খুলে Open Program বেছে নাও।", "ভিয়েনার সময় ১১ জানুয়ারি রাত ১১টার মধ্যে জমা দাও। ভারতে তখন ১২ জানুয়ারি ভোর ৩:৩০।", "ফল জানা যাবে ১ মার্চের মধ্যে।"]
    },
    unsure: {
      en: ["Whether college lab classes count as experience is not clear. Ask them.", "Travel money is paid back to you. It is usually given at the start of the programme, so you may have to buy the ticket first."],
      bn: ["কলেজের ল্যাব ক্লাস অভিজ্ঞতা হিসেবে ধরা হবে কি না, স্পষ্ট নয়। ওদের জিজ্ঞেস করো।", "যাতায়াতের টাকা পরে ফেরত দেওয়া হয়, সাধারণত প্রোগ্রামের শুরুতে। তাই টিকিট আগে নিজেকে কাটতে হতে পারে।"]
    },
    docs: ["cv", "marks", "statement", "recommendation", "passport"],
    rules: {},
    link: "https://training.vbc.ac.at/summer-school",
    sources: ["https://training.vbc.ac.at/summer-school/housing/benefits/", "https://natur.cuni.cz/en/faculty/foreign-affairs/summer-winter-schools/vienna-biocenter-summer-school-2027-open-program"]
  },
  {
    id: "spark",
    kind: "expected",
    opens: "2027-02-15",
    closes: "2027-03-08",
    fit: "tough",
    paid: true, abroad: false, remote: false,
    places: ["Roorkee"],
    name: { en: "IIT Roorkee SPARK internship", bn: "IIT রুরকি SPARK ইন্টার্নশিপ" },
    host: { en: "Indian Institute of Technology Roorkee", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ টেকনোলজি রুরকি" },
    city: { en: "Roorkee, Uttarakhand", bn: "রুরকি, উত্তরাখণ্ড" },
    pay: { en: "₹3,000 a week (2026)", bn: "সপ্তাহে ₹৩,০০০ (২০২৬)" },
    length: { en: "6 to 8 weeks, May to July", bn: "৬ থেকে ৮ সপ্তাহ, মে থেকে জুলাই" },
    fee: { en: "Not announced", bn: "এখনও জানানো হয়নি" },
    summary: {
      en: "Paid summer research at IIT Roorkee, with life science among the subjects. 2nd-year students can apply, but the grade needed is high.",
      bn: "IIT রুরকিতে ভাতাসহ গ্রীষ্মের গবেষণা, বিষয়ের মধ্যে জীববিজ্ঞানও আছে। দ্বিতীয় বর্ষের পড়ুয়ারা আবেদন করতে পারে, তবে গ্রেড অনেক বেশি লাগে।"
    },
    todo: {
      en: ["Work on a research project with an IIT Roorkee professor, on campus.", "Stay for the whole period. No leave was allowed last year."],
      bn: ["ক্যাম্পাসে থেকে IIT রুরকির অধ্যাপকের সঙ্গে গবেষণা প্রকল্পে কাজ করা।", "পুরো সময় থাকতে হবে। গত বছর কোনো ছুটি ছিল না।"]
    },
    who: {
      en: ["Last year: at least two semesters finished, and at least one still left after the summer.", "Last year: CGPA above 8.5 for most colleges, and above 8.0 for NITs and IISERs."],
      bn: ["গত বছর: অন্তত দুটি সেমেস্টার শেষ, আর গ্রীষ্মের পরেও অন্তত একটি বাকি থাকতে হবে।", "গত বছর: বেশিরভাগ কলেজের জন্য CGPA ৮.৫-এর বেশি, NIT ও IISER-এর জন্য ৮.০-এর বেশি।"]
    },
    apply: {
      en: ["Check your CGPA first.", "Watch the SPARK website from the start of February.", "Apply online as soon as the form opens."],
      bn: ["আগে নিজের CGPA দেখে নাও।", "ফেব্রুয়ারির শুরু থেকে SPARK-এর ওয়েবসাইট দেখতে থাকো।", "ফর্ম খুললেই অনলাইনে আবেদন করো।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "Last year's exact opening date is not clear. The last date was 8 March."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "গত বছর ঠিক কবে ফর্ম খুলেছিল, স্পষ্ট নয়। শেষ তারিখ ছিল ৮ মার্চ।"]
    },
    docs: ["cv", "marks", "statement"],
    rules: {},
    link: "https://spark.iitr.ac.in",
    sources: ["https://iitianvibes.com/blog/deadline-desk/iit-roorkee-iit-roorkee-spark-2027/", "https://www.biotecnika.org/2026/02/iit-roorkee-spark-2026/"]
  },
  {
    id: "niser",
    kind: "expected",
    opens: "2027-02-25",
    closes: "2027-04-10",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Bhubaneswar"],
    name: { en: "NISER Summer Internship Programme", bn: "NISER সামার ইন্টার্নশিপ প্রোগ্রাম" },
    host: { en: "National Institute of Science Education and Research", bn: "ন্যাশনাল ইনস্টিটিউট অফ সায়েন্স এডুকেশন অ্যান্ড রিসার্চ" },
    city: { en: "Bhubaneswar", bn: "ভুবনেশ্বর" },
    pay: { en: "Not stated, ask first", bn: "জানানো হয়নি, আগে জিজ্ঞেস করো" },
    length: { en: "2 months, mid-May to mid-July", bn: "২ মাস, মে-র মাঝামাঝি থেকে জুলাইয়ের মাঝামাঝি" },
    fee: { en: "Not announced", bn: "এখনও জানানো হয়নি" },
    summary: {
      en: "Two months in a biology lab at a national institute in Odisha. Last year it was open to biotechnology students, with no rule about year of study.",
      bn: "ওড়িশার একটি জাতীয় প্রতিষ্ঠানের জীববিজ্ঞান ল্যাবে দুই মাস। গত বছর বায়োটেকনোলজির পড়ুয়াদের জন্য খোলা ছিল, কোন বর্ষ তার কোনো নিয়ম ছিল না।"
    },
    todo: {
      en: ["Work on a project with a professor in the School of Biological Sciences."],
      bn: ["স্কুল অফ বায়োলজিক্যাল সায়েন্সেসের একজন অধ্যাপকের সঙ্গে প্রকল্পে কাজ করা।"]
    },
    who: {
      en: ["Last year: Indian students in a bachelor's or master's degree with biology or biotechnology as a main subject.", "You cannot have done this programme before."],
      bn: ["গত বছর: ভারতীয় পড়ুয়া, যাদের স্নাতক বা স্নাতকোত্তরে জীববিজ্ঞান বা বায়োটেকনোলজি প্রধান বিষয়।", "আগে এই প্রোগ্রাম করে থাকলে আবেদন করা যাবে না।"]
    },
    apply: {
      en: ["Look at the NISER website from late February.", "Read about the biology professors and note whose work you like. The professor makes the choice.", "Ask your teachers for recommendation letters. Last year they had to email them directly to NISER by the last date."],
      bn: ["ফেব্রুয়ারির শেষ থেকে NISER-এর ওয়েবসাইট দেখো।", "জীববিজ্ঞানের অধ্যাপকদের কাজ পড়ো, কার কাজ ভালো লাগে লিখে রাখো। অধ্যাপকই পড়ুয়া বেছে নেন।", "শিক্ষকদের সুপারিশপত্রের কথা বলো। গত বছর শেষ তারিখের মধ্যে তাঁদের সরাসরি NISER-কে ইমেল করতে হয়েছিল।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "We found nothing about pay, hostel or fees."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "ভাতা, হোস্টেল বা ফি নিয়ে কিছু পাওয়া যায়নি।"]
    },
    docs: ["cv", "marks", "statement", "recommendation"],
    rules: {},
    link: "https://www.niser.ac.in",
    sources: ["https://www.niser.ac.in/storage/notices/2026/academic/NSIP-2026.pdf", "https://www.biotecnika.org/2026/02/niser-summer-internship-2026-life-science-internship/"]
  },
  {
    id: "iiserbhopal",
    kind: "expected",
    opens: "2027-03-11",
    closes: "2027-03-29",
    fit: "good",
    paid: false, abroad: false, remote: false,
    places: ["Bhopal"],
    name: { en: "IISER Bhopal Summer Internship", bn: "IISER ভোপাল সামার ইন্টার্নশিপ" },
    host: { en: "Indian Institute of Science Education and Research", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ সায়েন্স এডুকেশন অ্যান্ড রিসার্চ" },
    city: { en: "Bhopal", bn: "ভোপাল" },
    pay: { en: "No pay, hostel costs extra (2026)", bn: "ভাতা নেই, হোস্টেলের খরচ আলাদা (২০২৬)" },
    length: { en: "4 to 8 weeks, May to July", bn: "৪ থেকে ৮ সপ্তাহ, মে থেকে জুলাই" },
    fee: { en: "Not announced", bn: "এখনও জানানো হয়নি" },
    summary: {
      en: "A short summer project at IISER Bhopal. Last year 2nd-year B.Tech students could apply for up to three projects.",
      bn: "IISER ভোপালে গ্রীষ্মের একটি ছোট প্রকল্প। গত বছর B.Tech দ্বিতীয় বর্ষের পড়ুয়ারা সর্বোচ্চ তিনটি প্রকল্পে আবেদন করতে পেরেছিল।"
    },
    todo: {
      en: ["Work on one project with an IISER Bhopal research group.", "Pay for your own hostel, food and travel."],
      bn: ["IISER ভোপালের গবেষকদলের সঙ্গে একটি প্রকল্পে কাজ করা।", "হোস্টেল, খাবার ও যাতায়াতের খরচ নিজের।"]
    },
    who: {
      en: ["Last year: 2nd, 3rd or 4th-year BSc, BTech, BE or BS students, and 1st-year master's students."],
      bn: ["গত বছর: BSc, BTech, BE বা BS-এর দ্বিতীয়, তৃতীয় বা চতুর্থ বর্ষ, আর স্নাতকোত্তরের প্রথম বর্ষের পড়ুয়া।"]
    },
    apply: {
      en: ["Check the IISER Bhopal website from the start of March.", "Choose up to three projects.", "Write your short write-up with care. Selection depends on it and on your marks."],
      bn: ["মার্চের শুরু থেকে IISER ভোপালের ওয়েবসাইট দেখো।", "সর্বোচ্চ তিনটি প্রকল্প বেছে নাও।", "ছোট লেখাটি যত্ন করে লেখো। বাছাই হয় সেটি আর তোমার নম্বর দেখে।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "The no-pay detail comes from one website. Check the notice."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "ভাতা না থাকার কথা একটি ওয়েবসাইট থেকে নেওয়া। বিজ্ঞপ্তি দেখে নিশ্চিত হও।"]
    },
    docs: ["cv", "marks", "statement"],
    rules: {},
    link: "https://www.iiserb.ac.in",
    sources: ["https://www.iiserb.ac.in/assets/all_upload/doaa/IISER_Bhopal_Summer_Internship.pdf", "https://www.biotecnika.org/2026/03/iiser-bhopal-summer-internship-programme-2026-apply-online/"]
  },
  {
    id: "iitdelhi",
    kind: "expected",
    opens: "2027-03-16",
    closes: "2027-04-03",
    fit: "tough",
    paid: true, abroad: false, remote: false,
    places: ["Delhi"],
    name: { en: "IIT Delhi Summer Research Fellowship", bn: "IIT দিল্লি সামার রিসার্চ ফেলোশিপ" },
    host: { en: "Indian Institute of Technology Delhi", bn: "ইন্ডিয়ান ইনস্টিটিউট অফ টেকনোলজি দিল্লি" },
    city: { en: "Delhi", bn: "দিল্লি" },
    pay: { en: "₹2,000 a week, hostel and food free (2026)", bn: "সপ্তাহে ₹২,০০০, থাকা-খাওয়া বিনামূল্যে (২০২৬)" },
    length: { en: "8 weeks, mid-May to mid-July", bn: "৮ সপ্তাহ, মে-র মাঝামাঝি থেকে জুলাইয়ের মাঝামাঝি" },
    fee: { en: "None last year", bn: "গত বছর লাগেনি" },
    summary: {
      en: "Paid research at IIT Delhi for toppers from other engineering colleges. You must be in the top ten of your branch.",
      bn: "অন্য ইঞ্জিনিয়ারিং কলেজের সেরা পড়ুয়াদের জন্য IIT দিল্লিতে ভাতাসহ গবেষণা। নিজের বিভাগে প্রথম দশের মধ্যে থাকতে হবে।"
    },
    todo: {
      en: ["Work on a research project with an IIT Delhi professor."],
      bn: ["IIT দিল্লির একজন অধ্যাপকের সঙ্গে গবেষণা প্রকল্পে কাজ করা।"]
    },
    who: {
      en: ["Last year: students of engineering colleges other than IIT Delhi.", "Last year: at least two years finished.", "Last year: rank in the top ten of your branch."],
      bn: ["গত বছর: IIT দিল্লি ছাড়া অন্য ইঞ্জিনিয়ারিং কলেজের পড়ুয়া।", "গত বছর: অন্তত দুই বছর শেষ হতে হবে।", "গত বছর: নিজের বিভাগে প্রথম দশের মধ্যে র‍্যাঙ্ক।"]
    },
    apply: {
      en: ["Ask your department for proof of your class rank.", "Look for the notice in mid-March.", "Apply online. Last year it was open for under three weeks."],
      bn: ["বিভাগ থেকে ক্লাস র‍্যাঙ্কের প্রমাণপত্র নাও।", "মার্চের মাঝামাঝি বিজ্ঞপ্তি খোঁজো।", "অনলাইনে আবেদন করো। গত বছর ফর্ম তিন সপ্তাহেরও কম খোলা ছিল।"]
    },
    unsure: {
      en: ["The 2027 programme is not announced yet. Everything here is from last year.", "You finish two years only when the 4th semester ends. Ask if that is in time."],
      bn: ["২০২৭-এর প্রোগ্রাম এখনও ঘোষণা হয়নি। এখানকার সব তথ্য গত বছরের।", "চতুর্থ সেমেস্টার শেষ হলে তবেই দুই বছর পূর্ণ হবে। সেটা চলবে কি না, জিজ্ঞেস করো।"]
    },
    docs: ["cv", "marks", "rank"],
    rules: {},
    link: "https://oldacademics.iitd.ac.in/srf/",
    sources: ["https://home.iitd.ac.in/show.php?amp=&id=837&in_sections=News"]
  }
];

/* City -> region, for the "Where" filter. Add a city here before using it in a listing. */
window.REGIONS = {
  east: { en: "East India", bn: "পূর্ব ভারত" },
  northeast: { en: "North-east India", bn: "উত্তর-পূর্ব ভারত" },
  north: { en: "North India", bn: "উত্তর ভারত" },
  central: { en: "Central India", bn: "মধ্য ভারত" },
  west: { en: "West India", bn: "পশ্চিম ভারত" },
  south: { en: "South India", bn: "দক্ষিণ ভারত" }
};
window.PLACES = {
  Kolkata: { r: "east", bn: "কলকাতা" },
  Rourkela: { r: "east", bn: "রাউরকেলা" },
  Bhubaneswar: { r: "east", bn: "ভুবনেশ্বর" },
  Tezpur: { r: "northeast", bn: "তেজপুর" },
  Guwahati: { r: "northeast", bn: "গুয়াহাটি" },
  Chandigarh: { r: "north", bn: "চণ্ডীগড়" },
  Delhi: { r: "north", bn: "দিল্লি" },
  Roorkee: { r: "north", bn: "রুরকি" },
  Lucknow: { r: "north", bn: "লখনউ" },
  Bhopal: { r: "central", bn: "ভোপাল" },
  Gandhinagar: { r: "west", bn: "গান্ধীনগর" },
  Mumbai: { r: "west", bn: "মুম্বই" },
  Pune: { r: "west", bn: "পুণে" },
  Dharwad: { r: "south", bn: "ধারওয়াড়" },
  Bengaluru: { r: "south", bn: "বেঙ্গালুরু" },
  Chennai: { r: "south", bn: "চেন্নাই" },
  Hyderabad: { r: "south", bn: "হায়দ্রাবাদ" },
  Thiruvananthapuram: { r: "south", bn: "তিরুবনন্তপুরম" }
};

/* May be possible this summer, but there are no fixed or known dates. */
window.WATCH = [
  { name: { en: "TEEP internships, Taiwan", bn: "TEEP ইন্টার্নশিপ, তাইওয়ান" }, link: "https://teep.studyintaiwan.org/", why: { en: "Short research internships at Taiwan's universities, backed by its Ministry of Education. Biotechnology is one of the fields. Each professor sets the pay, dates and year of study, and some want 3rd-year students. Pay is reported as NT$15,000 to 30,000 a month. You may have to pay for flights and your stay. The 2027 projects are expected online from about January, so check every week.", bn: "তাইওয়ানের বিশ্ববিদ্যালয়ে অল্প দিনের গবেষণা ইন্টার্নশিপ, সে দেশের শিক্ষা মন্ত্রকের সহায়তায়। বিষয়ের মধ্যে বায়োটেকনোলজিও আছে। ভাতা, তারিখ আর কোন বর্ষ চলবে, তা প্রতিটি অধ্যাপক নিজে ঠিক করেন, কেউ কেউ তৃতীয় বর্ষ চান। জানা গেছে ভাতা মাসে NT$১৫,০০০ থেকে ৩০,০০০। বিমান ভাড়া ও থাকার খরচ নিজেকে দিতে হতে পারে। ২০২৭-এর প্রকল্প জানুয়ারি নাগাদ অনলাইনে আসার কথা, তাই প্রতি সপ্তাহে দেখো।" } },
  { name: { en: "ATREE internships, Bengaluru", bn: "ATREE ইন্টার্নশিপ, বেঙ্গালুরু" }, link: "https://www.atree.org/internship/", why: { en: "Nature and conservation research for bachelor's students, for at least 8 weeks. Open all year. Usually no pay, but some projects give a small amount. Email a researcher there and copy internship@atree.org, with your CV, the form, a letter of purpose and a reference letter.", bn: "স্নাতক পড়ুয়াদের জন্য প্রকৃতি ও সংরক্ষণ নিয়ে গবেষণা, অন্তত ৮ সপ্তাহ। সারা বছর খোলা। সাধারণত ভাতা নেই, তবে কিছু প্রকল্পে অল্প টাকা দেয়। সেখানকার একজন গবেষককে ইমেল করো, কপি দাও internship@atree.org-তে। সঙ্গে CV, ফর্ম, উদ্দেশ্য জানিয়ে চিঠি আর একটি সুপারিশপত্র দাও।" } },
  { name: { en: "Guwahati Biotech Park internships, Assam", bn: "গুয়াহাটি বায়োটেক পার্ক ইন্টার্নশিপ, অসম" }, link: "https://www.guwahatibiotechpark.com/internship-project-dissertation/", why: { en: "Molecular biology, microbiology and lab instrument work for biotechnology students, from 2 weeks to 6 months. The winter session is closed, and the summer one is not announced yet. We could not find the fee or pay, so ask before you register.", bn: "বায়োটেকনোলজি পড়ুয়াদের জন্য মলিকিউলার বায়োলজি, মাইক্রোবায়োলজি ও ল্যাবের যন্ত্রের কাজ, ২ সপ্তাহ থেকে ৬ মাস। শীতের সেশন বন্ধ, গ্রীষ্মেরটা এখনও ঘোষণা হয়নি। ফি বা ভাতা কত জানা যায়নি, তাই নাম লেখানোর আগে জিজ্ঞেস করো।" } },
  { name: { en: "Microbiology Society Vacation Studentship (closes 10 February)", bn: "মাইক্রোবায়োলজি সোসাইটি ভ্যাকেশন স্টুডেন্টশিপ (শেষ তারিখ ১০ ফেব্রুয়ারি)" }, link: "https://microbiologysociety.org/grants-prizes/all-grants/vacation-studentships.html", why: { en: "A UK society pays £461 a week for 6 to 8 weeks of summer lab work. The lab can be in India, but you and the professor must be in the same country. The professor must already be a full member, and they apply for you. You need two years finished before it starts and must not be in your final year. Ask microbiology professors now if they are members.", bn: "ব্রিটেনের একটি সোসাইটি গ্রীষ্মে ৬ থেকে ৮ সপ্তাহ ল্যাবের কাজের জন্য সপ্তাহে £৪৬১ দেয়। ল্যাব ভারতেও হতে পারে, তবে তুমি আর অধ্যাপক একই দেশে থাকতে হবে। অধ্যাপককে আগে থেকেই পূর্ণ সদস্য হতে হবে, আবেদনও তিনিই করবেন। শুরুর আগে দুই বছর শেষ হতে হবে, আর শেষ বর্ষে থাকা চলবে না। মাইক্রোবায়োলজির অধ্যাপকদের এখনই জিজ্ঞেস করো তাঁরা সদস্য কি না।" } },
  { name: { en: "Biochemical Society research studentship (opens end of February)", bn: "বায়োকেমিক্যাল সোসাইটি রিসার্চ স্টুডেন্টশিপ (ফেব্রুয়ারির শেষে খোলে)" }, link: "https://www.biochemistry.org/grants-and-awards/grants-and-bursaries/summer-vacation-studentships/research-studentship", why: { en: "Pays for 4 to 6 weeks in a lab anywhere in the world, between July and September. Overseas students can apply. The last rate was £445 a week. The professor must have been a member for 6 to 12 months, and you apply together. Last year it closed on 6 April. The 2027 last date is not posted. July may clash with your classes.", bn: "জুলাই থেকে সেপ্টেম্বরের মধ্যে পৃথিবীর যেকোনো ল্যাবে ৪ থেকে ৬ সপ্তাহের খরচ দেয়। ব্রিটেনের বাইরের পড়ুয়ারাও আবেদন করতে পারে। গতবারের হার ছিল সপ্তাহে £৪৪৫। অধ্যাপককে ৬ থেকে ১২ মাস ধরে সদস্য হতে হবে, আবেদন দুজনে মিলে। গত বছর শেষ তারিখ ছিল ৬ এপ্রিল। ২০২৭-এর শেষ তারিখ জানানো হয়নি। জুলাইয়ে তোমার ক্লাসের সঙ্গে মিলে যেতে পারে।" } },
  { name: { en: "IISER Berhampur summer internship, Odisha", bn: "IISER বহরমপুর সামার ইন্টার্নশিপ, ওড়িশা" }, link: "https://www.iiserbpr.ac.in/all-forms/AA", why: { en: "Takes summer interns from other colleges. First email a professor there. Once they agree, send the external student form with your college's no-objection letter. No pay is given. The hostel was ₹1,750 a month plus food, and a room is not guaranteed. We found no last date or year-of-study rule, so ask the professor.", bn: "অন্য কলেজের পড়ুয়াদের গ্রীষ্মে ইন্টার্ন হিসেবে নেয়। আগে সেখানকার একজন অধ্যাপককে ইমেল করো। তিনি রাজি হলে কলেজের অনাপত্তি পত্রসহ বাইরের পড়ুয়াদের ফর্ম পাঠাও। ভাতা নেই। হস্টেল ছিল মাসে ₹১,৭৫০, খাওয়া আলাদা, আর ঘর পাওয়া নিশ্চিত নয়। শেষ তারিখ বা কোন বর্ষ চলবে, তা পাওয়া যায়নি, তাই অধ্যাপককে জিজ্ঞেস করো।" } },
  { name: { en: "IISER Kolkata Summer Research Programme, Mohanpur", bn: "IISER কলকাতা সামার রিসার্চ প্রোগ্রাম, মোহনপুর" }, link: "https://www.iiserkol.ac.in/~summer.research/", why: { en: "Two months of research at a top science institute near Kolkata. In 2025 the form was open from 28 February to 9 April, and B.Tech students could reportedly apply. It pays nothing, and the hostel costs extra. It reportedly did not run in 2026 and there is no 2027 notice yet, so check from late February.", bn: "কলকাতার কাছে একটি সেরা বিজ্ঞান প্রতিষ্ঠানে দুই মাসের গবেষণা। ২০২৫-এ ফর্ম খোলা ছিল ২৮ ফেব্রুয়ারি থেকে ৯ এপ্রিল, জানা গেছে B.Tech পড়ুয়ারাও আবেদন করতে পারত। ভাতা নেই, হস্টেলের খরচ আলাদা। জানা গেছে ২০২৬-এ এটি হয়নি, আর ২০২৭-এর বিজ্ঞপ্তি এখনও নেই, তাই ফেব্রুয়ারির শেষ থেকে দেখো।" } },
  { name: { en: "NIT Durgapur biotechnology training, West Bengal", bn: "NIT দুর্গাপুর বায়োটেকনোলজি প্রশিক্ষণ, পশ্চিমবঙ্গ" }, link: "https://nitdgp.ac.in/department/biotechnology", why: { en: "Lab training for students of other colleges. No pay: the fee was ₹3,000 a month, without food or stay. An older notice, from 2020, asked for 60% in every exam from Class 10 and said training must be a required part of your course. That form closed at the end of February. Email the department for the 2027 dates, fee and rules.", bn: "অন্য কলেজের পড়ুয়াদের জন্য ল্যাবের প্রশিক্ষণ। ভাতা নেই: ফি ছিল মাসে ₹৩,০০০, থাকা-খাওয়া বাদে। ২০২০-র পুরোনো বিজ্ঞপ্তিতে দশম শ্রেণি থেকে সব পরীক্ষায় ৬০% চাওয়া হয়েছিল, আর প্রশিক্ষণ কোর্সের বাধ্যতামূলক অংশ হতে হত। সেই ফর্ম ফেব্রুয়ারির শেষে বন্ধ হয়েছিল। ২০২৭-এর তারিখ, ফি ও নিয়ম জানতে বিভাগকে ইমেল করো।" } },
  { name: { en: "IIT Goa summer internship", bn: "IIT গোয়া সামার ইন্টার্নশিপ" }, link: "https://iitgoa.ac.in/summer-internships-2026-iit-goa/", why: { en: "For students of other colleges. In 2026 the form closed on 13 April, and the work ran from 16 May to 10 July. 23 places paid ₹5,000 a month. One of those projects was for B.Tech Biotechnology or Biology students with CGPA 7. The 2027 dates and projects are not out yet, so check in March.", bn: "অন্য কলেজের পড়ুয়াদের জন্য। ২০২৬-এ ফর্ম বন্ধ হয়েছিল ১৩ এপ্রিল, কাজ চলেছিল ১৬ মে থেকে ১০ জুলাই। ২৩টি আসনে মাসে ₹৫,০০০ ভাতা ছিল। তার একটি প্রকল্প ছিল CGPA ৭ পাওয়া B.Tech বায়োটেকনোলজি বা বায়োলজির পড়ুয়াদের জন্য। ২০২৭-এর তারিখ ও প্রকল্প এখনও জানানো হয়নি, তাই মার্চে দেখো।" } },
  { name: { en: "ICMR-NIRT, Chennai: 15-day internship", bn: "ICMR-NIRT, চেন্নাই: ১৫ দিনের ইন্টার্নশিপ" }, link: "https://www.nirt.res.in/internship", why: { en: "A government tuberculosis research institute. The form opens on 15 January, 15 April, 15 July and 15 October, for about 7 days, so check on the first day. The fee is ₹500 and no pay is mentioned. B.Tech Biotechnology is listed, but ask if 2nd-year students can apply. Your college must be a government or autonomous one, or set up by an Act of Parliament. Places change each time, and some departments have none.", bn: "সরকারি যক্ষ্মা গবেষণা প্রতিষ্ঠান। ফর্ম খোলে ১৫ জানুয়ারি, ১৫ এপ্রিল, ১৫ জুলাই ও ১৫ অক্টোবর, প্রায় ৭ দিনের জন্য, তাই প্রথম দিনেই দেখো। ফি ₹৫০০, ভাতার উল্লেখ নেই। তালিকায় B.Tech বায়োটেকনোলজি আছে, তবে দ্বিতীয় বর্ষ আবেদন করতে পারে কি না জিজ্ঞেস করো। কলেজটি সরকারি, স্বশাসিত বা সংসদের আইনে তৈরি হতে হবে। আসন প্রতিবার বদলায়, কোনো কোনো বিভাগে থাকেই না।" } },
  { name: { en: "Charpak Summer Training Scholarship, France", bn: "শারপাক সামার ট্রেনিং স্কলারশিপ, ফ্রান্স" }, link: "https://www.inde.campusfrance.org/france-excellence-charpak-summer-training-scholarship", why: { en: "For Indian bachelor's and master's students up to age 30. €700 a month for up to 2 months, and no student visa fee. Flights and housing are not reported as covered. Find a French lab that will invite you first, so start emailing now. The 2027 last date is not posted, and it may come early in the year.", bn: "৩০ বছর পর্যন্ত বয়সী ভারতীয় স্নাতক ও স্নাতকোত্তর পড়ুয়াদের জন্য। সর্বোচ্চ ২ মাস, মাসে €৭০০, স্টুডেন্ট ভিসার ফি লাগে না। যতদূর জানা গেছে, বিমান ভাড়া ও থাকার খরচ দেওয়া হয় না। আগে ফ্রান্সের কোনো ল্যাবের আমন্ত্রণ লাগবে, তাই এখনই ইমেল শুরু করো। ২০২৭-এর শেষ তারিখ জানানো হয়নি, বছরের শুরুতেই হতে পারে।" } },
  { name: { en: "IIT Indore summer internship, Madhya Pradesh", bn: "IIT ইন্দোর সামার ইন্টার্নশিপ, মধ্যপ্রদেশ" }, link: "https://www.iiti.ac.in", why: { en: "For bachelor's students of any recognised college. We found no year-of-study limit, but a first-division CGPA was reportedly needed. No pay: in 2026 it reportedly cost ₹3,000 a month, plus hostel and food. A professor must agree in writing before you apply. The 2026 form closed on 20 April.", bn: "স্বীকৃত যেকোনো কলেজের স্নাতক পড়ুয়াদের জন্য। কোন বর্ষ লাগবে, এমন শর্ত চোখে পড়েনি, তবে জানা গেছে প্রথম বিভাগের CGPA লাগে। ভাতা নেই: জানা গেছে, ২০২৬-এ মাসে ₹৩,০০০ ফি ছিল, সঙ্গে থাকা-খাওয়ার খরচ। আবেদনের আগে একজন অধ্যাপকের লিখিত সম্মতি লাগে। ২০২৬-এর ফর্ম বন্ধ হয়েছিল ২০ এপ্রিল।" } },
  { name: { en: "IISER Mohali Summer Research Program", bn: "IISER মোহালি সামার রিসার্চ প্রোগ্রাম" }, link: "https://www.iisermohali.ac.in/admission-news/summer-research-program", why: { en: "Mid-May to mid-July at a top science institute. In 2026 it took 2nd and 3rd-year B.Sc. students \"or equivalent\", so ask if B.Tech counts. The institute gives no pay. The form reportedly closed on 25 April.", bn: "একটি সেরা বিজ্ঞান প্রতিষ্ঠানে মে-র মাঝামাঝি থেকে জুলাইয়ের মাঝামাঝি। ২০২৬-এ দ্বিতীয় ও তৃতীয় বর্ষের B.Sc. \"বা সমতুল্য\" পড়ুয়া নিয়েছিল, তাই B.Tech চলবে কি না জিজ্ঞেস করো। প্রতিষ্ঠান ভাতা দেয় না। জানা গেছে, ফর্ম বন্ধ হয়েছিল ২৫ এপ্রিল।" } },
  { name: { en: "CSIR-CSMCRI, Bhavnagar, Gujarat", bn: "CSIR-CSMCRI, ভাবনগর, গুজরাট" }, link: "https://www.csmcri.res.in/internship-training-program", why: { en: "A government lab for salt and marine chemicals that takes students for at least two months. No pay: you pay ₹3,000 a month plus 18% GST, and find your own place to stay. You need a letter from your head of department. Ask if 2nd-year B.Tech students can join.", bn: "লবণ ও সামুদ্রিক রাসায়নিকের সরকারি গবেষণাগার, অন্তত দুই মাসের জন্য পড়ুয়া নেয়। ভাতা নেই: মাসে ₹৩,০০০ ও ১৮% GST দিতে হয়, থাকার ব্যবস্থাও নিজের। বিভাগীয় প্রধানের চিঠি লাগে। দ্বিতীয় বর্ষের B.Tech পড়ুয়ারা পারবে কি না, জিজ্ঞেস করো।" } },
  { name: { en: "NIT Calicut Summer Internship, Kerala", bn: "NIT কালিকট সামার ইন্টার্নশিপ, কেরালা" }, link: "https://placement.nitc.ac.in/sip", why: { en: "Takes 2nd-year B.Tech students of other colleges with CGPA 6.5 or 65%. In 2026 the form closed on 23 March, and two months cost about ₹5,900. Ask if biology projects are offered.", bn: "অন্য কলেজের দ্বিতীয় বর্ষের B.Tech পড়ুয়া নেয়, CGPA ৬.৫ বা ৬৫% লাগে। ২০২৬-এ ফর্ম বন্ধ হয়েছিল ২৩ মার্চ, দুই মাসের ফি ছিল প্রায় ₹৫,৯০০। জীববিজ্ঞানের প্রকল্প আছে কি না, জিজ্ঞেস করো।" } },
  { name: { en: "South Asian University, Delhi: biotechnology summer internship", bn: "সাউথ এশিয়ান ইউনিভার্সিটি, দিল্লি: বায়োটেকনোলজি সামার ইন্টার্নশিপ" }, link: "https://sau.int", why: { en: "In 2026 the form opened at the start of March. B.Tech students could reportedly apply. Ask about year of study, fees and dates.", bn: "২০২৬-এ মার্চের শুরুতে ফর্ম খুলেছিল। জানা গেছে, B.Tech পড়ুয়ারা আবেদন করতে পেরেছিল। কোন বর্ষ, ফি ও তারিখ জিজ্ঞেস করে নাও।" } },
  { name: { en: "CRG research internship, Barcelona", bn: "CRG রিসার্চ ইন্টার্নশিপ, বার্সেলোনা" }, link: "https://www.crg.eu", why: { en: "For bachelor's and master's students of any country. Reported pay is €700 a month for up to four months, plus a return flight. You write to a research group first, and your college must sign an agreement.", bn: "যেকোনো দেশের স্নাতক ও স্নাতকোত্তরের পড়ুয়াদের জন্য। জানা গেছে, সর্বোচ্চ চার মাস মাসে €৭০০ আর যাতায়াতের বিমান ভাড়া দেওয়া হয়। আগে কোনো গবেষকদলকে লিখতে হয়, আর কলেজকে একটি চুক্তিতে সই করতে হয়।" } },
  { name: { en: "IBAB, Bengaluru: bioinformatics projects", bn: "IBAB, বেঙ্গালুরু: বায়োইনফরমেটিক্স প্রকল্প" }, link: "https://www.ibab.ac.in/research/internship/", why: { en: "For bachelor's and master's students, for at least two months. No fee and no pay. There is no common form: email the professor whose work you like, with your dates.", bn: "স্নাতক ও স্নাতকোত্তরের পড়ুয়াদের জন্য, অন্তত দুই মাস। ফি নেই, ভাতাও নেই। আলাদা কোনো ফর্ম নেই: যে অধ্যাপকের কাজ ভালো লাগে, তাঁকে নিজের তারিখ জানিয়ে ইমেল করো।" } },
  { name: { en: "IIT Guwahati biosciences summer training", bn: "IIT গুয়াহাটি বায়োসায়েন্সেস সামার ট্রেনিং" }, link: "https://www.iitg.ac.in/biotech/", why: { en: "Takes students from other colleges between May and July, for up to 10 weeks. There is a ₹5,000 fee. No dates or year-of-study rule posted yet.", bn: "মে থেকে জুলাইয়ের মধ্যে সর্বোচ্চ ১০ সপ্তাহের জন্য অন্য কলেজের পড়ুয়া নেয়। ফি ₹৫,০০০। তারিখ বা কোন বর্ষ লাগবে, এখনও জানানো হয়নি।" } },
  { name: { en: "National Institute of Biologicals, Noida", bn: "ন্যাশনাল ইনস্টিটিউট অফ বায়োলজিক্যালস, নয়ডা" }, link: "https://www.biotecnika.org/2026/05/summer-training-program-2026-at-national-institute-of-biologicals/", why: { en: "Six weeks of training for B.Tech biotechnology students. In 2026 the last date was 15 May. Ask if 2nd-year students can join.", bn: "B.Tech বায়োটেকনোলজির পড়ুয়াদের জন্য ছয় সপ্তাহের ট্রেনিং। ২০২৬-এ শেষ তারিখ ছিল ১৫ মে। দ্বিতীয় বর্ষের পড়ুয়ারা পারবে কি না, জিজ্ঞেস করো।" } },
  { name: { en: "NPTEL internships at IITs and IISc", bn: "IIT ও IISc-তে NPTEL ইন্টার্নশিপ" }, link: "https://nptel.ac.in/internship", why: { en: "Only for students who topped an NPTEL course or got an Elite-Gold certificate. The summer call usually comes by April.", bn: "শুধু তাদের জন্য, যারা NPTEL কোর্সে সেরা হয়েছে বা Elite-Gold সার্টিফিকেট পেয়েছে। গ্রীষ্মের বিজ্ঞপ্তি সাধারণত এপ্রিলের মধ্যে আসে।" } }
];

/* Not possible for this summer, worth planning for in 3rd year. */
window.NEXT_YEAR = [
  { name: { en: "Washington University international research internship, St. Louis, USA", bn: "ওয়াশিংটন ইউনিভার্সিটি আন্তর্জাতিক রিসার্চ ইন্টার্নশিপ, সেন্ট লুইস, আমেরিকা" }, why: { en: "About ten weeks of summer research in the engineering school, including biomedical engineering. Only for students in their second-last year, which is 3rd year in a B.Tech. Reported pay is $3,000 with housing. The 2027 form closes on 18 January, so look for the next one from December. It needs a professor's reference and an English test score.", bn: "ইঞ্জিনিয়ারিং স্কুলে গ্রীষ্মে প্রায় দশ সপ্তাহের গবেষণা, বায়োমেডিক্যাল ইঞ্জিনিয়ারিংও আছে। শুধু শেষ বর্ষের আগের বর্ষের পড়ুয়াদের জন্য, B.Tech-এ যা তৃতীয় বর্ষ। জানা গেছে ভাতা $৩,০০০, সঙ্গে থাকার জায়গা। ২০২৭-এর ফর্ম বন্ধ হবে ১৮ জানুয়ারি, তাই পরেরটা ডিসেম্বর থেকে খোঁজো। একজন অধ্যাপকের সুপারিশ আর ইংরেজি পরীক্ষার স্কোর লাগে।" } },
  { name: { en: "PSI Summer Student Programme, Switzerland", bn: "PSI সামার স্টুডেন্ট প্রোগ্রাম, সুইজারল্যান্ড" }, why: { en: "8 to 12 weeks at a large Swiss research centre, with life science projects and money for living costs. You need three years of university. The 2027 form closes on 31 January. Ask if students from India can apply.", bn: "সুইজারল্যান্ডের একটি বড় গবেষণাকেন্দ্রে ৮ থেকে ১২ সপ্তাহ, জীববিজ্ঞানের প্রকল্পও আছে, থাকার খরচে সাহায্য মেলে। বিশ্ববিদ্যালয়ের তিন বছর পূর্ণ হতে হয়। ২০২৭-এর ফর্ম বন্ধ হবে ৩১ জানুয়ারি। ভারত থেকে আবেদন করা যায় কি না জিজ্ঞেস করো।" } },
  { name: { en: "HZDR Summer Student Program, Dresden, Germany", bn: "HZDR সামার স্টুডেন্ট প্রোগ্রাম, ড্রেসডেন, জার্মানি" }, why: { en: "Eight weeks of research, biology included. You must have finished three years of university by the end of September. The 2027 form is open from November to 24 January.", bn: "আট সপ্তাহের গবেষণা, জীববিজ্ঞানও আছে। সেপ্টেম্বরের শেষে বিশ্ববিদ্যালয়ের তিন বছর পূর্ণ হতে হয়। ২০২৭-এর ফর্ম খোলা নভেম্বর থেকে ২৪ জানুয়ারি।" } },
  { name: { en: "UTRIP, University of Tokyo, Japan", bn: "UTRIP, টোকিও বিশ্ববিদ্যালয়, জাপান" }, why: { en: "Six weeks of research with free housing and money towards travel. You need one full year of college finished. The 2027 form reportedly closed on 25 December, so look again next December.", bn: "ছয় সপ্তাহের গবেষণা, থাকা বিনামূল্যে, যাতায়াতের জন্যও কিছু টাকা দেওয়া হয়। কলেজের পুরো এক বছর শেষ হতে হয়। জানা গেছে, ২০২৭-এর ফর্ম বন্ধ হয়েছে ২৫ ডিসেম্বর, তাই আগামী ডিসেম্বরে আবার দেখো।" } },
  { name: { en: "Taiwan government internship (IIPP)", bn: "তাইওয়ান সরকারের ইন্টার্নশিপ (IIPP)" }, why: { en: "For 3rd-year students and above. NT$1,000 a day for 60 to 90 days with a professor in Taiwan. For 2027 the last date was given as mid-February.", bn: "তৃতীয় বর্ষ বা তার ওপরের পড়ুয়াদের জন্য। তাইওয়ানের একজন অধ্যাপকের সঙ্গে ৬০ থেকে ৯০ দিন, দিনে NT$১,০০০। ২০২৭-এর শেষ তারিখ বলা হয়েছে ফেব্রুয়ারির মাঝামাঝি।" } },
  { name: { en: "CCMB Summer Training, Hyderabad", bn: "CCMB সামার ট্রেনিং, হায়দ্রাবাদ" }, why: { en: "One of India's top biology labs. B.Tech students must have finished three years. In 2026 the form was open from 10 February to 10 March.", bn: "দেশের সেরা জীববিজ্ঞান গবেষণাগারগুলোর একটি। B.Tech পড়ুয়াদের তিন বছর শেষ হতে হয়। ২০২৬-এ ফর্ম খোলা ছিল ১০ ফেব্রুয়ারি থেকে ১০ মার্চ।" } },
  { name: { en: "NIG-INTERN, Japan", bn: "NIG-INTERN, জাপান" }, why: { en: "Six weeks of genetics research for students one year before their final year. Up to 200,000 yen of the flight is paid. This year's form opened on 1 December.", bn: "শেষ বর্ষের ঠিক আগের বছরের পড়ুয়াদের জন্য ছয় সপ্তাহের জেনেটিক্স গবেষণা। বিমান ভাড়ার ২,০০,০০০ ইয়েন পর্যন্ত দেওয়া হয়। এ বছরের ফর্ম খুলেছিল ১ ডিসেম্বর।" } },
  { name: { en: "Science Academies' Summer Research Fellowship", bn: "সায়েন্স অ্যাকাডেমিজ সামার রিসার্চ ফেলোশিপ" }, why: { en: "Open to 2nd and 3rd-year B.Tech, but the last date for 2027 was 30 November. Apply next November.", bn: "B.Tech দ্বিতীয় ও তৃতীয় বর্ষের জন্য খোলা, কিন্তু ২০২৭-এর শেষ তারিখ ছিল ৩০ নভেম্বর। আগামী নভেম্বরে আবেদন করো।" } },
  { name: { en: "IIT Madras Summer Fellowship", bn: "IIT মাদ্রাজ সামার ফেলোশিপ" }, why: { en: "For 3rd-year B.Tech students. The call usually comes in February.", bn: "B.Tech তৃতীয় বর্ষের জন্য। বিজ্ঞপ্তি সাধারণত ফেব্রুয়ারিতে বেরোয়।" } },
  { name: { en: "IIT Kanpur SURGE", bn: "IIT কানপুর SURGE" }, why: { en: "Students from other colleges must be in 3rd year.", bn: "অন্য কলেজের পড়ুয়াদের তৃতীয় বর্ষে থাকতে হয়।" } },
  { name: { en: "inStem summer fellowship, Bengaluru", bn: "inStem সামার ফেলোশিপ, বেঙ্গালুরু" }, why: { en: "For students about to start their 4th year. The 2026 form was open in February.", bn: "যারা চতুর্থ বর্ষে উঠতে চলেছে, তাদের জন্য। ২০২৬-এ ফর্ম ফেব্রুয়ারিতে খোলা ছিল।" } },
  { name: { en: "OIST research internship, Japan", bn: "OIST রিসার্চ ইন্টার্নশিপ, জাপান" }, why: { en: "For the last two years of a bachelor's degree, with flights and housing paid. The placement falls during the semester.", bn: "স্নাতকের শেষ দুই বছরের জন্য, বিমান ভাড়া ও থাকার খরচসহ। তবে সময়টা সেমেস্টারের মধ্যে পড়ে।" } }
];

window.DOCS = {
  cv: { en: "One-page CV", bn: "এক পাতার CV" },
  letter: { en: "Short cover note", bn: "ছোট কভার লেটার" },
  marks: { en: "Marksheets: Class 10, Class 12 and all semesters", bn: "মার্কশিট: দশম, দ্বাদশ ও সব সেমেস্টার" },
  recommendation: { en: "Recommendation letter from a teacher", bn: "শিক্ষকের সুপারিশপত্র" },
  statement: { en: "Statement of purpose", bn: "স্টেটমেন্ট অফ পারপাস (SOP)" },
  photo: { en: "Passport-size photo", bn: "পাসপোর্ট সাইজের ছবি" },
  compulsory: { en: "College letter: internship is compulsory", bn: "কলেজের চিঠি: ইন্টার্নশিপ বাধ্যতামূলক" },
  permission: { en: "Permission from your head of department, on IICB's form", bn: "IICB-র ফর্মে বিভাগীয় প্রধানের অনুমতি" },
  vaccine: { en: "COVID vaccine certificate", bn: "কোভিড টিকার সার্টিফিকেট" },
  passport: { en: "Passport", bn: "পাসপোর্ট" },
  acceptance: { en: "Professor's acceptance", bn: "অধ্যাপকের সম্মতিপত্র" },
  bonafide: { en: "Bonafide certificate from college", bn: "কলেজের বোনাফাইড সার্টিফিকেট" },
  rank: { en: "Proof of class rank", bn: "ক্লাস র‍্যাঙ্কের প্রমাণপত্র" },
  noc: { en: "No-objection letter from college", bn: "কলেজের অনাপত্তি পত্র (NOC)" },
  draft: { en: "₹500 demand draft", bn: "₹৫০০-র ডিমান্ড ড্রাফট" }
};

window.WORDS = [
  [{ en: "Stipend", bn: "স্টাইপেন্ড" }, { en: "Money paid to you each month during the internship.", bn: "ইন্টার্নশিপের সময় প্রতি মাসে তোমাকে দেওয়া ভাতা।" }],
  [{ en: "PI (principal investigator)", bn: "PI (প্রিন্সিপাল ইনভেস্টিগেটর)" }, { en: "The professor or scientist who runs a lab.", bn: "যে অধ্যাপক বা বিজ্ঞানী একটি ল্যাব চালান।" }],
  [{ en: "SOP (statement of purpose)", bn: "SOP (স্টেটমেন্ট অফ পারপাস)" }, { en: "A page on why you want this internship and what you hope to learn.", bn: "এই ইন্টার্নশিপ কেন চাও আর কী শিখতে চাও, তা নিয়ে এক পাতার লেখা।" }],
  [{ en: "Recommendation letter", bn: "সুপারিশপত্র" }, { en: "A letter from a teacher who knows your work. The teacher is called your referee.", bn: "তোমার কাজ চেনেন এমন শিক্ষকের লেখা চিঠি। সেই শিক্ষককে রেফারি বলা হয়।" }],
  [{ en: "NOC (no-objection certificate)", bn: "NOC (অনাপত্তি পত্র)" }, { en: "A letter from your college saying it allows you to go.", bn: "কলেজ যে তোমাকে যাওয়ার অনুমতি দিচ্ছে, সেই চিঠি।" }],
  [{ en: "Wet lab", bn: "ওয়েট ল্যাব" }, { en: "Work with cells, chemicals and samples at a bench.", bn: "কোষ, রাসায়নিক ও নমুনা নিয়ে হাতে-কলমে কাজ।" }],
  [{ en: "Dry lab", bn: "ড্রাই ল্যাব" }, { en: "Biology done on a computer, such as studying DNA data.", bn: "কম্পিউটারে করা জীববিজ্ঞানের কাজ, যেমন DNA-র তথ্য বিশ্লেষণ।" }],
  [{ en: "Rolling advertisement", bn: "রোলিং বিজ্ঞাপন" }, { en: "A notice that stays up while places are filled one by one. Apply early.", bn: "যে বিজ্ঞপ্তি খোলা থাকে আর একে একে আসন পূরণ হয়। তাই আগে আবেদন করা ভালো।" }],
  [{ en: "Demand draft", bn: "ডিমান্ড ড্রাফট" }, { en: "A payment slip you buy at a bank, made out to the institute.", bn: "প্রতিষ্ঠানের নামে ব্যাংক থেকে কেনা টাকা জমার কাগজ।" }]
];
