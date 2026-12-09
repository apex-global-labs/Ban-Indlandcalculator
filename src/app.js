import {
  AREA_UNITS, REGIONAL_AREA_UNIT_PROFILES, convertArea, convertAreaWithProfile, rectangleArea, triangleAreaFromBaseHeight,
  quadrilateralAreaFromDiagonal, ownershipArea, formatNumber, polygonPerimeter, polygonArea, splitPolygonByLine,
  rectangularPerimeter, plotPriceComparison, mapScaleGroundDistance,
  circleArea, trapezoidArea, aggregatePlotAreas
} from "./calculations.js";

const translations = {
  bn: {
    pageTitle:"Ban-Ind Land Calculator Pro — জমির হিসাব সহজে",pageDescription:"বাংলাদেশ ও ভারতের জমির পরিমাপের জন্য সহজ, যাচাইযোগ্য জমি ক্যালকুলেটর। আয়তন, একক রূপান্তর ও মালিকানার অংশ হিসাব করুন।",
    eyebrow:"BANGLADESH & INDIA • LAND TOOLS", heroTitle:"জমির মাপ ও হিসাব করুন সহজে",
    heroText:"দৈর্ঘ্য, প্রস্থ, ত্রিভুজ, জমির একক এবং মালিকানার অংশ—সব হিসাব এক জায়গায়।",
    notice:"ফলাফল প্রাথমিক হিসাবের জন্য। জমির সীমানা, দলিল বা আইনি কাজে ব্যবহারের আগে লাইসেন্সধারী সার্ভেয়ার/সংশ্লিষ্ট কর্তৃপক্ষের মাধ্যমে যাচাই করুন।",
    coreTools:"CORE TOOLS", relatedTools:"সম্পর্কিত ক্যালকুলেটর", chooseTool:"প্রয়োজনীয় ক্যালকুলেটর", toolCount:"১৩টি টুল",toolSearchLabel:"ক্যালকুলেটর খুঁজুন",toolSearchPlaceholder:"নাম লিখে খুঁজুন (যেমন: ত্রিভুজ)",toolSearchEmpty:"কোনো ক্যালকুলেটর পাওয়া যায়নি।",toolSearchCount:"মিলেছে:",
    tabConverter:"একক রূপান্তর",tabRectangle:"আয়তাকার জমি",tabTriangle:"ত্রিভুজের ক্ষেত্রফল",tabQuad:"চার বাহু + কর্ণ",tabOwnership:"মালিকানার অংশ",tabPolygon:"বহুভুজের ক্ষেত্রফল",tabPerimeter:"জমির পরিসীমা",tabRectPerimeter:"আয়তক্ষেত্রের পরিসীমা",tabPlotPrice:"প্লটের দাম তুলনা",tabMapScale:"মানচিত্রের স্কেল",tabCircleArea:"বৃত্তাকার জমির ক্ষেত্রফল",tabTrapezoidArea:"ট্রাপিজিয়ামের ক্ষেত্রফল",tabMultiPlotArea:"একাধিক প্লটের মোট ক্ষেত্রফল",
    resultLabel:"হিসাবের ফলাফল",resultHint:"তথ্য দিয়ে হিসাব শুরু করুন",howTitle:"হিসাব সম্পর্কে জানুন",exampleTitle:"উদাহরণ",faqTitle:"সাধারণ প্রশ্ন",
    footerLine:"বাংলাদেশ ও ভারতের জমির হিসাবের সহায়ক টুল।",workspaceTitle:"আমার জমির হিসাবের Workspace",workspaceBadge:"শুধু এই ব্রাউজারে",workspaceIntro:"ঐচ্ছিকভাবে চালু করলে Saved Projects, History ও Favorites এই ডিভাইসের ব্রাউজারেই থাকবে। কোনো অ্যাকাউন্ট বা অ্যাপ-সার্ভারে আপলোড হবে না।",workspaceEnable:"Local Workspace চালু করুন",workspaceProjectName:"প্রজেক্টের নাম",workspaceProjectPlaceholder:"যেমন: উত্তর পাশের জমি",workspaceSaveProject:"বর্তমান হিসাব Save করুন",workspaceProjectCount:"Saved Projects",workspaceHistoryCount:"History",workspaceFavoriteCount:"Favorites",workspaceLandTitle:"আমার জমির রেকর্ড",workspaceLandIntro:"রেকর্ড, অবস্থান, ক্ষেত্রফল ও আপনার ভগ্নাংশের অংশ সংরক্ষণ করুন। সব তথ্য শুধু এই ব্রাউজারে থাকবে; এটি দলিল বা আইনি মালিকানা যাচাই করে না।",workspaceLandName:"রেকর্ডের নাম",workspaceLandLocation:"এলাকা / পরিচিতি",workspaceLandArea:"মোট ক্ষেত্রফল (m²)",workspaceLandNumerator:"আপনার অংশের লব",workspaceLandDenominator:"মোট অংশের হর",workspaceLandNotes:"নোট (ঐচ্ছিক)",workspaceLandSave:"রেকর্ড সংরক্ষণ",workspaceLandCancel:"সম্পাদনা বাতিল",workspaceLandCount:"রেকর্ড",workspaceLandTotal:"মোট ক্ষেত্রফল",workspaceOwnedTotal:"আপনার অংশের মোট ক্ষেত্রফল",workspaceLandSearch:"রেকর্ড খুঁজুন",workspaceLandSearchPlaceholder:"নাম, এলাকা বা নোট",workspaceSavedProjects:"Saved Projects",workspaceRecentHistory:"Recent History",workspaceFavorites:"Favorites",workspaceExportCsv:"Export CSV",workspaceJsonBackup:"JSON Backup",workspaceRestoreJson:"Restore JSON",workspaceReport:"Calculation Report / হিসাবের রিপোর্ট",workspacePrint:"Print / Save PDF",workspaceClearHistory:"Clear History",skipLink:"মূল কনটেন্টে যান",brandTagline:"পরিষ্কার ও ব্যবহারিক জমির হিসাব",brandHome:"Ban-Ind Land Calculator Pro হোম",themeToggle:"থিম পরিবর্তন",toolNavLabel:"ক্যালকুলেটর টুল",workspaceEyebrow:"স্থানীয় • ব্যক্তিগত",pwaInstall:"App Install করুন",footerInfo:"তথ্য ও নীতিমালা",footerCalculators:"ক্যালকুলেটর",footerAbout:"পরিচিতি",footerContact:"যোগাযোগ",footerPrivacy:"গোপনীয়তা",footerDisclaimer:"দাবিত্যাগ",toolKicker:"ক্যালকুলেটর",home:"হোম",breadcrumb:"পথনির্দেশ",
    calculate:"হিসাব করুন",reset:"রিসেট",copyResult:"ফলাফল কপি",copied:"ফলাফল কপি হয়েছে।",copyUnavailable:"কপি করা যায়নি; ফলাফল নির্বাচন করে কপি করুন।",from:"কোন একক থেকে",to:"কোন এককে রূপান্তর করবেন",amount:"জমির পরিমাণ",profile:"আপনার এলাকার একক",profileInternational:"আন্তর্জাতিক একক",profileAssam:"আসাম, ভারত",profileBangladesh:"বাংলাদেশ (শতক, কাঠা, ছটাক ও বিঘা)",converterHowTo:"ব্যবহার: জমির পরিমাণ লিখুন, যে একক থেকে মাপটি আছে এবং যে এককে ফল চান তা বেছে ‘হিসাব করুন’ চাপুন।",profileNoticeBangladesh:"বাংলাদেশের প্রচলিত হিসাবে ১ কাঠা = ৭২০, ১ ছটাক = ৪৫, ১ বিঘা = ১৪,৪০০ এবং ১ শতাংশ = ৪৩৫.৬ বর্গফুট। ১ বিঘা = ২০ কাঠা; ১ কাঠা = ১৬ ছটাক। কানি, গণ্ডা, কড়া, ক্রান্তি ও তিলের মাপে অঞ্চলভেদে পার্থক্য ও উৎসের অমিল আছে—তাই সেগুলো এখানে রাখা হয়নি। দলিল/খতিয়ান ও স্থানীয় ভূমি রেকর্ড মিলিয়ে নিন।",profileNoticeInternational:"আন্তর্জাতিক একক প্রোফাইল ব্যবহৃত হচ্ছে।",profileNoticeAssam:"সর্বশেষ সমর্থিত Assam পদ্ধতি: ১ Bigha = ৫ Katha = ১০০ Lessa = ১৪,৪০০ বর্গফুট; ১ Katha = ২০ Lessa = ২,৮৮০ বর্গফুট; ১ Lessa = ১৪৪ বর্গফুট। পুরোনো সরকারি metadata-তে ভিন্ন Bigha factor আছে—জমির নথির সঙ্গে মিলিয়ে নিন। এটি শুধু আসামের জন্য।",profileSource:"সরকারি উৎস",length:"দৈর্ঘ্য (মিটার)",width:"প্রস্থ (মিটার)",
    base:"ভূমি (মিটার)",height:"উচ্চতা (মিটার)",a:"প্রথম বাহু AB (মিটার)",b:"দ্বিতীয় বাহু BC (মিটার)",
    c:"তৃতীয় বাহু CD (মিটার)",d:"চতুর্থ বাহু DA (মিটার)",diagonal:"কর্ণ AC (মিটার)",mapLength:"মানচিত্রে দূরত্ব (সেন্টিমিটার)",scaleDenominator:"স্কেলের হর (যেমন ৫০,০০০)",
    totalArea:"মোট জমির পরিমাণ (m²)",numerator:"আপনার অংশের লব",denominator:"মোট অংশের হর",x1:"বিন্দু ১ X (মিটার)",y1:"বিন্দু ১ Y (মিটার)",x2:"বিন্দু ২ X (মিটার)",y2:"বিন্দু ২ Y (মিটার)",x3:"বিন্দু ৩ X (মিটার)",y3:"বিন্দু ৩ Y (মিটার)",x4:"বিন্দু ৪ X (মিটার)",y4:"বিন্দু ৪ Y (মিটার)",addVertex:"আরও বিন্দু যোগ",removeVertex:"শেষ বিন্দু বাদ",vertexLimit:"সর্বনিম্ন ৩টি ও সর্বোচ্চ ১২টি বিন্দু ব্যবহার করুন।",vertexNumber:"বিন্দু",plotDesigner:"২D জমির নকশা",plotHint:"স্থানাঙ্ক দিলে এখানে জমির আকৃতি দেখা যাবে।",plotKeyboardHint:"বিন্দু নির্বাচন করে Arrow keys দিয়ে সরান; Shift + Arrow keys দিলে ১০ মিটার করে সরবে।",plotEmpty:"প্রথমে প্রতিটি বিন্দুর X ও Y স্থানাঙ্ক লিখুন।",plotReady:"নকশা প্রস্তুত — স্থানাঙ্ক পরিবর্তন করলে নকশাও বদলাবে।",plotInvalid:"নকশা দেখাতে স্থানাঙ্ক ও বহুভুজের সীমানা যাচাই করুন।",plotNotice:"এটি আনুমানিক পরিকল্পনার সহায়ক; জরিপ বা আইনি সীমানা নির্ধারণের জন্য নয়.",partitionTitle:"জমি দুই ভাগে ভাগ করুন",partitionStartX:"কাটার রেখা — প্রথম X (মিটার)",partitionStartY:"কাটার রেখা — প্রথম Y (মিটার)",partitionEndX:"কাটার রেখা — দ্বিতীয় X (মিটার)",partitionEndY:"কাটার রেখা — দ্বিতীয় Y (মিটার)",partitionAction:"দুই ভাগের ক্ষেত্রফল বের করুন",partitionA:"প্রথম অংশ",partitionB:"দ্বিতীয় অংশ",partitionTotal:"মূল জমির মোট ক্ষেত্রফল",partitionInvalid:"কাটার রেখা দিয়ে ঠিক দুইটি বৈধ অংশ তৈরি হচ্ছে না। রেখাটি জমির ভেতর দিয়ে দুই পাশে সীমানা ছেদ করতে হবে; শীর্ষবিন্দু বা সীমানার ওপর দিয়ে নয়।",side1:"বাহু ১ (মিটার)",side2:"বাহু ২ (মিটার)",side3:"বাহু ৩ (মিটার)",side4:"বাহু ৪ (মিটার)",plotAreaA:"প্লট A-এর আয়তন (বর্গমিটার)",plotPriceA:"প্লট A-এর মোট দাম",plotAreaB:"প্লট B-এর আয়তন (বর্গমিটার)",plotPriceB:"প্লট B-এর মোট দাম",radius:"ব্যাসার্ধ (মিটার)",parallelSideA:"সমান্তরাল বাহু A (মিটার)",parallelSideB:"সমান্তরাল বাহু B (মিটার)",plotArea1:"প্লট ১-এর ক্ষেত্রফল (m²)",plotArea2:"প্লট ২-এর ক্ষেত্রফল (m²)",plotArea3:"প্লট ৩-এর ক্ষেত্রফল (m²)",plotArea4:"প্লট ৪-এর ক্ষেত্রফল (m²)",plotArea5:"প্লট ৫-এর ক্ষেত্রফল (m²)",
    descConverter:"শতাংশ, শতক, কাঠা, ছটাক, বিঘা, বর্গফুট, বর্গমিটার, একর ও হেক্টরের মধ্যে জমির পরিমাণ রূপান্তর করুন।",descRectangle:"দৈর্ঘ্য ও প্রস্থ দিয়ে আয়তাকার জমির ক্ষেত্রফল বের করুন।",
    descTriangle:"ভূমি ও লম্ব উচ্চতা দিয়ে ত্রিভুজের ক্ষেত্রফল বের করুন।",descQuad:"ভেতরের একটি কর্ণ দিয়ে চতুর্ভুজকে দুই ত্রিভুজে ভাগ করে ক্ষেত্রফল বের করুন।",
    descOwnership:"মোট জমি এবং ভগ্নাংশের ভিত্তিতে আপনার অংশের পরিমাণ বের করুন।",descPolygon:"সীমানার ক্রমানুসারে ৩ থেকে ১২টি বিন্দুর স্থানাঙ্ক দিয়ে ক্ষেত্রফল বের করুন।",descPerimeter:"চারটি বাহুর দৈর্ঘ্য যোগ করে জমির পরিসীমা হিসাব করুন।",descRectPerimeter:"দৈর্ঘ্য ও প্রস্থ দিয়ে আয়তাকার জমির চারপাশের মোট পরিসীমা হিসাব করুন।",descPlotPrice:"দুটি প্লটের মোট দামকে ক্ষেত্রফল দিয়ে ভাগ করে প্রতি বর্গমিটারের দাম তুলনা করুন।",descMapScale:"মানচিত্রের স্কেল অনুপাত ব্যবহার করে মানচিত্রের দূরত্বকে বাস্তব ভূমি-দূরত্বে রূপান্তর করুন।",descCircleArea:"ব্যাসার্ধ দিয়ে বৃত্তাকার জমির আনুমানিক ক্ষেত্রফল হিসাব করুন।",descTrapezoidArea:"দুটি সমান্তরাল বাহু ও তাদের মধ্যবর্তী লম্ব উচ্চতা দিয়ে ট্রাপিজিয়ামের ক্ষেত্রফল হিসাব করুন।",descMultiPlotArea:"২ থেকে ৫টি আলাদা প্লটের দেওয়া ক্ষেত্রফল যোগ করে মোট হিসাব করুন।",
    formulaConverter:"সূত্র: ফলাফল = দেওয়া জমির পরিমাণ × যে একক থেকে রূপান্তর হচ্ছে তার বর্গমিটার মান ÷ যে এককে রূপান্তর হবে তার বর্গমিটার মান। বাংলাদেশের প্রচলিত হিসাবে ১ কাঠা = ৭২০ বর্গফুট, ১ ছটাক = ৪৫ বর্গফুট, ১ বিঘা = ১৪,৪০০ বর্গফুট = ২০ কাঠা এবং ১ শতাংশ = ৪৩৫.৬ বর্গফুট। কানি, গণ্ডা, কড়া, ক্রান্তি ও তিলের মান উৎস ও অঞ্চলভেদে মেলে না; তাই অন্তর্ভুক্ত নয়।",
    formulaRectangle:"সূত্র: ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ। দুই মাপ একই এককে (মিটার) দিতে হবে।",
    formulaTriangle:"সূত্র: ক্ষেত্রফল = ½ × ভূমি × লম্ব উচ্চতা। উচ্চতা অবশ্যই ভূমির ওপর লম্ব হতে হবে।",
    formulaQuad:"AB ও BC এবং AC দিয়ে প্রথম ত্রিভুজ; CD ও DA এবং AC দিয়ে দ্বিতীয় ত্রিভুজ। উভয়ের Heron সূত্রে ক্ষেত্রফল যোগ করা হয়। সব মাপ একই এককে দিন; AC কর্ণটি অবশ্যই চতুর্ভুজের ভেতরের কর্ণ হতে হবে এবং দুই ত্রিভুজের triangle inequality পূরণ করতে হবে।",
    formulaOwnership:"সূত্র: আপনার অংশ = মোট জমি × (আপনার লব ÷ মোট হর)। লব হরের বেশি হতে পারবে না।",formulaPolygon:"Shoelace সূত্র: ½ × |Σ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|। ৩ থেকে ১২টি বিন্দু সীমানার ক্রমানুসারে দিন; সব স্থানাঙ্ক মিটারে হতে হবে।",formulaPerimeter:"সূত্র: পরিসীমা = চারটি বাহুর দৈর্ঘ্যের যোগফল। সব মাপ মিটারে দিন।",formulaRectPerimeter:"সূত্র: আয়তক্ষেত্রের পরিসীমা = ২ × (দৈর্ঘ্য + প্রস্থ)। দুই মাপ মিটারে দিন।",formulaPlotPrice:"সূত্র: প্রতি বর্গমিটারের দাম = মোট দাম ÷ জমির ক্ষেত্রফল। দুই প্লটের ক্ষেত্রফল ও দাম একই একক/মুদ্রায় দিন; এটি বাজারমূল্য বা আইনি মূল্যায়ন নয়।",formulaMapScale:"সূত্র: বাস্তব দূরত্ব (মিটার) = মানচিত্রে দূরত্ব (সেন্টিমিটার) × স্কেলের হর ÷ ১০০। ১:৫০,০০০ স্কেলে ২ সেমি বাস্তবে ১,০০০ মিটার। এটি রেখীয় দূরত্ব, ক্ষেত্রফল নয়।",formulaCircleArea:"সূত্র: বৃত্তের ক্ষেত্রফল = π × ব্যাসার্ধ²। ব্যাসার্ধ হলো কেন্দ্র থেকে সীমানা পর্যন্ত লম্ব দূরত্ব; সব মাপ মিটারে দিন। জমির আকৃতি নিখুঁত বৃত্ত না হলে এটি কেবল আনুমানিক মডেল।",formulaTrapezoidArea:"সূত্র: ক্ষেত্রফল = ½ × (সমান্তরাল বাহু A + সমান্তরাল বাহু B) × লম্ব উচ্চতা। উচ্চতা হলো দুই সমান্তরাল বাহুর মধ্যকার লম্ব দূরত্ব; তির্যক বাহু নয়। সব মাপ একই এককে (মিটার) দিন।",formulaMultiPlotArea:"সূত্র: মোট ক্ষেত্রফল = প্লট ১ + প্লট ২ + ...। ২ থেকে ৫টি আলাদা প্লটের ক্ষেত্রফল বর্গমিটারে দিন। এটি শুধু প্রদত্ত মান যোগ করে; overlapping জমি বাদ দেয় না এবং সীমানা যাচাই করে না।",
    area:"ক্ষেত্রফল",owned:"আপনার জমির অংশ",percent:"মালিকানার হার",invalid:"ইনপুট যাচাই করুন",
    errorPositive:"মানটি শূন্যের চেয়ে বড় সংখ্যা হতে হবে।",errorScale:"স্কেলের হর একটি ধনাত্মক নিরাপদ পূর্ণসংখ্যা হতে হবে।",errorUnit:"এই ক্ষেত্রফল এককটি সমর্থিত নয়।",
    errorTriangle:"দেওয়া বাহুগুলো দিয়ে ত্রিভুজ গঠন সম্ভব নয়।",errorCoordinates:"বহুভুজের প্রতিটি বিন্দুর X ও Y স্থানাঙ্ক দিতে হবে।",errorPolygon:"বহুভুজের সীমানা যেন নিজেকে ছেদ না করে, পরপর বিন্দু আলাদা হয় এবং ক্ষেত্রফল শূন্যের বেশি হয়।",errorShareNumerator:"আপনার অংশের লব একটি নিরাপদ পূর্ণসংখ্যা হতে হবে।",errorShareDenominator:"মোট অংশের হর একটি নিরাপদ পূর্ণসংখ্যা হতে হবে.",
    errorShareRange:"লব হরের চেয়ে বড় হতে পারবে না।",errorRange:"ফলাফলটি সমর্থিত সংখ্যার সীমার বাইরে।",errorAggregateCount:"কমপক্ষে ২টি এবং সর্বোচ্চ ৫টি প্লটের ক্ষেত্রফল দিন।",errorResult:"ফলাফল গণনা করা সম্ভব হয়নি."
  },
  en: {
    pageTitle:"Ban-Ind Land Calculator Pro | Land Area Calculators",pageDescription:"Calculate land area, convert square metres, square feet, acres and hectares, and estimate ownership shares with clear formulas and limitations.",
    eyebrow:"BANGLADESH & INDIA • LAND TOOLS",heroTitle:"Measure and calculate land with confidence",
    heroText:"Length, width, triangle area, area units and ownership shares in one place.",
    notice:"Results are for preliminary estimation. Verify boundaries, deeds and legal measurements with a licensed surveyor or relevant authority before relying on them.",
    coreTools:"CORE TOOLS",chooseTool:"Essential calculators",toolCount:"13 tools",toolSearchLabel:"Find a calculator",toolSearchPlaceholder:"Search by name (e.g. triangle)",toolSearchEmpty:"No calculators found.",toolSearchCount:"Matches:",
    tabConverter:"Unit converter",tabRectangle:"Rectangle area",tabTriangle:"Triangle area",tabQuad:"4 sides + diagonal",tabOwnership:"Ownership share",tabPolygon:"Polygon area",tabPerimeter:"Plot perimeter",tabRectPerimeter:"Rectangle perimeter",tabPlotPrice:"Plot price comparison",tabMapScale:"Map scale",tabCircleArea:"Circle area",tabTrapezoidArea:"Trapezoid area",tabMultiPlotArea:"Multiple plot area total",
    resultLabel:"Calculated result",resultHint:"Enter values to calculate",howTitle:"About this calculation",exampleTitle:"Worked example",faqTitle:"Frequently asked questions",
    footerLine:"A supporting land calculation tool for Bangladesh and India.",workspaceTitle:"My Land Calculator Workspace",workspaceBadge:"This browser only",workspaceIntro:"When enabled, Saved Projects, History and Favorites stay in this browser on this device. No account is required and nothing is uploaded to an app server.",workspaceEnable:"Enable local workspace",workspaceProjectName:"Project name",workspaceProjectPlaceholder:"e.g. North-side plot",workspaceSaveProject:"Save current calculation",workspaceProjectCount:"Saved Projects",workspaceHistoryCount:"History",workspaceFavoriteCount:"Favorites",workspaceLandTitle:"My land records",workspaceLandIntro:"Save a record label, location, area and your fractional share. All information stays in this browser; this does not verify deeds or legal ownership.",workspaceLandName:"Record name",workspaceLandLocation:"Area / location",workspaceLandArea:"Total area (m²)",workspaceLandNumerator:"Your share numerator",workspaceLandDenominator:"Total share denominator",workspaceLandNotes:"Notes (optional)",workspaceLandSave:"Save land record",workspaceLandCancel:"Cancel editing",workspaceLandCount:"Records",workspaceLandTotal:"Total area",workspaceOwnedTotal:"Total owned share area",workspaceLandSearch:"Search records",workspaceLandSearchPlaceholder:"Name, location or notes",workspaceSavedProjects:"Saved Projects",workspaceRecentHistory:"Recent History",workspaceFavorites:"Favorites",workspaceExportCsv:"Export CSV",workspaceJsonBackup:"JSON backup",workspaceRestoreJson:"Restore JSON",workspaceReport:"Calculation Report / हिसाबের রিপোর্ট",workspacePrint:"Print / Save PDF",workspaceClearHistory:"Clear history",skipLink:"Skip to main content",brandTagline:"Clear and practical land calculations",brandHome:"Ban-Ind Land Calculator Pro home",themeToggle:"Change theme",toolNavLabel:"Calculator tools",workspaceEyebrow:"LOCAL • PRIVATE",pwaInstall:"Install app",footerInfo:"Information and policies",footerCalculators:"Calculators",footerAbout:"About",footerContact:"Contact",footerPrivacy:"Privacy",footerDisclaimer:"Disclaimer",toolKicker:"CALCULATOR",home:"Home",breadcrumb:"Breadcrumb",maintainer:"Ban-Ind Land Calculator Pro",
    calculate:"Calculate",reset:"Reset",copyResult:"Copy result",copied:"Result copied.",copyUnavailable:"Could not copy; select and copy the result manually.",from:"Convert from",to:"Convert to",amount:"Land area",profile:"Area unit system",profileInternational:"International units",profileAssam:"Assam, India",profileBangladesh:"Bangladesh (Shotok, Katha, Chotak & Bigha)",converterHowTo:"How to use: enter the land area, choose the unit you have and the unit you want, then select Calculate.",profileNoticeBangladesh:"Published Bangladesh conventional factors: 1 Katha = 720 sq ft; 1 Chotak = 45 sq ft; 1 Bigha = 14,400 sq ft = 20 Katha; 1 Shotok/Decimal = 435.6 sq ft. Kani, Gonda, Kora, Kranti and Til are excluded because sources conflict and locality practices vary. Verify against the deed and local land record.",profileNoticeInternational:"International area units are selected.",profileNoticeAssam:"Selected Assam convention (latest corroborated sources): 1 Bigha = 5 Katha = 100 Lessa = 14,400 sq ft; 1 Katha = 20 Lessa = 2,880 sq ft; 1 Lessa = 144 sq ft. An older government metadata standard conflicts on Bigha size; verify the applicable basis against the land record. Assam only.",profileSource:"Government source",length:"Length (metres)",width:"Width (metres)",
    base:"Base (metres)",height:"Perpendicular height (metres)",a:"Side AB (metres)",b:"Side BC (metres)",c:"Side CD (metres)",d:"Side DA (metres)",
    diagonal:"Diagonal AC (metres)",mapLength:"Map distance (centimetres)",scaleDenominator:"Scale denominator (e.g. 50,000)",totalArea:"Total land area (m²)",numerator:"Your share numerator",denominator:"Total share denominator",x1:"Vertex 1 X (metres)",y1:"Vertex 1 Y (metres)",x2:"Vertex 2 X (metres)",y2:"Vertex 2 Y (metres)",x3:"Vertex 3 X (metres)",y3:"Vertex 3 Y (metres)",x4:"Vertex 4 X (metres)",y4:"Vertex 4 Y (metres)",addVertex:"Add vertex",removeVertex:"Remove last vertex",vertexLimit:"Use between 3 and 12 vertices.",vertexNumber:"Vertex",plotDesigner:"2D plot designer",plotHint:"Enter coordinates to preview the plot shape.",plotKeyboardHint:"Focus a vertex and use the arrow keys to move it; Shift + Arrow moves 10 metres.",plotEmpty:"Enter X and Y coordinates for every vertex to draw the plot.",plotReady:"Plot preview ready — the drawing updates when coordinates change.",plotInvalid:"Check the coordinates and polygon boundary to preview this shape.",plotNotice:"For approximate planning only; not a survey or legal boundary.",partitionTitle:"Split this plot into two parts",partitionStartX:"Cut line — first X (metres)",partitionStartY:"Cut line — first Y (metres)",partitionEndX:"Cut line — second X (metres)",partitionEndY:"Cut line — second Y (metres)",partitionAction:"Calculate both plot areas",partitionA:"Part 1",partitionB:"Part 2",partitionTotal:"Original plot area",partitionInvalid:"The cut does not create exactly two valid parts. The line must cross the plot boundary twice, without touching a vertex or overlapping an edge.",side1:"Side 1 (metres)",side2:"Side 2 (metres)",side3:"Side 3 (metres)",side4:"Side 4 (metres)",plotAreaA:"Plot A area (m²)",plotPriceA:"Plot A total price",plotAreaB:"Plot B area (m²)",plotPriceB:"Plot B total price",radius:"Radius (metres)",parallelSideA:"Parallel side A (metres)",parallelSideB:"Parallel side B (metres)",plotArea1:"Plot 1 area (m²)",plotArea2:"Plot 2 area (m²)",plotArea3:"Plot 3 area (m²)",plotArea4:"Plot 4 area (m²)",plotArea5:"Plot 5 area (m²)",
    descConverter:"Convert land area between Bangladesh's published conventional Shotok, Katha, Chotak and Bigha units and international square feet, square metres, acres and hectares.",descRectangle:"Calculate rectangular land area from length and width.",
    descTriangle:"Calculate triangle area using its base and perpendicular height.",descQuad:"Split a quadrilateral into two triangles using an interior diagonal and add their areas.",
    descOwnership:"Calculate your portion from the total land area and a fractional share.",descPolygon:"Calculate a polygon area from 3 to 12 coordinates entered in boundary order.",descPerimeter:"Calculate a four-sided plot perimeter by adding its side lengths.",descRectPerimeter:"Calculate the total boundary length of a rectangle from its length and width.",descPlotPrice:"Compare two plot offers by dividing each total price by its measured area.",descMapScale:"Convert a map measurement to ground distance using a representative scale ratio.",descCircleArea:"Estimate circular plot area from its radius.",descTrapezoidArea:"Calculate trapezoid area from two parallel sides and their perpendicular separation.",descMultiPlotArea:"Add the supplied areas of two to five separate plots.",
    formulaConverter:"Formula: result = input area × source-unit square-metre factor ÷ target-unit square-metre factor (m²). Bangladesh conventional factors included: Katha = 720 sq ft, Chotak = 45 sq ft, Bigha = 14,400 sq ft (20 Katha), Shotok/Decimal = 435.6 sq ft. Kani, Gonda, Kora, Kranti and Til are excluded because authoritative references conflict or vary by locality. Assam units remain separate.",
    formulaRectangle:"Formula: area = length × width. Enter both measurements in metres.",
    formulaTriangle:"Formula: area = ½ × base × perpendicular height. The height must be perpendicular to the base.",
    formulaQuad:"Triangle ABC uses AB, BC and AC; triangle ACD uses CD, DA and AC. Their Heron areas are added. Use the same unit for all lengths; AC must be an interior diagonal of the quadrilateral, and both triangles must satisfy triangle inequalities.",
    formulaOwnership:"Formula: your share = total area × (your numerator ÷ total denominator). Numerator cannot exceed denominator.",formulaPolygon:"Shoelace formula: ½ × |Σ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|. Enter 3 to 12 vertices in boundary order, using metres for all coordinates.",formulaPerimeter:"Formula: perimeter = the sum of the four side lengths. Enter all lengths in metres.",formulaRectPerimeter:"Formula: rectangle perimeter = 2 × (length + width). Enter both dimensions in metres.",formulaPlotPrice:"Formula: price per square metre = total price ÷ plot area. Enter both prices in the same currency and both areas in m²; this is a unit-price comparison, not a valuation or legal appraisal.",formulaMapScale:"Formula: ground distance (metres) = map distance (centimetres) × scale denominator ÷ 100. At 1:50,000 scale, 2 cm represents 1,000 m. This is linear distance, not land area.",formulaCircleArea:"Formula: circle area = π × radius². Radius is the perpendicular distance from the centre to the boundary. Enter metres. This is an approximation if the plot is not truly circular.",formulaTrapezoidArea:"Formula: area = ½ × (parallel side A + parallel side B) × perpendicular height. Height is the perpendicular separation of the parallel sides, not a sloping edge. Enter all dimensions in metres.",formulaMultiPlotArea:"Formula: combined area = plot 1 + plot 2 + ... . Enter 2 to 5 separate plot areas in m². This adds the supplied values only; it does not remove overlaps or verify boundaries.",
    area:"Area",owned:"Your land share",percent:"Ownership percentage",invalid:"Please check the inputs",
    errorPositive:"Value must be a number greater than zero.",errorScale:"Scale denominator must be a positive safe whole number.",errorUnit:"This area unit is not supported.",
    errorTriangle:"These side lengths cannot form a triangle.",errorCoordinates:"Enter both X and Y coordinates for every polygon vertex.",errorPolygon:"The polygon boundary must not cross itself, consecutive vertices must be distinct, and its area must be greater than zero.",errorShareNumerator:"Share numerator must be a safe whole number.",errorShareDenominator:"Share denominator must be a safe whole number.",
    errorShareRange:"Share numerator cannot exceed denominator.",errorRange:"The result is outside the supported numeric range.",errorAggregateCount:"Enter between two and five plot areas.",errorResult:"The result could not be calculated."
  }
};
const tools = {
  converter:{seoTitle:{bn:"জমির একক রূপান্তর ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Area Unit Converter | Ban-Ind Land Calculator"},seoDescription:{bn:"বর্গমিটার, বর্গফুট, একর ও হেক্টরের মধ্যে জমির ক্ষেত্রফল রূপান্তর করুন।",en:"Convert land area between square metres, square feet, acres and hectares with clear unit factors."},example:{bn:"উদাহরণ: ১ একর = ৪৩,৫৬০ বর্গফুট। একক রূপান্তর কেবল প্রদর্শিত নির্ধারিত এককগুলোর মধ্যে প্রযোজ্য।",en:"Example: 1 acre = 43,560 square feet. Conversion is limited to the supported, defined units."},faq:{bn:["বাংলাদেশের কাঠা, ছটাক ও বিঘা কি রূপান্তর করা যায়?","হ্যাঁ। এখানে প্রচলিত সরকারি-প্রকাশিত মান ব্যবহার করা হয়েছে: ১ কাঠা = ৭২০ বর্গফুট, ১ ছটাক = ৪৫ বর্গফুট এবং ১ বিঘা = ১৪,৪০০ বর্গফুট। কানি, গণ্ডা, কড়া, ক্রান্তি ও তিলের মান অঞ্চল ও উৎসভেদে ভিন্ন হওয়ায় এখনো রাখা হয়নি।"],en:["Can I convert Bangladesh Katha, Chotak and Bigha?","Yes. The converter uses published conventional factors: 1 Katha = 720 sq ft, 1 Chotak = 45 sq ft and 1 Bigha = 14,400 sq ft. Kani, Gonda, Kora, Kranti and Til remain excluded because references conflict or vary by locality."]},title:{bn:"জমির একক রূপান্তর",en:"Area unit converter"},icon:"⇄",description:"descConverter",formula:"formulaConverter",fields:[
    {name:"amount",label:"amount",type:"number",min:"0.000001",step:"any",default:"1"},
    {name:"profile",label:"profile",type:"select",options:["bangladesh-decimal","international","assam-india"],default:"bangladesh-decimal"},
    {name:"from",label:"from",type:"select",options:Object.keys(AREA_UNITS),default:"shotok"},
    {name:"to",label:"to",type:"select",options:Object.keys(AREA_UNITS),default:"sqft"}
  ]},
  rectangle:{seoTitle:{bn:"আয়তাকার জমির ক্ষেত্রফল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Rectangle Land Area Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"দৈর্ঘ্য ও প্রস্থ মিটারে দিয়ে আয়তাকার জমির ক্ষেত্রফল হিসাব করুন। সূত্র, উদাহরণ ও সীমাবদ্ধতা জানুন।",en:"Calculate rectangular land area from length and width in metres. See the formula, worked example and limitations."},example:{bn:"উদাহরণ: দৈর্ঘ্য ২০ মিটার এবং প্রস্থ ৩০ মিটার হলে ক্ষেত্রফল = ২০ × ৩০ = ৬০০ বর্গমিটার।",en:"Example: With a length of 20 metres and width of 30 metres, area = 20 × 30 = 600 m²."},faq:{bn:["দৈর্ঘ্য ও প্রস্থ কোন এককে দিতে হবে?","এই ক্যালকুলেটরে দুই মাপই মিটারে দিতে হবে। অন্য এককে মাপ থাকলে আগে একক রূপান্তর টুল ব্যবহার করুন।"],en:["Which units should I use for length and width?","Enter both measurements in metres. Convert other units first using the area or length units available to you."]},title:{bn:"আয়তাকার জমির ক্ষেত্রফল",en:"Rectangle land area"},icon:"▱",description:"descRectangle",formula:"formulaRectangle",fields:[
    {name:"length",label:"length",type:"number",min:"0.000001",step:"any"},
    {name:"width",label:"width",type:"number",min:"0.000001",step:"any"}
  ]},
  triangle:{seoTitle:{bn:"ত্রিভুজের ক্ষেত্রফল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Triangle Land Area Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"ভূমি ও লম্ব উচ্চতা ব্যবহার করে ত্রিভুজাকার জমির ক্ষেত্রফল হিসাব করুন।",en:"Calculate triangular land area using a base and perpendicular height, with a clear formula and example."},example:{bn:"উদাহরণ: ভূমি ১০ মিটার ও লম্ব উচ্চতা ৮ মিটার হলে ক্ষেত্রফল = ½ × ১০ × ৮ = ৪০ বর্গমিটার।",en:"Example: With a 10-metre base and 8-metre perpendicular height, area = ½ × 10 × 8 = 40 m²."},faq:{bn:["যেকোনো পাশের দৈর্ঘ্য কি উচ্চতা হিসেবে দেওয়া যাবে?","না। উচ্চতা অবশ্যই নির্বাচিত ভূমির ওপর লম্ব দূরত্ব হতে হবে; তির্যক বাহুর দৈর্ঘ্য উচ্চতা নয়।"],en:["Can I use any side length as the height?","No. Height must be the perpendicular distance to the selected base, not the length of a sloping side."]},title:{bn:"ত্রিভুজের ক্ষেত্রফল",en:"Triangle area"},icon:"△",description:"descTriangle",formula:"formulaTriangle",fields:[
    {name:"base",label:"base",type:"number",min:"0.000001",step:"any"},
    {name:"height",label:"height",type:"number",min:"0.000001",step:"any"}
  ]},
  quadrilateral:{seoTitle:{bn:"চার বাহু ও কর্ণ দিয়ে ক্ষেত্রফল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Quadrilateral Land Area Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"চার বাহু ও একটি ভেতরের কর্ণ দিয়ে দুটি ত্রিভুজের ক্ষেত্রফল যোগ করে হিসাব করুন।",en:"Estimate quadrilateral area from four ordered sides and an interior diagonal by splitting it into two triangles."},example:{bn:"উদাহরণ: চার বাহু ৫ মিটার করে এবং ভেতরের কর্ণ ৬ মিটার হলে দুটি ৫-৫-৬ ত্রিভুজের ক্ষেত্রফল ১২ বর্গমিটার করে; মোট ২৪ বর্গমিটার।",en:"Example: For four 5-metre sides and an interior diagonal of 6 metres, each 5-5-6 triangle has area 12 m²; total area is 24 m²."},faq:{bn:["চার বাহু দিলেই কি জমির সঠিক ক্ষেত্রফল পাওয়া যায়?","না। এই পদ্ধতিতে চার বাহুর সঙ্গে একটি ভেতরের কর্ণও প্রয়োজন। কর্ণটি দুই ত্রিভুজের বৈধতা নিশ্চিত করতে হবে; এটি জরিপ বা সীমানা যাচাই নয়।"],en:["Are four side lengths enough to determine the exact parcel area?","No. This method also needs an interior diagonal. Both resulting triangles must be valid; the calculation does not verify a surveyed boundary or parcel." ]},title:{bn:"চার বাহু ও কর্ণ দিয়ে ক্ষেত্রফল",en:"Quadrilateral area"},icon:"◇",description:"descQuad",formula:"formulaQuad",fields:[
    {name:"a",label:"a",type:"number",min:"0.000001",step:"any"},
    {name:"b",label:"b",type:"number",min:"0.000001",step:"any"},
    {name:"c",label:"c",type:"number",min:"0.000001",step:"any"},
    {name:"d",label:"d",type:"number",min:"0.000001",step:"any"},
    {name:"diagonal",label:"diagonal",type:"number",min:"0.000001",step:"any"}
  ]},
  polygon:{seoTitle:{bn:"বহুভুজের ক্ষেত্রফল ক্যালকুলেটর",en:"Polygon Area Calculator"},seoDescription:{bn:"৩ থেকে ১২টি বিন্দুর স্থানাঙ্ক দিয়ে জমির বহুভুজ ক্ষেত্রফল হিসাব করুন।",en:"Calculate polygon area from 3 to 12 ordered coordinates."},example:{bn:"(০,০), (৪,০), (৪,৩), (০,৩) দিলে ক্ষেত্রফল ১২ বর্গমিটার।",en:"Coordinates (0,0), (4,0), (4,3), (0,3) produce 12 m²."},faq:{bn:["বিন্দু কীভাবে দেব?","কমপক্ষে ৩টি এবং সর্বোচ্চ ১২টি বিন্দু সীমানার ধারাবাহিক ক্রমে দিন; ঘড়ির কাঁটার দিকে বা বিপরীত দিকে দিতে পারেন।"],en:["How many vertices can I enter?","Enter 3 to 12 boundary vertices consecutively in clockwise or counter-clockwise order."]},title:{bn:"বহুভুজের ক্ষেত্রফল",en:"Polygon area"},icon:"⬠",description:"descPolygon",formula:"formulaPolygon",fields:[]},
  perimeter:{seoTitle:{bn:"জমির পরিসীমা ক্যালকুলেটর",en:"Land Plot Perimeter Calculator"},seoDescription:{bn:"চারটি বাহুর দৈর্ঘ্য যোগ করে পরিসীমা হিসাব করুন।",en:"Calculate a four-sided plot perimeter from its side lengths."},example:{bn:"উদাহরণ: চার বাহুর দৈর্ঘ্য ২০, ১৫, ২০ ও ১৫ মিটার হলে মোট পরিসীমা ৭০ মিটার।",en:"Example: A plot with sides of 20, 15, 20 and 15 metres has a total perimeter of 70 metres."},faq:{bn:["জমির পরিসীমা বলতে কী বোঝায়?","জমির চারপাশের মোট দৈর্ঘ্যই পরিসীমা।"],en:["What is perimeter?","Perimeter is the total length around the plot boundary."]},title:{bn:"জমির পরিসীমা",en:"Land plot perimeter"},icon:"↔",description:"descPerimeter",formula:"formulaPerimeter",fields:[1,2,3,4].map(n=>({name:"side"+n,label:"side"+n,type:"number",min:"0.000001",step:"any"}))},
  rectPerimeter:{seoTitle:{bn:"আয়তাকার জমির পরিসীমা ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Rectangle Perimeter Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"দৈর্ঘ্য ও প্রস্থ দিয়ে আয়তাকার জমির মোট পরিসীমা হিসাব করুন।",en:"Calculate a rectangular plot perimeter from length and width in metres."},example:{bn:"দৈর্ঘ্য ২০ মিটার ও প্রস্থ ১০ মিটার হলে পরিসীমা = ২ × (২০ + ১০) = ৬০ মিটার।",en:"With a length of 20 m and width of 10 m, perimeter = 2 × (20 + 10) = 60 m."},faq:{bn:["আয়তক্ষেত্রের পরিসীমা কীভাবে হিসাব হয়?","দৈর্ঘ্য ও প্রস্থ যোগ করে ২ দিয়ে গুণ করতে হয়।"],en:["How is rectangle perimeter calculated?","Add the length and width, then multiply the sum by two."]},title:{bn:"আয়তাকার জমির পরিসীমা",en:"Rectangle plot perimeter"},icon:"↔",description:"descRectPerimeter",formula:"formulaRectPerimeter",fields:[{name:"length",label:"length",type:"number",min:"0.000001",step:"any"},{name:"width",label:"width",type:"number",min:"0.000001",step:"any"}]},
  plotPrice:{seoTitle:{bn:"জমির প্রতি বর্গমিটার দাম তুলনা ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Plot Price per Square Metre Comparison | Ban-Ind Land Calculator"},seoDescription:{bn:"দুটি জমির ক্ষেত্রফল ও মোট দাম দিয়ে প্রতি বর্গমিটারের দাম তুলনা করুন।",en:"Compare two land offers by calculating price per square metre from area and total price."},example:{bn:"প্লট A: ১০০ m² ও ৫,০০,০০০ টাকা = ৫,০০০ টাকা/m²। প্লট B: ২০০ m² ও ৮,০০,০০০ টাকা = ৪,০০০ টাকা/m²।",en:"Plot A: 100 m² at 500,000 = 5,000 per m². Plot B: 200 m² at 800,000 = 4,000 per m²."},faq:{bn:["দুটি প্লটের দাম কীভাবে তুলনা হয়?","প্রতিটি প্লটের মোট দামকে ক্ষেত্রফল দিয়ে ভাগ করুন। দুই দামের মুদ্রা একই হতে হবে।"],en:["How do I compare two plot prices?","Divide each total price by its area. Both prices must use the same currency."]},title:{bn:"প্লটের দাম তুলনা",en:"Plot price comparison"},icon:"৳",description:"descPlotPrice",formula:"formulaPlotPrice",fields:[{name:"areaA",label:"plotAreaA",type:"number",min:"0.000001",step:"any"},{name:"priceA",label:"plotPriceA",type:"number",min:"0.000001",step:"any"},{name:"areaB",label:"plotAreaB",type:"number",min:"0.000001",step:"any"},{name:"priceB",label:"plotPriceB",type:"number",min:"0.000001",step:"any"}]},
  mapScale:{seoTitle:{bn:"মানচিত্রের স্কেল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Map Scale Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"মানচিত্রে মাপা দূরত্ব ও ১:N স্কেল থেকে বাস্তব ভূমি-দূরত্ব মিটারে হিসাব করুন।",en:"Convert a map measurement and 1:N representative scale into ground distance in metres."},example:{bn:"উদাহরণ: ১:৫০,০০০ স্কেলে মানচিত্রে ২ সেন্টিমিটার = বাস্তবে ১,০০০ মিটার বা ১ কিলোমিটার।",en:"Example: At 1:50,000 scale, 2 centimetres on the map represents 1,000 metres or 1 kilometre."},faq:{bn:["স্কেল ক্যালকুলেটর কি জমির ক্ষেত্রফল বের করে?","না। এটি শুধু মানচিত্রের রেখীয় দূরত্বকে বাস্তব দূরত্বে রূপান্তর করে; জমির ক্ষেত্রফল বা আইনি সীমানা নির্ধারণ করে না।"],en:["Does this calculate land area?","No. It converts linear map distance to representative ground distance; it does not determine land area or legal boundaries."]},title:{bn:"মানচিত্রের স্কেল",en:"Map scale"},icon:"⌖",description:"descMapScale",formula:"formulaMapScale",fields:[{name:"mapLength",label:"mapLength",type:"number",min:"0.000001",step:"any"},{name:"scaleDenominator",label:"scaleDenominator",type:"number",min:"1",step:"1"}]},
  circleArea:{seoTitle:{bn:"বৃত্তাকার জমির ক্ষেত্রফল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Circle Area Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"ব্যাসার্ধ দিয়ে বৃত্তাকার জমির ক্ষেত্রফল πr² সূত্রে হিসাব করুন; অনুমান ও সীমাবদ্ধতা জানুন।",en:"Calculate circular area from radius using πr², with a worked example and assumptions."},example:{bn:"উদাহরণ: ব্যাসার্ধ ৭ মিটার হলে ক্ষেত্রফল = π × ৭² ≈ ১৫৩.৯৪ বর্গমিটার।",en:"Example: A circle with a 7 m radius has area π × 7² ≈ 153.94 m²."},faq:{bn:["ব্যাসার্ধ ও ব্যাস কি একই?","না। ব্যাস হলো কেন্দ্র দিয়ে এক প্রান্ত থেকে অন্য প্রান্ত; ব্যাসার্ধ তার অর্ধেক। এই টুলে ব্যাসার্ধ দিতে হবে।"],en:["Is radius the same as diameter?","No. Diameter spans the circle through its centre; radius is half the diameter. Enter the radius here."]},title:{bn:"বৃত্তাকার জমির ক্ষেত্রফল",en:"Circle area"},icon:"◯",description:"descCircleArea",formula:"formulaCircleArea",fields:[{name:"radius",label:"radius",type:"number",min:"0.000001",step:"any"}]},
  trapezoidArea:{seoTitle:{bn:"ট্রাপিজিয়ামের ক্ষেত্রফল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Trapezoid Area Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"দুটি সমান্তরাল বাহু ও লম্ব উচ্চতা দিয়ে ট্রাপিজিয়ামের ক্ষেত্রফল হিসাব করুন।",en:"Calculate trapezoid area from its parallel sides and perpendicular height."},example:{bn:"উদাহরণ: সমান্তরাল বাহু ১০ ও ৬ মিটার এবং লম্ব উচ্চতা ৪ মিটার হলে ক্ষেত্রফল = ½ × (১০ + ৬) × ৪ = ৩২ বর্গমিটার।",en:"Example: Parallel sides of 10 m and 6 m with a 4 m perpendicular height give ½ × (10 + 6) × 4 = 32 m²."},faq:{bn:["উচ্চতা কি তির্যক বাহুর দৈর্ঘ্য?","না। উচ্চতা হলো দুটি সমান্তরাল বাহুর মধ্যকার ৯০° কোণের দূরত্ব; তির্যক বাহুর দৈর্ঘ্য নয়।"],en:["Is height the sloping side?","No. Height is the 90-degree perpendicular distance between the parallel sides, not a sloping edge."]},title:{bn:"ট্রাপিজিয়ামের ক্ষেত্রফল",en:"Trapezoid area"},icon:"▱",description:"descTrapezoidArea",formula:"formulaTrapezoidArea",fields:[{name:"parallelSideA",label:"parallelSideA",type:"number",min:"0.000001",step:"any"},{name:"parallelSideB",label:"parallelSideB",type:"number",min:"0.000001",step:"any"},{name:"height",label:"height",type:"number",min:"0.000001",step:"any"}]},
  multiPlotArea:{seoTitle:{bn:"একাধিক প্লটের মোট ক্ষেত্রফল ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Multiple Plot Area Aggregator | Ban-Ind Land Calculator"},seoDescription:{bn:"২ থেকে ৫টি আলাদা প্লটের ক্ষেত্রফল যোগ করে মোট জমির পরিমাণ হিসাব করুন।",en:"Add the areas of two to five separate plots to calculate a combined total."},example:{bn:"উদাহরণ: ১০০, ২৫০ ও ৫০ বর্গমিটারের তিনটি প্লটের মোট ক্ষেত্রফল = ৪০০ বর্গমিটার।",en:"Example: Three plots of 100, 250 and 50 m² have a combined area of 400 m²."},faq:{bn:["কয়টি প্লট যোগ করা যাবে?","এই সংস্করণে ২ থেকে ৫টি আলাদা প্লটের ক্ষেত্রফল যোগ করা যায়। সব মান বর্গমিটারে দিন; overlapping জমি নিজে থেকে বাদ হয় না।"],en:["How many plots can I add?","This version adds 2 to 5 separate plot areas. Enter every value in m²; overlapping land is not automatically removed."]},title:{bn:"একাধিক প্লটের মোট ক্ষেত্রফল",en:"Multiple plot area total"},icon:"Σ",description:"descMultiPlotArea",formula:"formulaMultiPlotArea",fields:[1,2,3,4,5].map(n=>({name:"plotArea"+n,label:"plotArea"+n,type:"number",min:"0.000001",step:"any",required:false}))},
  ownership:{seoTitle:{bn:"মালিকানার অংশের হিসাব ক্যালকুলেটর | Ban-Ind Land Calculator",en:"Land Ownership Share Calculator | Ban-Ind Land Calculator"},seoDescription:{bn:"মোট জমির ক্ষেত্রফল ও আপনার ভগ্নাংশের অংশ দিয়ে জমির পরিমাণ ও মালিকানার হার হিসাব করুন।",en:"Calculate a land share and ownership percentage from total area and a fractional ownership ratio."},example:{bn:"উদাহরণ: মোট জমি ১,০০০ বর্গমিটার এবং অংশ ১/৪ হলে আপনার অংশ = ১,০০০ × ১ ÷ ৪ = ২৫০ বর্গমিটার (২৫%)।",en:"Example: If total land is 1,000 m² and your share is 1/4, your portion is 1,000 × 1 ÷ 4 = 250 m² (25%)."},faq:{bn:["লব ও হর কী বোঝায়?","লব হলো আপনার অংশের সংখ্যা, আর হর হলো মোট সমান অংশের সংখ্যা। লব হরের চেয়ে বেশি হতে পারবে না। এই হিসাব নিজে থেকে আইনি মালিকানা প্রমাণ করে না।"],en:["What do numerator and denominator mean?","The numerator is the number of shares assigned to you; the denominator is the total number of equal shares. The numerator cannot exceed the denominator. This calculation does not prove legal ownership."]},title:{bn:"মালিকানার অংশের হিসাব",en:"Ownership share calculator"},icon:"◉",description:"descOwnership",formula:"formulaOwnership",fields:[
    {name:"totalArea",label:"totalArea",type:"number",min:"0.000001",step:"any"},
    {name:"numerator",label:"numerator",type:"number",min:"1",step:"1"},
    {name:"denominator",label:"denominator",type:"number",min:"1",step:"1"}
  ]}
};
let hindiContentPromise;
async function ensureHindiContent() {
  if (!hindiContentPromise) {
    hindiContentPromise = import("./hindi-content.js").then(({ HINDI_UI, HINDI_TOOL_CONTENT }) => {
      translations.hi = HINDI_UI;
      for (const [toolId, localized] of Object.entries(HINDI_TOOL_CONTENT)) {
        if (!tools[toolId]) continue;
        for (const field of ["title", "seoTitle", "seoDescription", "example", "faq"]) {
          tools[toolId][field].hi = localized[field];
        }
      }
    });
  }
  return hindiContentPromise;
}

let language = ["en", "hi"].includes(document.documentElement.lang) ? document.documentElement.lang : "bn";
const validTools = new Set(["converter","rectangle","triangle","quadrilateral","ownership","polygon","perimeter","rectPerimeter","plotPrice","mapScale","circleArea","trapezoidArea","multiPlotArea"]);
let activeTool = validTools.has(document.body.dataset.tool) ? document.body.dataset.tool : "converter";
let selectedAreaProfile = language === "bn" ? "bangladesh-decimal" : "international";
const form = document.querySelector("#calculator-form");
const resultValue = document.querySelector("#result-value");
const resultDetail = document.querySelector("#result-detail");
let currentResultText = "";
let polygonVertexCount = 4;
let polygonEditorVertices = [];
let polygonPlotTransform = null;
let polygonDragIndex = null;
let plot3DUnmount = null;
function updatePolygonDrag(event){
  if(polygonDragIndex===null||!polygonPlotTransform)return;
  const svg=form.querySelector("#plot-canvas");if(!svg)return;
  const rect=svg.getBoundingClientRect(),px=(event.clientX-rect.left)*600/rect.width,py=(event.clientY-rect.top)*400/rect.height;
  const {scale,midX,midY}=polygonPlotTransform,index=polygonDragIndex;
  svg.dataset.dragMoved="true";
  const x=form.elements.namedItem("x"+(index+1)),y=form.elements.namedItem("y"+(index+1));if(!x||!y)return;
  x.value=String(Number((midX+(px-300)/scale).toFixed(4)));y.value=String(Number((midY-(py-200)/scale).toFixed(4)));
  polygonEditorVertices=readPolygonEditorInputs();
  const points=polygonEditorVertices.map(point=>({x:300+(point.x-midX)*scale,y:200-(point.y-midY)*scale}));
  const shape=svg.querySelector("polygon");if(shape)shape.setAttribute("points",points.map(point=>point.x+","+point.y).join(" "));
  points.forEach((point,i)=>{
    const circle=svg.querySelector('.plot-vertex[data-vertex-index="'+i+'"]'),label=svg.querySelectorAll(".plot-vertex-label")[i];
    if(circle){circle.setAttribute("cx",point.x);circle.setAttribute("cy",point.y);circle.setAttribute("aria-label",t("vertexNumber")+" "+(i+1)+": X "+polygonEditorVertices[i].x+", Y "+polygonEditorVertices[i].y);}
    if(label){label.setAttribute("x",point.x+13);label.setAttribute("y",point.y-13);}
  });
  let invalid=false;try{polygonArea(polygonEditorVertices);}catch{invalid=true;}
  if(shape)shape.setAttribute("class",invalid?"plot-shape plot-shape-invalid":"plot-shape");
  const status=form.querySelector("#plot-status");if(status)status.textContent=invalid?t("plotInvalid"):t("plotReady");
  invalidatePolygonResult();
  window.dispatchEvent(new Event("landcalc:polygonchange"));
}
document.addEventListener("pointermove",updatePolygonDrag,true);
document.addEventListener("mousemove",updatePolygonDrag,true);
document.addEventListener("pointerup",()=>{if(polygonDragIndex!==null){polygonDragIndex=null;const svg=form.querySelector("#plot-canvas");if(svg){delete svg.dataset.dragIndex;delete svg.dataset.dragMoved;}drawPolygonEditor();}});
document.addEventListener("mouseup",()=>{if(polygonDragIndex!==null){polygonDragIndex=null;const svg=form.querySelector("#plot-canvas");if(svg){delete svg.dataset.dragIndex;delete svg.dataset.dragMoved;}drawPolygonEditor();}});
document.addEventListener("pointercancel",()=>{if(polygonDragIndex!==null){polygonDragIndex=null;drawPolygonEditor();}});


function t(key){return translations[language][key] || key;}
function currentAreaUnits(){
  const regional = REGIONAL_AREA_UNIT_PROFILES[selectedAreaProfile]?.units || {};
  return {...AREA_UNITS,...regional};
}
function unitLabel(key){const labels={bn:{sqm:"বর্গমিটার",sqft:"বর্গফুট",acre:"একর",hectare:"হেক্টর",decimal:"শতাংশ / শতক (ডেসিমেল)",shotok:"শতাংশ / শতক",katha:"কাঠা",chotak:"ছটাক",bigha:"বিঘা"},en:{sqm:"Square metres (m²)",sqft:"Square feet (ft²)",acre:"Acres",hectare:"Hectares",decimal:"Decimal / Shotok",shotok:"Shotok / Decimal",katha:"Katha",chotak:"Chotak",bigha:"Bigha"},hi:{sqm:"वर्ग मीटर",sqft:"वर्ग फुट",acre:"एकड़",hectare:"हेक्टेयर",decimal:"शतक / Decimal",shotok:"शतक / Decimal",katha:"कट्ठा",chotak:"छटाक",bigha:"बीघा"}};return labels[language]?.[key]||currentAreaUnits()[key]?.label||key;}
function profileLabel(key){
  if(key === "assam-india") return t("profileAssam");
  if(key === "bangladesh-decimal") return t("profileBangladesh");
  return t("profileInternational");
}
function number(value,maximumFractionDigits=12){return formatNumber(value,maximumFractionDigits,language==="bn"?"bn-BD":language==="hi"?"hi-IN-u-nu-deva":"en-IN");}

function syncCanonicalUrl(){
  const canonical=document.querySelector('link[rel="canonical"]');
  if(canonical)canonical.href=location.href.split("?")[0].split("#")[0];
}

function mountToolPageLinks(){
  const nav=document.querySelector("#tool-tabs");
  if(!nav)return;
  const slugs={
    converter:"area-converter",
    rectangle:"rectangle-area",
    triangle:"triangle-area",
    quadrilateral:"quadrilateral-area",
    ownership:"ownership-share",
    polygon:"polygon-area",
    perimeter:"plot-perimeter",
    rectPerimeter:"rect-perimeter",
    plotPrice:"plot-price-comparison",
    mapScale:"map-scale",
    circleArea:"circle-area",
    trapezoidArea:"trapezoid-area",
    multiPlotArea:"multi-plot-area"
  };
  const siteRoot=location.pathname.match(/^(.*\/Ban-Indlandcalculator\/)/)?.[1]||"/";
  const localePath=language==="bn"?"":language+"/";
  nav.querySelectorAll(".tool-tab[data-tool]").forEach(tab=>{
    const tool=tab.dataset.tool;
    const slug=slugs[tool];
    if(!slug)return;
    if(tab.tagName!=="A"){
      const link=document.createElement("a");
      link.className=tab.className;
      link.dataset.tool=tool;
      link.innerHTML=tab.innerHTML;
      link.setAttribute("aria-label",tab.getAttribute("aria-label")||tab.textContent.trim());
      tab.replaceWith(link);
      tab=link;
    }
    tab.href=`${siteRoot}${localePath}calculators/${slug}.html`;
    tab.classList.toggle("active",tool===(document.body.dataset.tool||"converter"));
    if(document.body.dataset.tool===tool)tab.setAttribute("aria-current","page");
    else tab.removeAttribute("aria-current");
    tab.removeAttribute("aria-pressed");
  });
}

function mountToolSearch(){
  const nav=document.querySelector("#tool-tabs");
  if(!nav || document.querySelector("#tool-search")) return;
  const wrapper=document.createElement("div");
  wrapper.className="tool-search";
  const label=document.createElement("label");
  label.htmlFor="tool-search";
  label.dataset.i18n="toolSearchLabel";
  const input=document.createElement("input");
  input.id="tool-search";
  input.type="search";
  input.autocomplete="off";
  input.addEventListener("keydown",event=>{
    if(event.key==="Escape" && input.value){
      input.value="";
      updateToolSearch();
    }
  });
  input.setAttribute("aria-controls","tool-tabs");
  const status=document.createElement("p");
  status.id="tool-search-status";
  status.setAttribute("role","status");
  status.setAttribute("aria-live","polite");
  wrapper.append(label,input,status);
  nav.insertBefore(wrapper,nav.firstChild);
}
function updateToolSearch(){
  const input=document.querySelector("#tool-search");
  if(!input) return;
  const query=input.value.trim().toLocaleLowerCase().normalize("NFKC");
  const aliases={
    converter:"area unit conversion একক রূপান্তর জমির মাপ",
    rectangle:"আয়তাকার আয়তক্ষেত্র rectangular",
    triangle:"ত্রিভুজ triangular",
    quadrilateral:"চতুর্ভুজ চার বাহু কর্ণ four sides diagonal",
    ownership:"মালিকানা অংশ share fraction",
    polygon:"বহুভুজ সীমানা vertex vertices",
    perimeter:"পরিসীমা boundary circumference",rectPerimeter:"আয়তক্ষেত্র perimeter rectangular boundary",plotPrice:"দাম মূল্য price comparison rate প্রতি বর্গমিটার",mapScale:"মানচিত্রের স্কেল map scale representative fraction distance",circleArea:"বৃত্তাকার বৃত্ত ক্ষেত্রফল circle area radius",trapezoidArea:"ট্রাপিজিয়াম সমান্তরাল বাহু উচ্চতা trapezoid area",multiPlotArea:"একাধিক প্লট জমি যোগফল multiple plot total area"
  };
  const tabs=[...document.querySelectorAll(".tool-tab")];
  const matches=[];
  for(const tab of tabs){
    const haystack=(tab.innerText+" "+tab.dataset.tool+" "+(aliases[tab.dataset.tool]||"")).toLocaleLowerCase().normalize("NFKC");
    const matched=!query || haystack.includes(query);
    tab.hidden=!matched;
    if(matched) matches.push(tab);
  }
  const status=document.querySelector("#tool-search-status");
  status.textContent=query ? (matches.length ? t("toolSearchCount")+" "+matches.length : t("toolSearchEmpty")) : "";
  if(query && matches.length){
    const active=tabs.find(tab=>tab.dataset.tool===activeTool);
    if(active?.hidden){
      activeTool=matches[0].dataset.tool;
      tabs.forEach(tab=>tab.classList.toggle("active",tab===matches[0]));
      renderTool();
    }
  }
}
async function applyLanguage(){
  if (language === "hi") await ensureHindiContent();
  document.documentElement.lang = language;
  const activeDefinition = tools[activeTool];
  const localizedTitle = document.body.dataset.tool ? activeDefinition.seoTitle[language] : t("pageTitle");
  const localizedDescription = document.body.dataset.tool ? activeDefinition.seoDescription[language] : t("pageDescription");
  document.title = localizedTitle;
  const metaDescription = document.querySelector("#meta-description");
  if(metaDescription) metaDescription.content = localizedDescription;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if(ogTitle) ogTitle.content = localizedTitle;
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if(ogDescription) ogDescription.content = localizedDescription;
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if(twitterTitle) twitterTitle.content = localizedTitle;
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if(twitterDescription) twitterDescription.content = localizedDescription;
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if(ogLocale) ogLocale.content = language === "bn" ? "bn_BD" : language === "hi" ? "hi_IN" : "en_US";
  const schemaScripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
  const schemaScript = schemaScripts.find(script => {
    try { return JSON.parse(script.textContent)["@type"] === "WebApplication"; }
    catch { return false; }
  });
  if(schemaScript) {
    try {
      const schema = JSON.parse(schemaScript.textContent);
      schema.inLanguage = language;
      schema.description = localizedDescription;
      schemaScript.textContent = JSON.stringify(schema, null, 2);
    } catch { /* Keep the original structured data if parsing fails. */ }
  }
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder);});
  const languageButton = document.querySelector("#language-toggle");
  const languageLabel = language==="bn"?"English":language==="en"?"हिन्दी":"বাংলা";
  languageButton.textContent = languageLabel;
  languageButton.setAttribute("aria-label", languageLabel + (language==="bn"?" language":" ভাষা"));
  document.querySelector("#tool-count").textContent=t("toolCount");
  const searchInput=document.querySelector("#tool-search");
  if(searchInput) searchInput.placeholder=t("toolSearchPlaceholder");
  renderTool();
  updateToolSearch();
}
function renderTool(){
  let converterSourceNote=null;
  if(plot3DUnmount){plot3DUnmount();plot3DUnmount=null;}
  currentResultText = "";
  const tool=tools[activeTool];
  document.querySelector("#tool-title").textContent=tool.title[language];
  document.querySelector("#tool-kicker").textContent=t("toolKicker");
  document.querySelector("#tool-icon").textContent=tool.icon;
  document.querySelector("#tool-description").textContent=t(tool.description);
  const calculatorHeroTitle=document.querySelector("#calculator-hero-title");
  const calculatorHeroDescription=document.querySelector("#calculator-hero-description");
  if(document.body.dataset.tool && calculatorHeroTitle)calculatorHeroTitle.textContent=tool.title[language];
  if(document.body.dataset.tool && calculatorHeroDescription)calculatorHeroDescription.textContent=t(tool.description);
  document.querySelector("#formula-explanation").textContent=t(tool.formula);
  document.querySelector("#worked-example").textContent=tool.example[language];
  document.querySelector("#faq-question").textContent=tool.faq[language][0];
  document.querySelector("#faq-answer").textContent=tool.faq[language][1];
  document.querySelectorAll(".tool-tab").forEach(tab => { const selected = tab.dataset.tool === activeTool; tab.classList.toggle("active", selected); if (document.body.dataset.tool && selected) tab.setAttribute("aria-current", "page"); else tab.removeAttribute("aria-current"); tab.removeAttribute("aria-pressed"); });
  form.setAttribute("aria-labelledby","tool-title");
  form.innerHTML="";
  const grid=document.createElement("div");grid.className="form-grid";
  const fields = activeTool === "polygon" ? Array.from({length:polygonVertexCount},(_,i)=>({name:`x${i+1}`,label:`x${i+1}`,type:"number",step:"any"})).flatMap(field=>[field,{...field,name:field.name.replace("x","y"),label:field.label.replace("x","y")}]) : tool.fields;
  for(const field of fields){
    const wrap=document.createElement("div");wrap.className="field";
    const label=document.createElement("label");label.htmlFor=`field-${field.name}`;label.textContent=t(field.label);wrap.append(label);
    let input;
    if(field.type==="select"){
      input=document.createElement("select");
      const options = field.name === "profile" ? field.options : (field.name === "from" || field.name === "to") ? Object.keys(currentAreaUnits()) : field.options;
      for(const key of options){const option=document.createElement("option");option.value=key;option.textContent=field.name === "profile" ? profileLabel(key) : unitLabel(key);input.append(option);}
      input.value=field.name === "profile" ? selectedAreaProfile : field.name === "from" ? (field.default && currentAreaUnits()[field.default] ? field.default : options[0]) : field.default || options[0];
      for(const option of input.options) option.defaultSelected=option.value===input.value;
    }else{
      input=document.createElement("input");input.type="number";input.min=field.min;input.step=field.step;input.inputMode="decimal";input.placeholder=field.label;input.value=field.default||"";
      input.defaultValue=field.default||"";
    }
    input.id=`field-${field.name}`;input.name=field.name;input.required=field.required!==false;
      if(field.type==="number" && !field.min && activeTool!=="polygon") input.min="0";
      wrap.append(input);grid.append(wrap);
  }
  form.append(grid);
  if(activeTool === "converter"){
    const profileSelect=form.elements.namedItem("profile");
    const howTo=document.createElement("p");howTo.className="unit-helper";howTo.id="unit-converter-help";howTo.textContent=t("converterHowTo");form.append(howTo);
    const sourceNote=document.createElement("p");sourceNote.className="unit-profile-note";sourceNote.id="unit-profile-note";
    const refreshProfileNote=()=>{
      const profile=REGIONAL_AREA_UNIT_PROFILES[selectedAreaProfile];
      sourceNote.textContent=selectedAreaProfile === "international" ? t("profileNoticeInternational") : selectedAreaProfile === "bangladesh-decimal" ? (language === "hi" ? "बांग्लादेश के प्रचलित मान: 1 Katha = 720, 1 Chotak = 45, 1 Bigha = 14,400 और 1 Shotok = 435.6 वर्ग फुट। Kani/Gonda आदि के मान स्रोतों में अलग हैं, इसलिए शामिल नहीं हैं। दस्तावेज़ से मिलान करें। " : t("profileNoticeBangladesh") + " ") : t("profileNoticeAssam") + " ";
      if(profile){
        const link=document.createElement("a");link.href=profile.source;link.target="_blank";link.rel="noopener noreferrer";link.textContent=t("profileSource");sourceNote.append(link);
      }
    };
    const refreshUnitOptions=()=>{
      for(const name of ["from","to"]){
        const select=form.elements.namedItem(name),previous=select.value,keys=Object.keys(currentAreaUnits());
        select.replaceChildren(...keys.map(key=>{const option=document.createElement("option");option.value=key;option.textContent=unitLabel(key);return option;}));
        select.value=keys.includes(previous)?previous:(name === "from" ? "shotok" : "sqft");
      }
      refreshProfileNote();
    };
    profileSelect.addEventListener("change",()=>{selectedAreaProfile=profileSelect.value;for(const option of profileSelect.options)option.defaultSelected=option.value===selectedAreaProfile;refreshUnitOptions();});
    refreshProfileNote();converterSourceNote=sourceNote;
  }
  if(activeTool === "polygon"){
    const designer=document.createElement("section");designer.className="plot-designer";
    const heading=document.createElement("h3");heading.id="plot-designer-title";heading.textContent=t("plotDesigner");
    const hint=document.createElement("p");hint.className="plot-designer-hint";hint.textContent=t("plotHint");
    const keyboardHint=document.createElement("p");keyboardHint.className="plot-keyboard-hint";keyboardHint.textContent=t("plotKeyboardHint");
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.id="plot-canvas";svg.setAttribute("viewBox","0 0 600 400");svg.setAttribute("role","group");svg.setAttribute("aria-labelledby","plot-designer-title");
    const status=document.createElement("p");status.id="plot-status";status.className="plot-status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
    const notice=document.createElement("small");notice.className="plot-disclaimer";notice.textContent=t("plotNotice");
    designer.append(heading,hint,keyboardHint,svg,status,notice);
    const previewButton=document.createElement("button");previewButton.type="button";previewButton.className="secondary-button plot-3d-open";previewButton.textContent=t("plot3dLoad");
    const previewHost=document.createElement("div");previewHost.className="plot-3d-host";previewHost.id="plot-3d-host";
    previewButton.addEventListener("click",async()=>{
      previewButton.disabled=true;
      try{
        const module=await import("./plot-3d.js");
        plot3DUnmount=module.mountPlot3D(previewHost,()=>readPolygonEditorInputs(),()=>resultValue.textContent,()=>language,form,points=>{try{polygonArea(points);return true;}catch{return false;}});
        previewButton.hidden=true;
      }catch(error){
        previewButton.disabled=false;
        const failure=document.createElement("p");failure.className="plot-3d-status";failure.setAttribute("role","alert");failure.textContent=t("plot3dFailure");previewHost.replaceChildren(failure);
      }
    });
    designer.append(previewButton,previewHost);form.append(designer);
    const partition=document.createElement("fieldset");partition.className="partition-tools";
    const partitionLegend=document.createElement("legend");partitionLegend.textContent=t("partitionTitle");
    const partitionGrid=document.createElement("div");partitionGrid.className="partition-grid";
    const partitionFields=[["cutX1","partitionStartX"],["cutY1","partitionStartY"],["cutX2","partitionEndX"],["cutY2","partitionEndY"]];
    for(const [name,labelKey] of partitionFields){
      const wrap=document.createElement("div");wrap.className="field";
      const label=document.createElement("label");label.htmlFor="field-"+name;label.textContent=t(labelKey);
      const input=document.createElement("input");input.type="number";input.step="any";input.inputMode="decimal";input.name=name;input.id="field-"+name;input.autocomplete="off";
      wrap.append(label,input);partitionGrid.append(wrap);
    }
    const splitButton=document.createElement("button");splitButton.type="button";splitButton.className="secondary-button";splitButton.dataset.action="split-plot";splitButton.textContent=t("partitionAction");
    const partitionStatus=document.createElement("p");partitionStatus.id="partition-status";partitionStatus.className="partition-status";partitionStatus.setAttribute("role","status");partitionStatus.setAttribute("aria-live","polite");
    partition.append(partitionLegend,partitionGrid,splitButton,partitionStatus);form.append(partition);
    polygonEditorVertices=readPolygonEditorInputs();drawPolygonEditor();
    const beginPolygonDrag=(event,activeSvg)=>{
      activeSvg.dataset.pointerDown="received";
      if(polygonDragIndex!==null){activeSvg.dataset.dragBlocked="already-dragging";return;}
      if(!polygonPlotTransform){activeSvg.dataset.dragBlocked="missing-transform";return;}
      if(polygonEditorVertices.length!==polygonVertexCount){activeSvg.dataset.dragBlocked="vertex-count-mismatch:"+polygonEditorVertices.length+"/"+polygonVertexCount;return;}
      delete activeSvg.dataset.dragBlocked;
      const handle=event.target.closest?.(".plot-vertex, .plot-vertex-hit");
      let nearest=handle?Number(handle.dataset.vertexIndex):-1;
      if(nearest<0){
        const rect=activeSvg.getBoundingClientRect(),px=(event.clientX-rect.left)*600/rect.width,py=(event.clientY-rect.top)*400/rect.height;
        const {scale,midX,midY}=polygonPlotTransform;
        let nearestDistance=Infinity;
        polygonEditorVertices.forEach((point,index)=>{
          const vx=300+(point.x-midX)*scale,vy=200-(point.y-midY)*scale,distance=(vx-px)**2+(vy-py)**2;
          if(distance<nearestDistance){nearest=index;nearestDistance=distance;}
        });
        activeSvg.dataset.nearestDistance=String(Math.sqrt(nearestDistance));
        activeSvg.dataset.pointerCoordinates=px.toFixed(2)+","+py.toFixed(2);
        activeSvg.dataset.svgRect=rect.width.toFixed(2)+","+rect.height.toFixed(2);
        if(nearestDistance>34**2)nearest=-1;
      }
      activeSvg.dataset.nearestVertex=String(nearest);
      if(nearest>=0&&nearest<polygonEditorVertices.length){
        polygonDragIndex=nearest;
        activeSvg.dataset.dragIndex=String(nearest);
        delete activeSvg.dataset.dragMoved;
        event.preventDefault();
        if(event.pointerId!==undefined&&activeSvg.setPointerCapture){
          try{activeSvg.setPointerCapture(event.pointerId);}catch{}
        }
      }
    };
    // Bind drag start directly to the current SVG; document-level move/up handlers
    // continue to track the pointer after it leaves the visible vertex handle.
    svg.addEventListener("pointerdown",event=>beginPolygonDrag(event,svg));
    svg.addEventListener("mousedown",event=>{if(polygonDragIndex===null)beginPolygonDrag(event,svg);});
    svg.addEventListener("keydown",event=>{
      const target=event.target.closest(".plot-vertex[data-vertex-index]");
      if(!target||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key))return;
      event.preventDefault();
      const index=Number(target.dataset.vertexIndex),step=event.shiftKey?10:1;
      const x=form.elements.namedItem("x"+(index+1)),y=form.elements.namedItem("y"+(index+1));
      if(!x||!y)return;
      if(event.key==="ArrowLeft")x.value=String(Number(x.value)-step);
      if(event.key==="ArrowRight")x.value=String(Number(x.value)+step);
      if(event.key==="ArrowUp")y.value=String(Number(y.value)+step);
      if(event.key==="ArrowDown")y.value=String(Number(y.value)-step);
      polygonEditorVertices=readPolygonEditorInputs();drawPolygonEditor();invalidatePolygonResult();
      svg.querySelector(`.plot-vertex[data-vertex-index="${index}"]`)?.focus();
    });
  }
  if(activeTool === "polygon"){
    const vertexActions=document.createElement("div");vertexActions.className="vertex-actions";
    const add=document.createElement("button");add.type="button";add.className="secondary-button";add.dataset.action="add-vertex";add.textContent=t("addVertex");add.disabled=polygonVertexCount>=12;
    const remove=document.createElement("button");remove.type="button";remove.className="secondary-button";remove.dataset.action="remove-vertex";remove.textContent=t("removeVertex");remove.disabled=polygonVertexCount<=3;
    const hint=document.createElement("small");hint.className="vertex-limit";hint.textContent=`${t("vertexLimit")} ${polygonVertexCount}/12`;
    vertexActions.append(add,remove,hint);form.append(vertexActions);
  }
  const actions=document.createElement("div");actions.className="form-actions";
  const button=document.createElement("button");button.type="submit";button.className="primary-button";button.textContent=t("calculate");actions.append(button);
  const reset=document.createElement("button");reset.type="button";reset.className="secondary-button";reset.dataset.action="reset";reset.textContent=t("reset");actions.append(reset);
  const copy=document.createElement("button");copy.type="button";copy.className="secondary-button";copy.dataset.action="copy";copy.textContent=t("copyResult");copy.disabled=true;actions.append(copy);
  const error=document.createElement("span");error.className="form-error";error.id="form-error";error.setAttribute("role","alert");error.setAttribute("aria-atomic","true");actions.append(error);form.append(actions);if(converterSourceNote)form.append(converterSourceNote);
  resultValue.textContent="—";resultDetail.textContent=t("resultHint");
}
function invalidatePolygonResult(){
  currentResultText="";
  resultValue.textContent="—";
  resultDetail.textContent=t("resultHint");
  const copyButton=form.querySelector('[data-action="copy"]');
  if(copyButton)copyButton.disabled=true;
  const error=form.querySelector("#form-error");
  if(error)error.textContent="";
}
function readPolygonEditorInputs(){
  const points=[];
  for(let i=1;i<=polygonVertexCount;i++){
    const x=form.elements.namedItem("x"+i)?.value??"",y=form.elements.namedItem("y"+i)?.value??"";
    if(x.trim()===""||y.trim()===""||!Number.isFinite(Number(x))||!Number.isFinite(Number(y)))return [];
    points.push({x:Number(x),y:Number(y)});
  }
  return points;
}
function drawPolygonEditor(){
  const svg=form.querySelector("#plot-canvas"),status=form.querySelector("#plot-status");
  if(!svg||!status)return;
  svg.replaceChildren();
  const ns="http://www.w3.org/2000/svg";
  const defs=document.createElementNS(ns,"defs"),pattern=document.createElementNS(ns,"pattern");
  pattern.id="plot-grid";pattern.setAttribute("width","25");pattern.setAttribute("height","25");pattern.setAttribute("patternUnits","userSpaceOnUse");
  const gridPath=document.createElementNS(ns,"path");gridPath.setAttribute("d","M 25 0 L 0 0 0 25");gridPath.setAttribute("class","plot-grid-line");pattern.append(gridPath);defs.append(pattern);svg.append(defs);
  const bg=document.createElementNS(ns,"rect");bg.setAttribute("width","600");bg.setAttribute("height","400");bg.setAttribute("fill","url(#plot-grid)");svg.append(bg);
  if(polygonEditorVertices.length!==polygonVertexCount){polygonPlotTransform=null;status.textContent=t("plotEmpty");return;}
  let invalid=false;
  try{polygonArea(polygonEditorVertices);}catch{invalid=true;}
  const xs=polygonEditorVertices.map(p=>p.x),ys=polygonEditorVertices.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const scale=320/Math.max(maxX-minX,maxY-minY,1),midX=(minX+maxX)/2,midY=(minY+maxY)/2;
  polygonPlotTransform={scale,midX,midY};
  const points=polygonEditorVertices.map(p=>({x:300+(p.x-midX)*scale,y:200-(p.y-midY)*scale}));
  const shape=document.createElementNS(ns,"polygon");shape.setAttribute("points",points.map(p=>p.x+","+p.y).join(" "));shape.setAttribute("class",invalid?"plot-shape plot-shape-invalid":"plot-shape");svg.append(shape);
  const cutInputs=["cutX1","cutY1","cutX2","cutY2"].map(name=>form.elements.namedItem(name));
  if(cutInputs.length===4&&cutInputs.every(input=>input&&input.value.trim()!=="")){
    try{
      const split=splitPolygonByLine(polygonEditorVertices,{x:Number(cutInputs[0].value),y:Number(cutInputs[1].value)},{x:Number(cutInputs[2].value),y:Number(cutInputs[3].value)});
      const line=document.createElementNS(ns,"line");
      const first=split.cutIntersections[0],second=split.cutIntersections[1];
      line.setAttribute("x1",300+(first.x-midX)*scale);line.setAttribute("y1",200-(first.y-midY)*scale);
      line.setAttribute("x2",300+(second.x-midX)*scale);line.setAttribute("y2",200-(second.y-midY)*scale);
      line.setAttribute("class","plot-partition-line");line.setAttribute("aria-hidden","true");svg.append(line);
    }catch{/* Invalid/incomplete cuts are reported when the user runs the split action. */}
  }
  points.forEach((p,i)=>{
    // Larger transparent target improves touch precision without changing the visible handle.
    const hit=document.createElementNS(ns,"circle");hit.setAttribute("cx",p.x);hit.setAttribute("cy",p.y);hit.setAttribute("r","34");hit.setAttribute("class","plot-vertex-hit");hit.dataset.vertexIndex=String(i);hit.setAttribute("aria-hidden","true");hit.setAttribute("focusable","false");svg.append(hit);
    const circle=document.createElementNS(ns,"circle");circle.setAttribute("cx",p.x);circle.setAttribute("cy",p.y);circle.setAttribute("r","10");circle.setAttribute("class","plot-vertex");circle.dataset.vertexIndex=String(i);circle.setAttribute("tabindex","0");circle.setAttribute("role","button");circle.setAttribute("aria-label",`${t("vertexNumber")} ${i+1}: X ${polygonEditorVertices[i].x}, Y ${polygonEditorVertices[i].y}`);svg.append(circle);
    const label=document.createElementNS(ns,"text");label.setAttribute("x",p.x+13);label.setAttribute("y",p.y-13);label.setAttribute("class","plot-vertex-label");label.textContent=String(i+1);svg.append(label);
  });
  status.textContent=invalid?t("plotInvalid"):t("plotReady");
  window.dispatchEvent(new Event("landcalc:polygonchange"));
}
function read(name){
  const input=form.elements.namedItem(name);
  const labels={amount:"Area",length:"Length",width:"Width",base:"Base",height:"Height",
    a:"Side A",b:"Side B",c:"Side C",d:"Side D",diagonal:"Diagonal",
    totalArea:"Total area",numerator:"Share numerator",denominator:"Share denominator",
    side1:"Side 1",side2:"Side 2",side3:"Side 3",side4:"Side 4",areaA:"Plot A area",priceA:"Plot A price",areaB:"Plot B area",priceB:"Plot B price",mapLength:"Map distance",scaleDenominator:"Scale denominator",radius:"Radius",parallelSideA:"Parallel side A",parallelSideB:"Parallel side B",plotArea1:"Plot area 1",plotArea2:"Plot area 2",plotArea3:"Plot area 3",plotArea4:"Plot area 4",plotArea5:"Plot area 5"};
  if(!input || input.value.trim()==="") throw new Error(`${labels[name]||name} must be a number greater than zero.`);
  return Number(input.value);
}
function readCoordinate(name){const input=form.elements.namedItem(name);if(!input||input.value.trim()==="")throw new Error(`Coordinate ${name.toUpperCase()} is required.`);return Number(input.value);}
function showResult(value,detail){
  currentResultText = [value,detail].filter(Boolean).join("\n");
  resultValue.textContent=value;resultDetail.textContent=detail;
  const inputValues=Object.fromEntries([...form.querySelectorAll("input[name],select[name]")].map(input=>[input.name,input.value]));
  window.dispatchEvent(new CustomEvent("landcalc:result",{detail:{tool:activeTool,title:document.querySelector("#tool-title")?.textContent||activeTool,inputs:inputValues,result:String(value),detail:String(detail||""),formula:document.querySelector("#formula-explanation")?.textContent||"",example:document.querySelector("#worked-example")?.textContent||"",faqQuestion:document.querySelector("#faq-question")?.textContent||"",faqAnswer:document.querySelector("#faq-answer")?.textContent||"",disclaimer:document.querySelector(".notice p")?.textContent||"",language,createdAt:Date.now()}}));
  const copyButton=form.querySelector('[data-action="copy"]');
  if(copyButton) copyButton.disabled=false;
}
function focusInvalidField(message){
  const coordinate = message.match(/Coordinate ([XY](?:[1-9]|1[0-2])) is required/i);
  const numberedSide = message.match(/^Side ([1-4])/i);
  const vertex = message.match(/Vertex ([1-9]|1[0-2]) must have finite/i);
  const fieldByMessage = [
    [/Share numerator|cannot exceed|whole numbers/, "numerator"],
    [/Share denominator/, "denominator"],
    [/Total area/, "totalArea"],
    [/^Area/, activeTool === "converter" ? "amount" : "totalArea"],
    [/Length/, "length"], [/Width/, "width"], [/Base/, "base"], [/Height/, "height"],
    [/^Side A/, "a"], [/^Side B/, "b"], [/^Side C/, "c"], [/^Side D/, "d"],
    [/^Plot A area/, "areaA"], [/^Plot A price/, "priceA"],
    [/^Plot B area/, "areaB"], [/^Plot B price/, "priceB"],
    [/^Map length/, "mapLength"], [/^Scale denominator/, "scaleDenominator"], [/^Diagonal/, "diagonal"], [/^Radius/, "radius"], [/^Parallel side A/, "parallelSideA"], [/^Parallel side B/, "parallelSideB"], [/^Plot area 1/, "plotArea1"], [/^Plot area 2/, "plotArea2"], [/^Plot area 3/, "plotArea3"], [/^Plot area 4/, "plotArea4"], [/^Plot area 5/, "plotArea5"]
  ];
  const match = fieldByMessage.find(([pattern]) => pattern.test(message));
  const fieldName = coordinate ? coordinate[1].toLowerCase()
    : numberedSide ? `side${numberedSide[1]}`
    : vertex ? `x${vertex[1]}`
    : match ? match[1] : null;
  const firstEmptyPlotField = activeTool === "multiPlotArea" && message.includes("between two and five")
    ? [...form.querySelectorAll('input[name^="plotArea"]')].find(input => !input.value.trim())
    : null;
  const field = firstEmptyPlotField || (fieldName ? form.querySelector(`#field-${fieldName}`) : form.querySelector("input, select"));
  if (!field || typeof field.focus !== "function") return;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", "form-error");
  field.focus();
}
form.addEventListener("input", event=>{
  if (event.target.matches("input, select")) {
    const error=document.querySelector("#form-error");
    if(error) error.textContent="";
    event.target.removeAttribute("aria-invalid");
    event.target.removeAttribute("aria-describedby");
    const copyButton=form.querySelector('[data-action="copy"]');
    if(copyButton) copyButton.disabled=true;
    currentResultText = "";
    resultValue.textContent="—";
    resultDetail.textContent=t("resultHint");
    if(activeTool==="polygon"){
      polygonEditorVertices=readPolygonEditorInputs();drawPolygonEditor();
      const partitionStatus=form.querySelector("#partition-status");if(partitionStatus)partitionStatus.textContent="";
    }
  }
});
form.addEventListener("click",async event=>{
  const action=event.target.closest("[data-action]")?.dataset.action;
  if(action==="add-vertex" || action==="remove-vertex"){
    if(action==="add-vertex" && polygonVertexCount<12) polygonVertexCount++;
    if(action==="remove-vertex" && polygonVertexCount>3) polygonVertexCount--;
    const previous=Object.fromEntries([...form.querySelectorAll("input[name]")].map(input=>[input.name,input.value]));
    renderTool();
    for(const [name,value] of Object.entries(previous)){const input=form.elements.namedItem(name);if(input)input.value=value;}
    if(activeTool==="polygon"){polygonEditorVertices=readPolygonEditorInputs();drawPolygonEditor();}
    form.querySelector(`#field-x${polygonVertexCount}`)?.focus();
  }else if(action==="split-plot"){
    const error=form.querySelector("#form-error");
    try{
      const points=readPolygonEditorInputs();
      const values=["cutX1","cutY1","cutX2","cutY2"].map(name=>form.elements.namedItem(name)?.value.trim()??"");
      if(values.some(value=>value===""))throw new Error("Cut line needs two finite coordinate points.");
      const split=splitPolygonByLine(points,{x:Number(values[0]),y:Number(values[1])},{x:Number(values[2]),y:Number(values[3])});
      showResult(`${t("partitionA")}: ${number(split.parts[0].area)} m² • ${t("partitionB")}: ${number(split.parts[1].area)} m²`,`${t("partitionTotal")}: ${number(split.originalArea)} m² • ${t("area")}: ${number(split.parts[0].area+split.parts[1].area)} m²`);
      const status=form.querySelector("#partition-status");if(status)status.textContent=t("partitionTotal")+": "+number(split.originalArea)+" m²";
      window.dispatchEvent(new CustomEvent("landcalc:partition",{detail:{vertices:points.map(point=>({x:point.x,y:point.y})),lineStart:{x:Number(values[0]),y:Number(values[1])},lineEnd:{x:Number(values[2]),y:Number(values[3])},originalArea:split.originalArea,parts:split.parts.map(part=>({vertices:part.vertices.map(point=>({x:point.x,y:point.y})),area:part.area}))}}));
    }catch(err){
      invalidatePolygonResult();
      if(error)error.textContent=t("partitionInvalid");
      const status=form.querySelector("#partition-status");if(status)status.textContent=t("partitionInvalid");
    }
  }else if(action==="reset"){
    form.reset();
    form.querySelectorAll("[aria-invalid=true]").forEach(field=>{
      field.removeAttribute("aria-invalid");field.removeAttribute("aria-describedby");
    });
    const error=document.querySelector("#form-error");if(error)error.textContent="";
    const partitionStatus=form.querySelector("#partition-status");if(partitionStatus)partitionStatus.textContent="";
    const copyButton=form.querySelector('[data-action="copy"]');if(copyButton)copyButton.disabled=true;
    currentResultText = "";
    resultValue.textContent="—";resultDetail.textContent=t("resultHint");
    form.querySelector("input, select")?.focus();
  }else if(action==="copy"){
    const copyButton=form.querySelector('[data-action="copy"]');
    if(!copyButton||copyButton.disabled)return;
    const textToCopy=currentResultText;
    try{
      if(!navigator.clipboard?.writeText)throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(textToCopy);
      resultDetail.textContent=t("copied");
    }catch{
      resultDetail.textContent=t("copyUnavailable");
    }
  }
});
window.addEventListener("landcalc:read-polygon-geometry",event=>{
  const {resolve,reject}=event.detail||{};
  try{
    const vertices=readPolygonEditorInputs();
    if(vertices.length<3) throw new Error("Enter a valid polygon before saving its boundary.");
    resolve?.({vertices,area:polygonArea(vertices)});
  }catch(error){reject?.(error);}
});
window.addEventListener("landcalc:restore",event=>{
  const record=event.detail||{};
  if(!validTools.has(record.tool))return;
  const tab=document.querySelector(`.tool-tab[data-tool="${record.tool}"]`);
  if(!tab)return;
  window.dispatchEvent(new CustomEvent("landcalc:select-tool",{detail:{tool:record.tool}}));
  if(record.inputs&&typeof record.inputs==="object"){
    // Restore the profile first so its unit options exist before restoring from/to.
    if(record.inputs.profile && form.elements.namedItem("profile")){
      const profile=form.elements.namedItem("profile");
      profile.value=String(record.inputs.profile);
      profile.dispatchEvent(new Event("change",{bubbles:true}));
    }
    for(const [name,value] of Object.entries(record.inputs)){
      if(name==="profile")continue;
      const input=form.elements.namedItem(name);if(input)input.value=String(value);
    }
    const first=form.querySelector("input,select");if(first)first.dispatchEvent(new Event("input",{bubbles:true}));
  }
});
form.addEventListener("submit",event=>{
  event.preventDefault();
  const error=document.querySelector("#form-error");error.textContent="";
  currentResultText="";
  resultValue.textContent="—";
  resultDetail.textContent=t("resultHint");
  const copyButton=form.querySelector('[data-action="copy"]');
  if(copyButton) copyButton.disabled=true;
  form.querySelectorAll("[aria-invalid=true]").forEach(field=>{
    field.removeAttribute("aria-invalid");field.removeAttribute("aria-describedby");
  });
  try{
    let value,detail;
    if(activeTool==="converter"){
      const from=form.elements.from.value,to=form.elements.to.value;
      const profile=REGIONAL_AREA_UNIT_PROFILES[selectedAreaProfile] || null;
      value=profile ? convertAreaWithProfile(read("amount"),from,to,profile) : convertArea(read("amount"),from,to);
      const scope=profile ? (language==="hi" ? (selectedAreaProfile === "assam-india" ? " • केवल असम, भारत" : " • केवल बांग्लादेश") : ` • ${profile.jurisdiction} only`) : "";
      showResult(`${number(value)} ${unitLabel(to)}`,`${number(read("amount"))} ${unitLabel(from)} = ${number(value)} ${unitLabel(to)}${scope}`);
      return;
    }
    if(activeTool==="rectPerimeter"){
      value=rectangularPerimeter(read("length"),read("width"));
      showResult(`${number(value)} m`,language==="hi"?t("resultRectPerimeter"):language==="bn"?"আয়তাকার জমির মোট পরিসীমা":"Total rectangular plot perimeter");return;
    }
    if(activeTool==="mapScale"){
      const distance=mapScaleGroundDistance(read("mapLength"),read("scaleDenominator"));
      showResult(`${number(distance)} m`,language==="hi"?`ज़मीनी दूरी: ${number(distance/1000,6)} km • पैमाना 1:${number(read("scaleDenominator"),0)}`:`${number(distance/1000,6)} km • 1:${number(read("scaleDenominator"),0)}`);return;
    }
    if(activeTool==="circleArea"){
      value=circleArea(read("radius"));
      showResult(`${number(value)} m²`,language==="hi"?t("resultCircleArea"):language==="bn"?"বৃত্তাকার ক্ষেত্রফল • π × r²":"Circular area • π × r²");return;
    }
    if(activeTool==="trapezoidArea"){
      value=trapezoidArea(read("parallelSideA"),read("parallelSideB"),read("height"));
      showResult(`${number(value)} m²`,language==="hi"?t("resultTrapezoidArea"):language==="bn"?"ট্রাপিজিয়ামের ক্ষেত্রফল":"Trapezoid area");return;
    }
    if(activeTool==="multiPlotArea"){
      const plotInputs=[...form.querySelectorAll('input[name^="plotArea"]')];
      const areas=plotInputs.map(input=>input.value.trim()).filter(Boolean);
      if(areas.length<2){
        error.textContent=t("errorAggregateCount");
        const firstEmpty=plotInputs.find(input=>!input.value.trim());
        if(firstEmpty){
          firstEmpty.setAttribute("aria-invalid","true");
          firstEmpty.setAttribute("aria-describedby","form-error");
          firstEmpty.focus();
        }
        return;
      }
      value=aggregatePlotAreas(areas);
      showResult(`${number(value)} m²`,language==="hi"?`${areas.length} ${t("resultMultiPlot")}`:language==="bn"?`${areas.length}টি প্লটের মোট ক্ষেত্রফল`:`Combined area of ${areas.length} plots`);return;
    }
    if(activeTool==="plotPrice"){
      const comparison=plotPriceComparison(read("areaA"),read("priceA"),read("areaB"),read("priceB"));
      const winner=comparison.lowerCostPlot==="equal"?(language==="hi"?t("resultPriceEqual"):language==="bn"?"দুই প্লটের প্রতি m² দাম সমান":"Both plots have the same unit price"):(language==="hi"?`${t("resultPriceLower")} ${comparison.lowerCostPlot}`:language==="bn"?`প্রতি m² হিসেবে তুলনামূলক কম দাম: প্লট ${comparison.lowerCostPlot}`:`Lower price per m²: Plot ${comparison.lowerCostPlot}`);
      showResult(`${number(comparison.pricePerSquareMetreA)} /m² vs ${number(comparison.pricePerSquareMetreB)} /m²`,`${winner} • ${language==="hi"?"अंतर":language==="bn"?"পার্থক্য":"Difference"}: ${number(comparison.differencePerSquareMetre)} /m²`);return;
    }
    if(activeTool==="rectangle"){
      value=rectangleArea(read("length"),read("width"));detail=`${t("area")}: ${number(value)} m²`;
    }else if(activeTool==="triangle"){
      value=triangleAreaFromBaseHeight(read("base"),read("height"));detail=`${t("area")}: ${number(value)} m²`;
    }else if(activeTool==="quadrilateral"){
      value=quadrilateralAreaFromDiagonal(read("a"),read("b"),read("c"),read("d"),read("diagonal"));detail=`${t("area")}: ${number(value)} m²`;
    }else if(activeTool==="polygon"){
      value=polygonArea(Array.from({length:polygonVertexCount},(_,i)=>i+1).map(n=>({x:readCoordinate("x"+n),y:readCoordinate("y"+n)})));detail=`${t("area")}: ${number(value)} m²`;
    }else if(activeTool==="perimeter"){
      value=polygonPerimeter([1,2,3,4].map(n=>read("side"+n)));
      showResult(`${number(value)} m`,language==="hi"?t("resultPerimeter"):language==="bn"?"মোট সীমানার দৈর্ঘ্য":"Total boundary length");return;
    }else{
      const result=ownershipArea(read("totalArea"),read("numerator"),read("denominator"));
      showResult(`${number(result.area)} m²`,`${t("owned")}: ${number(result.area)} m² • ${t("percent")}: ${number(result.percentage,2)}%`);
      return;
    }
    showResult(`${number(value)} m²`,detail);
  }catch(err){
    const message=err.message||"";
    if(message.includes("between two and five")) error.textContent=t("errorAggregateCount");
    else if(message.includes("greater than zero")) error.textContent=t("errorPositive");
    else if(message.includes("Unsupported area unit")) error.textContent=t("errorUnit");
    else if(message.includes("cannot form a triangle")) error.textContent=t("errorTriangle");
    else if(message.includes("Scale denominator")) error.textContent=t("errorScale");
    else if(message.includes("Share numerator")) error.textContent=t("errorShareNumerator");
    else if(message.includes("Share denominator")) error.textContent=t("errorShareDenominator");
    else if(message.includes("cannot exceed")) error.textContent=t("errorShareRange");
    else if(message.includes("Coordinate") || message.includes("finite x and y")) error.textContent=t("errorCoordinates");
    else if(message.includes("outside the supported numeric range")) error.textContent=t("errorRange");
    else if(message.includes("Self-intersecting") || message.includes("Polygon area result") || message.includes("Consecutive polygon vertices")) error.textContent=t("errorPolygon");
    else error.textContent=t("errorResult");
    focusInvalidField(message);
  }
});
mountToolSearch();
document.querySelector("#tool-search").addEventListener("input",updateToolSearch);
// Calculator anchors use native document navigation so every tool opens its own HTML page.
window.addEventListener("popstate",async()=>{
  const match=location.pathname.match(/\/calculators\/([^/]+)\.html$/);
  const slugToTool={ "area-converter":"converter","rectangle-area":"rectangle","triangle-area":"triangle","quadrilateral-area":"quadrilateral","ownership-share":"ownership","polygon-area":"polygon","plot-perimeter":"perimeter","rect-perimeter":"rectPerimeter","plot-price-comparison":"plotPrice","map-scale":"mapScale","circle-area":"circleArea","trapezoid-area":"trapezoidArea","multi-plot-area":"multiPlotArea" };
  const locale=location.pathname.includes("/hi/")?"hi":location.pathname.includes("/en/")?"en":"bn";
  language=locale;
  await applyLanguage();
  activeTool=match ? (slugToTool[match[1]]||"converter") : "converter";
  if(match)document.body.dataset.tool=activeTool;else delete document.body.dataset.tool;
  renderTool();
  mountToolPageLinks();
  syncCanonicalUrl();
  updateToolSearch();
});
window.addEventListener("landcalc:select-tool",event=>{
  const tool=event.detail?.tool;
  if(!validTools.has(tool))return;
  activeTool=tool;
  renderTool();
  mountToolPageLinks();
  updateToolSearch();
});
document.querySelector("#language-toggle").addEventListener("click",async()=>{
  language=({bn:"en",en:"hi",hi:"bn"})[language];
  await applyLanguage();
  mountToolPageLinks();
  if(document.body.dataset.tool){
    const activeLink=document.querySelector(`.tool-tab[data-tool="${activeTool}"]`);
    if(activeLink)history.replaceState({tool:activeTool},"",activeLink.href);
  }
  syncCanonicalUrl();
});
document.querySelector("#theme-toggle").addEventListener("click",()=>document.body.classList.toggle("dark"));
document.querySelector("#year").textContent=new Date().getFullYear();
await applyLanguage();
mountToolPageLinks();
if(document.body.dataset.tool){
  const main=document.querySelector("#main-content");
  const heading=document.querySelector(".section-heading");
  const nav=document.querySelector("#tool-tabs");
  if(main && heading && nav){
    heading.querySelector("h2").textContent=language==="bn"?"সম্পর্কিত ক্যালকুলেটর":language==="hi"?"संबंधित कैलकुलेटर":"Related calculators";
    main.append(heading,nav);
  }
}