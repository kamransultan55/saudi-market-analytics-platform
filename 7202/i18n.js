/* Arabic / English support for the Saudi Market Financial Analytics Platform.
   Terminology follows the Saudi Exchange (Tadawul) Arabic site: إجمالي الموجودات، المطلوبات، صافي الربح العائد لمساهمي المصدر، ربحية السهم، توزيعات الأرباح ... */
(function(){
"use strict";
const ORD = {1: "الأول", 2: "الثاني", 3: "الثالث", 4: "الرابع"};
/* ---- numbers in an English string are replaced by '#', translations use {1},{2}.. for them ---- */
const AR = {
/* ===== header / chrome ===== */
"All companies": "كل الشركات",
"Analyse a company": "تحليل شركة",
"Saudi Market": "السوق السعودي",
"Financial Analytics Platform": "منصة التحليلات المالية",
"Saudi Market Financial Analytics Platform": "منصة التحليلات المالية للسوق السعودي",
"Arabian Internet and Communications Services Financial Analytics": "تحليلات Arabian Internet and Communications Services Co. المالية",
"Tadawul: # · Independent analysis of public disclosures": "تداول: {1} · تحليل مستقل للإفصاحات العامة",
"Arabian Internet and Communications Services (#) – Financial Analytics": "Arabian Internet and Communications Services Co. ({1}) – التحليلات المالية",
"Main Market · Software & Services · ISIN SA#GG#GHH# · FY ends # Dec": "السوق الرئيسية · التطبيقات وخدمات التقنية · الرمز الدولي SA{1}GG{2}GHH{3} · نهاية السنة المالية {4} ديسمبر",
"Saudi Exchange (Tadawul) - Main Market · Software & Services · ISIN SA#GG#GHH# · FY ends # Dec": "السوق المالية السعودية (تداول) - السوق الرئيسية · التطبيقات وخدمات التقنية · الرمز الدولي SA{1}GG{2}GHH{3} · نهاية السنة المالية {4} ديسمبر",
"SAR": "ر.س",
"+#% day": "+{1}% اليوم",
"-#% day": "-{1}% اليوم",
"Close #-#-# · Market cap SAR #bn": "الإغلاق {1}-{2}-{3} · القيمة السوقية {4} مليار ر.س",
"ⓘ Disclaimer": "ⓘ إخلاء المسؤولية",
"◐ Theme": "◐ المظهر",
"Print / PDF": "طباعة / PDF",
"Executive summary": "الملخص التنفيذي",
"Income statement": "قائمة الدخل",
"Margins & costs": "الهوامش والتكاليف",
"Balance sheet & cash": "المركز المالي والنقد",
"Dividends": "توزيعات الأرباح",
"Share price": "سعر السهم",
"Forecast & scenarios": "التوقعات والسيناريوهات",
"Data & methodology": "البيانات والمنهجية",
"About the author": "عن المطوّر",
"↻ Update data": "↻ تحديث البيانات",
"Update data": "تحديث البيانات",
"Disclaimer:": "إخلاء مسؤولية:",
"This dashboard is built": "تم إعداد هذه اللوحة",
"solely on public information": "اعتماداً على معلومات عامة فقط",
"published on the Saudi Exchange (Tadawul) — company profile, issuer announcements, dividends calendar and historical prices.": "منشورة على موقع السوق المالية السعودية (تداول) — ملف الشركة وإعلانات المصدر وتقويم توزيعات الأرباح والأسعار التاريخية.",
"No confidential, internal or non-public Arabian Internet and Communications Services data has been used.": "لم يتم استخدام أي بيانات سرية أو داخلية أو غير معلنة لشركة Arabian Internet and Communications Services Co..",
"Figures are not audited statements, forecasts are illustrative model outputs, and nothing here is company guidance or investment advice.": "الأرقام ليست قوائم مالية مدققة، والتوقعات مخرجات نموذج توضيحية، ولا يمثل أي مما هنا توجيهاً من الشركة أو نصيحة استثمارية.",
"Hide ✕": "إخفاء ✕",
"Show / hide the public-data disclaimer": "إظهار / إخفاء إخلاء المسؤولية الخاص بالبيانات العامة",
"Toggle light / dark": "التبديل بين المظهر الفاتح والداكن",
"Print or save as PDF": "طباعة أو حفظ بصيغة PDF",
"Hide (reopen from the Disclaimer button in the header)": "إخفاء (يمكن إعادة فتحه من زر إخلاء المسؤولية في الأعلى)",
"Public-information disclaimer:": "إخلاء مسؤولية المعلومات العامة:",
"built only from information publicly available on Saudi Exchange (Tadawul); no confidential or internal data used. · Built from Saudi Exchange public disclosures · generated": "أُعدّت فقط من معلومات متاحة للعموم على موقع السوق المالية السعودية (تداول)؛ ولم تُستخدم أي بيانات سرية أو داخلية. · مبنية على إفصاحات السوق المالية السعودية العامة · تاريخ الإنشاء",
"· Arabian Internet and Communications Services Co. #": "· شركة Arabian Internet and Communications Services Co. {1}",

/* ===== sources & credit ===== */
"Sources:": "المصادر:",
"Company profile & financials": "ملف الشركة والبيانات المالية",
"Results announcements": "إعلانات النتائج",
"Dividends calendar": "تقويم توزيعات الأرباح",
"Historical prices": "الأسعار التاريخية",
"Verify any figure on Tadawul — each link opens the official Saudi Exchange page.": "تحقق من أي رقم على تداول — يفتح كل رابط الصفحة الرسمية للسوق المالية السعودية.",
"Source ↗": "المصدر ↗",
"Method ↗": "المنهجية ↗",
"Open ↗": "فتح ↗",
"Open the official source on the Saudi Exchange (Tadawul) in a new tab": "فتح المصدر الرسمي على موقع السوق المالية السعودية (تداول) في تبويب جديد",
"Open the methodology and assumptions": "فتح المنهجية والافتراضات",
"Source register — results announcements": "سجل المصادر — إعلانات النتائج",
"Every quarterly and annual figure in this dashboard traces to one of these Saudi Exchange (Tadawul) announcements, and each link opens that exact Arabian Internet and Communications Services announcement. Q# figures are the annual release less nine months. Arabian Internet and Communications Services later restated some comparatives (for example gross profit), so the dashboard follows the latest comparatives; an original release can show slightly different prior-period figures.": "كل رقم ربعي أو سنوي في هذه اللوحة مصدره أحد إعلانات السوق المالية السعودية (تداول) التالية، ويفتح كل رابط إعلان Arabian Internet and Communications Services Co. المحدد. وأرقام الربع {1} هي الإعلان السنوي مطروحاً منه تسعة أشهر. وقد أعادت Arabian Internet and Communications Services Co. عرض بعض المقارنات لاحقاً (مثل إجمالي الربح)، لذا تتبع اللوحة أحدث المقارنات؛ وقد تُظهر الإصدارات الأصلية أرقام فترات سابقة مختلفة قليلاً.",
"Release date": "تاريخ النشر",
"Tadawul announcement": "إعلان تداول",
"Arabic version": "النسخة العربية",
"Interim results": "نتائج أولية",
"Annual results": "نتائج سنوية",
"Q#-# / FY-#": "Q{1}-{2} / FY{3}",
"Q#-# / FY#": "Q{1}-{2} / FY{3}",
"Developed by": "تطوير",
"Kamran Ahmed": "كامران أحمد",
"Senior Principal Consultant — Data & Analytics · Data Architect": "مستشار أول رئيسي — البيانات والتحليلات · مهندس بيانات",
/* ===== credit / symbol ===== */
"LinkedIn profile ↗": "الملف الشخصي على لينكدإن ↗",
"Official Saudi Riyal symbol": "رمز الريال السعودي الرسمي",
"published by the Saudi Central Bank (SAMA), used per its": "الصادر عن البنك المركزي السعودي (ساما)، ويُستخدم وفق",
"symbol guidelines ↗": "دليله الإرشادي ↗",
/* ===== exact sources ===== */
"Source:": "المصدر:",
"Arabian Internet and Communications Services profile": "ملف Arabian Internet and Communications Services Co.",
"Tadawul profile": "ملف الشركة في تداول",
"Source register": "سجل المصادر",
"Dividend register": "سجل التوزيعات",
"Method": "المنهجية",
"Each link opens the exact Arabian Internet and Communications Services announcement or Arabian Internet and Communications Services's own page on Tadawul.": "يفتح كل رابط إعلان Arabian Internet and Communications Services Co. المحدد أو صفحة شركة Arabian Internet and Communications Services Co. على تداول.",
"Daily prices: Tadawul > Historical Reports (select Main Market > Arabian Internet and Communications Services #).": "الأسعار اليومية: تداول > التقارير التاريخية (اختر السوق الرئيسية > Arabian Internet and Communications Services Co. {1}).",
"Dividend register — dividend announcements": "سجل التوزيعات — إعلانات توزيع الأرباح",
"One announcement per dividend declaration; each link opens that exact Arabian Internet and Communications Services dividend announcement on Tadawul.": "إعلان واحد لكل توزيع؛ ويفتح كل رابط إعلان توزيع الأرباح المحدد لشركة Arabian Internet and Communications Services Co. على تداول.",
"Open this exact Arabian Internet and Communications Services announcement on the Saudi Exchange (Tadawul) in a new tab": "فتح إعلان Arabian Internet and Communications Services Co. المحدد على موقع السوق المالية السعودية (تداول) في تبويب جديد",
"Open Arabian Internet and Communications Services's company page on the Saudi Exchange (Tadawul) in a new tab": "فتح صفحة شركة Arabian Internet and Communications Services Co. على موقع السوق المالية السعودية (تداول) في تبويب جديد",
"Open the source register and methodology in this dashboard": "فتح سجل المصادر والمنهجية في هذه اللوحة",
/* ===== dynamic periods ===== */
"FY# revenue": "إيرادات FY{1}",
"FY# net profit": "صافي ربح FY{1}",
"Operating cash flow FY#": "التدفق النقدي التشغيلي FY{1}",
"#% of NP": "{1}% من صافي الربح",
"vs previous interim": "مقابل المرحلي السابق",
"vs previous final": "مقابل النهائي السابق",
"Since listing": "منذ الإدراج",
"from SAR # ·": "من {1} ر.س ·",
"SAR # per share": "{1} ر.س للسهم",
"Base path: Q#-# #% → Q#-# #% YoY": "المسار الأساسي: Q{1}-{2} {3}% ← Q{4}-{5} {6}% سنوياً",
"FY# actual #% · FY# #%": "الفعلي FY{1} {2}% · FY{3} {4}%",
"Recent effective rate (pre-zakat profit basis)": "المعدل الفعلي الأخير (على أساس الربح قبل الزكاة)",
"YTD actual + forecast": "الفعلي منذ بداية السنة + التوقع",
"Balance sheet detail is published on the exchange for fiscal years and for the most recent quarters. Cash-flow figures for quarters are cumulative year-to-date.": "تنشر السوق المالية تفاصيل المركز المالي للسنوات المالية وللأرباع الأخيرة. وأرقام التدفقات النقدية للأرباع تراكمية منذ بداية السنة.",
"Performance through Q# # (three months to # Mar #)": "الأداء حتى Q{1} {2} (ثلاثة أشهر حتى {3} مارس {4})",
"Performance through Q# # (six months to # Jun #)": "الأداء حتى Q{1} {2} (ستة أشهر حتى {3} يونيو {4})",
"Performance through Q# # (nine months to # Sep #)": "الأداء حتى Q{1} {2} (تسعة أشهر حتى {3} سبتمبر {4})",
"Performance through Q# # (twelve months to # Dec #)": "الأداء حتى Q{1} {2} (اثنا عشر شهراً حتى {3} ديسمبر {4})",
", market snapshot as of the latest close. Amounts in SAR millions unless stated. TTM = trailing twelve months.": "، ولقطة السوق عند آخر إغلاق. المبالغ بملايين الريالات ما لم يُذكر خلاف ذلك. آخر 12 شهراً = الأشهر الاثنا عشر الأخيرة.",
"All # cash-dividend declarations since listing (Feb #). DPS in SAR per share. Fiscal-year DPS = interim + final attributable to that year.": "جميع إعلانات التوزيعات النقدية البالغ عددها {1} منذ الإدراج (فبراير {2}). الربح الموزع للسهم بالريال. والربح الموزع للسنة المالية = المرحلي + النهائي العائد لتلك السنة.",
"Saudi Exchange (Tadawul) — company profile, issuer results announcements, dividends calendar and historical prices for symbol #, retrieved #-#-#.": "السوق المالية السعودية (تداول) — ملف الشركة وإعلانات نتائج المصدر وتقويم توزيعات الأرباح والأسعار التاريخية للرمز {1}، تم الاسترجاع في {2}-{3}-{4}.",
"Arabian Internet and Communications Services re-presents some comparatives (for example gross profit) in later releases; figures here follow the latest comparatives.": "تعيد Arabian Internet and Communications Services Co. عرض بعض المقارنات (مثل إجمالي الربح) في إصدارات لاحقة؛ وتتبع الأرقام هنا أحدث المقارنات.",
"Management commentary": "تعليق الإدارة",
"Open the announcement": "فتح الإعلان",
"Published by Arabian Internet and Communications Services on Tadawul with the results announcement of #-#-# — shown as released (English).": "نشرته Arabian Internet and Communications Services Co. على تداول مع إعلان النتائج بتاريخ {1}-{2}-{3} — معروض كما صدر (بالإنجليزية).",
"Published by Arabian Internet and Communications Services on Tadawul with the results announcement of #-#-# — shown as released (Arabic).": "نشرته Arabian Internet and Communications Services Co. على تداول مع إعلان النتائج بتاريخ {1}-{2}-{3} — معروض كما صدر (بالعربية).",
"No management commentary found in the latest data pull.": "لم يتم العثور على تعليق للإدارة في أحدث بيانات مسحوبة.",
/* ===== insight tags ===== */
"Growth · Positive": "النمو · إيجابي",
"Growth · Watch": "النمو · للمتابعة",
"Growth · Risk": "النمو · مخاطر",
"Profitability · Positive": "الربحية · إيجابي",
"Profitability · Watch": "الربحية · للمتابعة",
"Profitability · Risk": "الربحية · مخاطر",
"Earnings quality · Positive": "جودة الأرباح · إيجابي",
"Earnings quality · Watch": "جودة الأرباح · للمتابعة",
"Earnings quality · Risk": "جودة الأرباح · مخاطر",
"Cost · Positive": "التكلفة · إيجابي",
"Cost · Watch": "التكلفة · للمتابعة",
"Cost · Risk": "التكلفة · مخاطر",
"Mix · Positive": "تنوع الإيرادات · إيجابي",
"Mix · Watch": "تنوع الإيرادات · للمتابعة",
"Mix · Risk": "تنوع الإيرادات · مخاطر",
"Balance sheet · Positive": "المركز المالي · إيجابي",
"Balance sheet · Watch": "المركز المالي · للمتابعة",
"Balance sheet · Risk": "المركز المالي · مخاطر",
"Cash · Positive": "النقد · إيجابي",
"Cash · Watch": "النقد · للمتابعة",
"Cash · Risk": "النقد · مخاطر",
"Dividends · Positive": "توزيعات الأرباح · إيجابي",
"Dividends · Watch": "توزيعات الأرباح · للمتابعة",
"Dividends · Risk": "توزيعات الأرباح · مخاطر",
"Stock · Positive": "السهم · إيجابي",
"Stock · Watch": "السهم · للمتابعة",
"Stock · Risk": "السهم · مخاطر",
"Seasonality · Positive": "الموسمية · إيجابي",
"Seasonality · Watch": "الموسمية · للمتابعة",
"Seasonality · Risk": "الموسمية · مخاطر",
/* ===== executive summary ===== */
"Performance through Q# # (nine months to # Sep #), market snapshot as of the latest close. Amounts in SAR millions unless stated. TTM = trailing twelve months.": "الأداء حتى Q{1} {2} (تسعة أشهر حتى {3} سبتمبر {4})، ولقطة السوق عند آخر إغلاق. المبالغ بملايين الريالات ما لم يُذكر خلاف ذلك. آخر 12 شهراً = الأشهر الاثنا عشر الأخيرة.",
"TTM revenue": "إيرادات آخر 12 شهراً",
"TTM net profit": "صافي ربح آخر 12 شهراً",
"#M-# revenue": "إيرادات {1}M-{2}",
"#M-# net profit": "صافي ربح {1}M-{2}",
"Q#-# operating margin": "هامش التشغيل Q{1}-{2}",
"Q#-# net profit": "صافي ربح Q{1}-{2}",
"TTM EPS": "ربحية السهم (آخر 12 شهراً)",
"ROE (TTM)": "العائد على حقوق المساهمين (آخر 12 شهراً)",
"Equity / leverage": "حقوق المساهمين / الرافعة المالية",
"Operating cash flow #M-#": "التدفق النقدي التشغيلي {1}M-{2}",
"Share price ": "سعر السهم",
"P/E (TTM) · Market cap": "مكرر الربحية (آخر 12 شهراً) · القيمة السوقية",
"SAR #bn": "{1} مليار ر.س",
"SAR #m": "{1} مليون ر.س",
"SAR #": "{1} ر.س",
"vs prior TTM": "مقارنة بآخر 12 شهراً السابقة",
"YoY": "سنوياً",
"QoQ": "ربعياً",
"YoY · incl. SAR #m one-off": "سنوياً · يشمل {1} مليون ر.س بند غير متكرر",
"Gross #% · Net #%": "الإجمالي {1}% · الصافي {2}%",
"FY#: SAR #": "FY{1}: {2} ر.س",
"avg. equity basis": "على أساس متوسط حقوق المساهمين",
"Liabilities ÷ equity #x": "المطلوبات ÷ حقوق المساهمين {1}x",
"YoY · #% of NP": "سنوياً · {1}% من صافي الربح",
"-#% YTD": "-{1}% منذ بداية العام",
"#% YTD": "{1}% منذ بداية العام",
"-#% vs #w high": "-{1}% عن أعلى مستوى في {2} أسبوعاً",
"#% vs #w high": "{1}% عن أعلى مستوى في {2} أسبوعاً",
"SAR #bn · yield #%": "{1} مليار ر.س · العائد {2}%",
"Quarterly revenue & YoY growth": "الإيرادات الربعية والنمو السنوي",
"SAR m (bars) · YoY % (line)": "مليون ر.س (أعمدة) · النمو السنوي % (خط)",
"Quarterly net profit & net margin": "صافي الربح الربعي وهامش الربح الصافي",
"SAR m (bars) · net margin % (line) — attributable to shareholders": "مليون ر.س (أعمدة) · هامش الربح الصافي % (خط) — العائد للمساهمين",
"Annual revenue, EBITDA & net profit": "الإيرادات السنوية والأرباح قبل الفوائد والضرائب والإهلاك وصافي الربح",
"SAR m · FY#–FY#": "مليون ر.س · FY{1}–FY{2}",
"Trailing-#-month earnings power": "القدرة الربحية لآخر {1} شهراً",
"Revenue, gross, operating & net profit": "الإيرادات والربح الإجمالي والتشغيلي والصافي",
"TTM net profit (SAR m, bars) · TTM EPS (SAR, line)": "صافي ربح آخر 12 شهراً (مليون ر.س، أعمدة) · ربحية السهم (ر.س، خط)",
"Key insights for executive management & the Board": "أبرز النقاط للإدارة التنفيذية ومجلس الإدارة",
"Investor analysis": "تحليل المستثمرين",
"Executive & Board insights": "نقاط الإدارة التنفيذية ومجلس الإدارة",
"Investor analysis · AI-assisted": "تحليل المستثمرين · بمساعدة الذكاء الاصطناعي",
"Generated directly from the reported figures (management commentary quoted from Saudi Exchange results announcements).": "مُولَّدة مباشرة من الأرقام المعلنة (وتعليقات الإدارة مقتبسة من إعلانات النتائج على موقع السوق المالية السعودية).",
"Growth · Positive": "النمو · إيجابي",
"Profitability · Positive": "الربحية · إيجابي",
"Earnings quality · Watch": "جودة الأرباح · للمتابعة",
"Cost · Positive": "التكلفة · إيجابي",
"Mix · Watch": "تنوع الإيرادات · للمتابعة",
"Balance sheet · Watch": "المركز المالي · للمتابعة",
"Cash · Positive": "النقد · إيجابي",
"Dividends · Positive": "توزيعات الأرباح · إيجابي",
"Stock · Watch": "السهم · للمتابعة",
"Seasonality · Watch": "الموسمية · للمتابعة",

/* ===== generated executive insights ===== */
"Revenue momentum is strong but decelerating": "زخم الإيرادات قوي لكنه يتباطأ",
"TTM revenue reached SAR #bn (+#% YoY). #M-# revenue is +#% YoY, but quarterly growth has cooled from +#% (Q#) to +#% (Q#) and +#% (Q#).": "بلغت إيرادات آخر 12 شهراً {1} مليار ر.س (+{2}% سنوياً). وإيرادات {3}M-{4} أعلى بنسبة +{5}% سنوياً، لكن النمو الربعي تراجع من +{6}% (Q{7}) إلى +{8}% (Q{9}) ثم +{10}% (Q{11}).",
"Q#-# delivered record operating margin": "حقق Q{1}-{2} أعلى هامش تشغيلي على الإطلاق",
"Q#-# net profit SAR #m (+#% YoY, +#% QoQ); gross margin #% and operating margin #% are the highest in the #-quarter record. Operating expenses fell #% YoY while revenue grew #%.": "بلغ صافي ربح Q{1}-{2} {3} مليون ر.س (+{4}% سنوياً، +{5}% ربعياً)؛ وهامش الربح الإجمالي {6}% وهامش التشغيل {7}% هما الأعلى في سجل الأرباع الـ{8}. وانخفضت المصروفات التشغيلية {9}% سنوياً بينما نمت الإيرادات {10}%.",
"#M-# profit includes a SAR #m non-recurring gain and a tougher zakat base": "ربح {1}M-{2} يشمل مكسباً غير متكرر قدره {3} مليون ر.س وأساس زكاة أعلى",
"#M-# net profit SAR #m (+#%) includes SAR #m fair-value gain on a step acquisition (Q#-#). Excluding it, growth is +#%. Zakat/tax rose SAR #m YoY because # benefited from a SAR #m provision reversal.": "يبلغ صافي ربح {1}M-{2} مبلغ {3} مليون ر.س (+{4}%) ويشمل مكسب قيمة عادلة قدره {5} مليون ر.س من الاستحواذ على مراحل (Q{6}-{7}). وباستبعاده يكون النمو +{8}%. وارتفعت الزكاة والضريبة {9} مليون ر.س سنوياً لأن عام {10} استفاد من عكس مخصص قدره {11} مليون ر.س.",
"Operating leverage returning in H#-#": "عودة الرافعة التشغيلية في H{1}-{2}",
"Opex (gross profit less operating profit) is #% of revenue in Q#-# vs #% in Q#-# and #% in Q#-#; management cites lower G&A (-SAR #m), ECL (-SAR #m) and R&D (-SAR #m) YoY, partly offset by higher selling & marketing (+SAR #m) and D&A (+SAR #m).": "تبلغ المصروفات التشغيلية (إجمالي الربح ناقصاً الربح التشغيلي) {1}% من الإيرادات في Q{2}-{3} مقابل {4}% في Q{5}-{6} و{7}% في Q{8}-{9}؛ وتشير الإدارة إلى انخفاض المصروفات العمومية والإدارية (-{10} مليون ر.س) والخسائر الائتمانية المتوقعة (-{11} مليون ر.س) والبحث والتطوير (-{12} مليون ر.س) سنوياً، يقابله ارتفاع البيع والتسويق (+{13} مليون ر.س) والاستهلاك والإطفاء (+{14} مليون ر.س).",
"Digital Business is the growth engine; BPO and Professional Services are volatile": "الأعمال الرقمية هي محرك النمو؛ بينما تتقلب أعمال إسناد العمليات والخدمات المهنية",
"Management commentary: Q#-# Digital Business revenue +#% YoY while Business Process Outsourcing was -#% and Professional Services -#%. H#-# growth was broad-based (Digital +#%, BPO +#%, Professional Services +#%), so Q# marks a mix shift worth monitoring.": "تعليق الإدارة: نمت إيرادات الأعمال الرقمية في Q{1}-{2} بنسبة +{3}% سنوياً بينما تراجعت إسناد العمليات التجارية -{4}% والخدمات المهنية -{5}%. وكان نمو H{6}-{7} واسع القاعدة (الرقمية +{8}%، إسناد العمليات +{9}%، الخدمات المهنية +{10}%)، لذا يمثل Q{11} تحولاً في التنوع يستحق المتابعة.",
"# balance-sheet step change: liabilities doubled while equity fell": "تغير جوهري في المركز المالي عام {1}: تضاعفت المطلوبات بينما انخفضت حقوق المساهمين",
"Liabilities rose from SAR #bn (FY#) to SAR #bn (FY#) and equity fell from SAR #bn to SAR #bn (drop of SAR #bn between Q#-# and Q#-#). Leverage (liabilities/equity) peaked at #x and has eased to #x at Q#-# as equity rebuilt to SAR #bn. The profile page does not explain the # driver; management should add the transaction context. Note: Q#/Q#-# equity was later restated lower (SAR #m / #m) in the # releases.": "ارتفعت المطلوبات من {1} مليار ر.س (FY{2}) إلى {3} مليار ر.س (FY{4}) وانخفضت حقوق المساهمين من {5} مليار ر.س إلى {6} مليار ر.س (بانخفاض {7} مليار ر.س بين Q{8}-{9} وQ{10}-{11}). وبلغت الرافعة (المطلوبات/حقوق المساهمين) ذروتها عند {12}x وتراجعت إلى {13}x في Q{14}-{15} مع إعادة بناء حقوق المساهمين إلى {16} مليار ر.س. ولا توضح صفحة ملف الشركة سبب تغير {17}؛ ويُستحسن أن تضيف الإدارة سياق العملية. ملاحظة: أُعيد لاحقاً عرض حقوق المساهمين في Q{18}/Q{19}-{20} بقيمة أقل ({21} مليون / {22} مليون ر.س) في إصدارات {23}.",
"Cash generation is robust; cash balance is lower after financing outflows": "توليد النقد قوي؛ والرصيد النقدي أقل بعد التدفقات التمويلية الخارجة",
"#M-# operating cash flow SAR #m (+#% vs #M-#) equals ~#% of net profit, helped by a SAR #m Q# inflow. Cash fell to SAR #m (from #m at #M-#) on financing outflows of SAR #m and investing outflows of SAR #m.": "بلغ التدفق النقدي التشغيلي {1}M-{2} مبلغ {3} مليون ر.س (+{4}% مقارنة بالفترة نفسها من العام السابق) أي نحو {7}% من صافي الربح، بدعم تدفق داخل قدره {8} مليون ر.س في Q{9}. وانخفض النقد إلى {10} مليون ر.س (من {11} مليون عند {12}M-{13}) نتيجة تدفقات تمويلية خارجة بقيمة {14} مليون ر.س وتدفقات استثمارية خارجة بقيمة {15} مليون ر.س.",
"DPS has compounded #% p.a. since FY# on a stable ~#-#% payout": "نما الربح الموزع للسهم بمعدل مركب {1}% سنوياً منذ FY{2} مع نسبة توزيع مستقرة نحو {3}-{4}%",
"FY# DPS SAR # (#% of EPS) vs SAR # in FY#. The FY# interim of SAR # is +#% vs the FY# interim. Trailing-#-month DPS paid is SAR # = #% yield on SAR #, so the equity story is growth, not income.": "بلغ الربح الموزع للسهم عن FY{1} مبلغ {2} ر.س ({3}% من ربحية السهم) مقابل {4} ر.س في FY{5}. وتوزيعات FY{6} المرحلية البالغة {7} ر.س أعلى بنسبة +{8}% من التوزيعات المرحلية في FY{9}. وبلغ الربح الموزع خلال آخر {10} شهراً {11} ر.س أي عائد {12}% على سعر {13} ر.س، لذا فقصة السهم هي النمو لا الدخل.",
"Share price has de-rated sharply even though earnings keep growing": "تراجع تقييم السهم بشكل حاد رغم استمرار نمو الأرباح",
"Price SAR # is -#% YTD, #% below its #-week high (SAR #) and #% below the Dec-# close (SAR #), while TTM EPS grew #% YoY (Q#-# net profit dipped #% YoY before # recovered). P/E on TTM profit (#m shares) is #x versus a peak of #x since the TTM series began - a valuation gap management may want to address in investor messaging.": "سعر السهم {1} ر.س، بتغير -{2}% منذ بداية العام، وأقل بنسبة {3}% من أعلى مستوى في {4} أسبوعاً ({5} ر.س) وبنسبة {6}% عن إغلاق ديسمبر {7} ({8} ر.س)، بينما نمت ربحية السهم لآخر 12 شهراً {9}% سنوياً (وتراجع صافي ربح Q{10}-{11} بنسبة {12}% سنوياً قبل أن يتعافى في {13}). ويبلغ مكرر الربحية على ربح آخر 12 شهراً ({14} مليون سهم) {15}x مقابل ذروة {16}x منذ بدء السلسلة — وهي فجوة تقييم قد ترغب الإدارة في معالجتها في رسائل المستثمرين.",
"Q# is the biggest revenue quarter but carries the weakest margin": "Q{1} هو أكبر ربع في الإيرادات لكنه الأضعف هامشاً",
"Q# contributes ~#%/#%/#% of FY#/#/# revenue; Q#-# gross margin was #% vs #% in Q#-#. Expect Q#-# revenue up, margins down sequentially.": "يسهم Q{1} بنحو {2}%/{3}%/{4}% من إيرادات FY{5}/{6}/{7}؛ وبلغ هامش الربح الإجمالي في Q{8}-{9} {10}% مقابل {11}% في Q{12}-{13}. ويُتوقع ارتفاع إيرادات Q{14}-{15} مع تراجع الهوامش ربعياً.",

/* ===== investor analysis ===== */
"AI-assisted · not official advice.": "بمساعدة الذكاء الاصطناعي · ليست نصيحة رسمية.",
"A neutral read of the public numbers for investors — strengths, risks, valuation context and what to watch. Not an Arabian Internet and Communications Services communication and not investment advice.": "قراءة محايدة للأرقام العامة للمستثمرين — نقاط القوة والمخاطر وسياق التقييم وما ينبغي متابعته. ليست بياناً صادراً عن Arabian Internet and Communications Services Co. وليست نصيحة استثمارية.",
"Revenue CAGR FY#–#": "معدل نمو الإيرادات السنوي المركب FY{1}–{2}",
"SAR #bn → #bn": "{1} مليار ← {2} مليار ر.س",
"Net profit CAGR FY#–#": "معدل نمو صافي الربح السنوي المركب FY{1}–{2}",
"EPS CAGR #%": "معدل نمو ربحية السهم المركب {1}%",
"Forward P/E · Base FY#E": "مكرر الربحية المستقبلي · الأساسي FY{1}E",
"Bear #x · Bull #x": "المتشائم {1}x · المتفائل {2}x",
"P/E vs own history": "مكرر الربحية مقارنة بتاريخه",
"Percentile #": "الشريحة المئوية {1}",
"current #x · median #x": "الحالي {1}x · الوسيط {2}x",
"TTM dividend yield": "عائد التوزيعات (آخر 12 شهراً)",
"SAR # per share · DPS CAGR #%": "{1} ر.س للسهم · نمو التوزيعات المركب {2}%",
"Price vs #-day avg": "السعر مقابل متوسط {1} يوماً",
"SAR # vs #": "{1} ر.س مقابل {2}",
"What the numbers support": "ما تدعمه الأرقام",
"Scale and growth.": "الحجم والنمو.",
"Revenue grew from SAR #bn (FY#) to SAR #bn (FY#), a #% CAGR; net profit compounded at #%.": "نمت الإيرادات من {1} مليار ر.س (FY{2}) إلى {3} مليار ر.س (FY{4}) بمعدل نمو سنوي مركب {5}%؛ ونما صافي الربح بمعدل مركب {6}%.",
"Margins are improving in #.": "الهوامش تتحسن في {1}.",
"#M-# gross margin #% vs #% a year earlier; Q#-# operating margin #% is the highest in the #-quarter record.": "هامش الربح الإجمالي {1}M-{2} بلغ {3}% مقابل {4}% قبل عام؛ وهامش التشغيل في Q{5}-{6} البالغ {7}% هو الأعلى في سجل الأرباع الـ{8}.",
"Strong cash generation.": "توليد نقدي قوي.",
"#M-# operating cash flow SAR #bn, +#% YoY (about #% of net profit).": "التدفق النقدي التشغيلي {1}M-{2} بلغ {3} مليار ر.س، +{4}% سنوياً (نحو {5}% من صافي الربح).",
"Rising, moderate dividends.": "توزيعات متنامية ومعتدلة.",
"DPS grew from SAR # (FY#) to SAR # (FY#), #% a year, at a payout near #% — most earnings are retained for growth.": "نما الربح الموزع للسهم من {1} ر.س (FY{2}) إلى {3} ر.س (FY{4}) بمعدل {5}% سنوياً وبنسبة توزيع قرابة {6}% — إذ يُحتفظ بمعظم الأرباح لتمويل النمو.",
"Leverage easing.": "تراجع الرافعة المالية.",
"Liabilities ÷ equity fell from #x (FY#) to #x at Q#-# as equity rebuilt.": "انخفضت نسبة المطلوبات ÷ حقوق المساهمين من {1}x (FY{2}) إلى {3}x في Q{4}-{5} مع إعادة بناء حقوق المساهمين.",
"Risks and watch items": "المخاطر وبنود المتابعة",
"Growth is decelerating.": "النمو يتباطأ.",
"Quarterly revenue growth slowed from +#% (Q#) to +#% (Q#); the Base scenario assumes ~#–#%.": "تباطأ نمو الإيرادات الربعي من +{1}% (Q{2}) إلى +{3}% (Q{4})؛ ويفترض السيناريو الأساسي نحو {5}–{6}%.",
"Earnings quality.": "جودة الأرباح.",
"#M-# profit includes a SAR #m one-off gain; the prior-year zakat base was flattered by a SAR #m provision reversal.": "يشمل ربح {1}M-{2} مكسباً لمرة واحدة قدره {3} مليون ر.س؛ وقد استفاد أساس الزكاة للعام السابق من عكس مخصص قدره {4} مليون ر.س.",
"Business-mix volatility.": "تذبذب تنوع الأعمال.",
"In Q#-# Digital Business grew +#% but Business Process Outsourcing fell −#% and Professional Services −#%.": "في Q{1}-{2} نمت الأعمال الرقمية +{3}% بينما تراجعت إسناد العمليات التجارية −{4}% والخدمات المهنية −{5}%.",
"Q# seasonality.": "موسمية Q{1}.",
"Q# is the largest revenue quarter but the lowest-margin; Q#-# net profit fell #% YoY.": "Q{1} هو الأكبر إيراداً لكنه الأدنى هامشاً؛ وانخفض صافي ربح Q{2}-{3} بنسبة {4}% سنوياً.",
"Balance-sheet step in #.": "التغير في المركز المالي عام {1}.",
"Liabilities doubled and equity fell by SAR #bn; the cause is not explained in the public data, and return on equity is flattered by the lower equity base.": "تضاعفت المطلوبات وانخفضت حقوق المساهمين بمقدار {1} مليار ر.س؛ ولا يوضح البيانات العامة السبب، كما أن العائد على حقوق المساهمين مرتفع بسبب انخفاض قاعدتها.",
"Share-price momentum.": "زخم سعر السهم.",
"The stock is #% lower YTD and below its #-day average.": "السهم أقل بنسبة {1}% منذ بداية العام ودون متوسطه لـ {2} يوم.",
"The stock is #% lower YTD and above its #-day average.": "السهم أقل بنسبة {1}% منذ بداية العام وفوق متوسطه لـ {2} يوم.",
"Valuation context": "سياق التقييم",
"Today's P/E on reported EPS is #x — at percentile # (# = cheapest, # = most expensive) of its own history since # (median #x, range #x–#x). P/E ÷ Base FY#E EPS growth (#%) = #.": "مكرر الربحية الحالي على ربحية السهم المعلنة {1}x — عند الشريحة المئوية {2} ({3} = الأرخص، {4} = الأغلى) من تاريخه منذ {5} (الوسيط {6}x، النطاق {7}x–{8}x). مكرر الربحية ÷ نمو ربحية السهم الأساسي FY{9}E ({10}%) = {11}.",
"Scenario": "السيناريو",
"FY#E NP": "صافي الربح FY{1}E",
"FY#E EPS": "ربحية السهم FY{1}E",
"Fwd P/E now": "مكرر الربحية المستقبلي الآن",
"Target P/E": "مكرر الربحية المستهدف",
"Implied value": "القيمة الضمنية",
"vs price": "مقابل السعر",
"Bear": "متشائم",
"Base": "أساسي",
"Bull": "متفائل",
"Scenario values are illustrative outputs of the Forecast tab's assumptions — not price targets.": "قيم السيناريوهات مخرجات توضيحية لافتراضات تبويب التوقعات — وليست أسعاراً مستهدفة.",
"What to watch next": "ما ينبغي متابعته لاحقاً",
"Q# / FY# results": "نتائج Q{1} / FY{2}",
"(FY# results came on # Mar #): does Q# margin hold versus the #% gross margin of Q#-#?": "(صدرت نتائج FY{1} في {2} مارس {3}): هل يصمد هامش Q{4} مقابل هامش الربح الإجمالي البالغ {5}% في Q{6}-{7}؟",
"Final dividend.": "التوزيع النهائي.",
"FY# final was SAR # and the FY# interim SAR # — watch the payout ratio.": "بلغ التوزيع النهائي عن FY{1} مبلغ {2} ر.س والمرحلي عن FY{3} مبلغ {4} ر.س — تابع نسبة التوزيع.",
"Mix.": "التنوع.",
"Recovery in Business Process Outsourcing and Professional Services versus continued Digital Business growth.": "تعافي إسناد العمليات التجارية والخدمات المهنية مقابل استمرار نمو الأعمال الرقمية.",
"Margin durability": "استدامة الهوامش",
"of gross margin above #% and opex below ~#% of revenue.": "لهامش الربح الإجمالي فوق {1}% والمصروفات التشغيلية دون نحو {2}% من الإيرادات.",
"Cash and leverage trajectory": "مسار النقد والرافعة المالية",
", and any disclosure explaining the # balance-sheet change.": "، وأي إفصاح يوضح تغير المركز المالي عام {1}.",
"Not official advice.": "ليست نصيحة رسمية.",
"This investor analysis was generated by AI on": "تم إنشاء هذا التحليل الموجَّه للمستثمرين بواسطة الذكاء الاصطناعي بتاريخ",
"# November #": "{1} نوفمبر {2}",
"using public Saudi Exchange (Tadawul) data and the model assumptions in this dashboard.": "اعتماداً على بيانات السوق المالية السعودية (تداول) العامة وافتراضات النموذج في هذه اللوحة.",
"It is a point-in-time view and is expected to change from time to time": "وهو تقييم في لحظة زمنية محددة ومن المتوقع أن يتغير من وقت لآخر",
", depending on new research, company disclosures and market conditions. It is": "، تبعاً للأبحاث الجديدة وإفصاحات الشركة وظروف السوق. وهو",
"not an official Arabian Internet and Communications Services communication, not investment, legal or tax advice, and not a recommendation to buy, sell or hold any security.": "ليس بياناً رسمياً صادراً عن Arabian Internet and Communications Services Co.، وليس نصيحة استثمارية أو قانونية أو ضريبية، وليس توصية بشراء أو بيع أو الاحتفاظ بأي ورقة مالية.",
"It may contain errors or omissions; verify against Arabian Internet and Communications Services's official filings and consult a licensed adviser before making decisions.": "قد يحتوي على أخطاء أو سهو؛ يُرجى التحقق من إفصاحات Arabian Internet and Communications Services Co. الرسمية واستشارة مستشار مرخص قبل اتخاذ القرارات.",

/* ===== income statement ===== */
"Income statement & growth": "قائمة الدخل والنمو",
"Every quarter from Q# # to Q# # and fiscal years #–#. Q# is derived as full-year less nine months. Comparatives use the latest restated figures.": "كل ربع من Q{1} {2} حتى Q{3} {4} والسنوات المالية {5}–{6}. يُحتسب Q{7} بطرح التسعة أشهر من السنة كاملة. وتستخدم المقارنات أحدث الأرقام المعاد عرضها.",
"Quarterly": "ربع سنوي",
"Annual": "سنوي",
"Metrics": "المقاييس",
"Revenue / Gross / Operating / Net": "الإيرادات / الإجمالي / التشغيلي / الصافي",
"YoY growth rates": "معدلات النمو السنوي",
"Quarterly revenue, gross, operating & net profit": "الإيرادات والربح الإجمالي والتشغيلي والصافي — ربع سنوي",
"Annual revenue, gross, operating & net profit": "الإيرادات والربح الإجمالي والتشغيلي والصافي — سنوي",
"SAR m": "مليون ر.س",
"Year-over-year growth": "النمو على أساس سنوي",
"Revenue, gross profit, operating profit, net profit, EPS — % YoY": "الإيرادات وإجمالي الربح والربح التشغيلي وصافي الربح وربحية السهم — % سنوياً",
"Year-to-date vs prior year": "منذ بداية السنة مقابل السنة السابقة",
"Cumulative within the fiscal year, SAR m — compares like-for-like periods": "تراكمي خلال السنة المالية، مليون ر.س — مقارنة فترات متماثلة",
"Period": "الفترة",
"Quarter-on-quarter momentum": "الزخم على أساس ربعي",
"Sequential change in revenue and net profit, %": "التغير المتتابع في الإيرادات وصافي الربح، %",
"Quarterly income statement (SAR m)": "قائمة الدخل الربع سنوية (مليون ر.س)",
"Annual income statement (SAR m)": "قائمة الدخل السنوية (مليون ر.س)",
"Year-to-date comparison table": "جدول المقارنة منذ بداية السنة",
"Q#–Q# (#M)": "من الربع {1} إلى الربع {2} ({3} أشهر)",
"Q# (#M)": "الربع {1} ({2} أشهر)",
"Revenue": "الإيرادات",
"Final dividend": "توزيع نهائي",
"Interim dividend": "توزيع مرحلي",
"Price up": "ارتفاع السعر",
"Price down": "انخفاض السعر",
"Gross profit": "إجمالي الربح",
"Operating profit": "الربح التشغيلي",
"Net profit": "صافي الربح",
"GM": "هامش الإجمالي",
"Op. profit": "الربح التشغيلي",
"OPM": "هامش التشغيل",
"EBITDA": "الأرباح قبل الفوائد والضرائب والإهلاك",
"NPM": "هامش الصافي",
"NP YoY": "نمو صافي الربح",
"EPS (SAR)": "ربحية السهم (ر.س)",
"Equity": "حقوق المساهمين",
"Opex": "المصروفات التشغيلية",
"Gross %": "الإجمالي %",
"Op. %": "التشغيلي %",
"Net %": "الصافي %",
"Fiscal year": "السنة المالية",
"FY": "السنة المالية",
"Q#-#": "Q{1}-{2}",
"# Q#": "{1} Q{2}",
"# Q#-Q#": "{1} Q{2}-Q{3}",

/* ===== margins & costs ===== */
"Margins, cost structure & revenue mix": "الهوامش وهيكل التكاليف وتنوع الإيرادات",
"Operating expenses are derived as gross profit minus operating profit. EBITDA is as disclosed by Arabian Internet and Communications Services (available from FY# annually and Q# # quarterly).": "تُحتسب المصروفات التشغيلية بطرح الربح التشغيلي من إجمالي الربح. والأرباح قبل الفوائد والضرائب والإهلاك كما أفصحت عنها Arabian Internet and Communications Services Co. (متاحة سنوياً من FY{1} وربعياً من Q{2} {3}).",
"Margin trends": "اتجاهات الهوامش",
"% of revenue, quarterly": "% من الإيرادات، ربع سنوي",
"Gross profit vs operating expenses": "إجمالي الربح مقابل المصروفات التشغيلية",
"SAR m (bars) · opex as % of revenue (line)": "مليون ر.س (أعمدة) · المصروفات التشغيلية % من الإيرادات (خط)",
"Seasonality — gross margin by quarter of year": "الموسمية — هامش الربح الإجمالي حسب ربع السنة",
"Each line is a fiscal year; Q# is structurally the weakest margin quarter": "كل خط يمثل سنة مالية؛ وQ{1} هو هيكلياً الأضعف هامشاً",
"Revenue mix drivers (management commentary)": "محركات تنوع الإيرادات (تعليق الإدارة)",
"YoY revenue growth by business line, % — from results announcements": "نمو الإيرادات السنوي حسب خط الأعمال، % — من إعلانات النتائج",
"Margin & cost table": "جدول الهوامش والتكاليف",
"Opex %": "المصروفات التشغيلية %",
"EBITDA %": "هامش الأرباح قبل الفوائد والضرائب والإهلاك %",
"Pre-zakat profit": "الربح قبل الزكاة",
"Zakat/tax": "الزكاة/الضريبة",

/* ===== balance sheet & cash ===== */
"Balance sheet, returns & cash flow": "المركز المالي والعوائد والتدفقات النقدية",
"Balance sheet detail is published on the exchange for fiscal years and for the most recent quarters (Q#-#, Q#-#, Q#-#, Q#-#). Cash-flow figures for quarters are cumulative year-to-date.": "تنشر السوق المالية تفاصيل المركز المالي للسنوات المالية وللأرباع الأخيرة (Q{1}-{2}، Q{3}-{4}، Q{5}-{6}، Q{7}-{8}). وأرقام التدفقات النقدية للأرباع تراكمية منذ بداية السنة.",
"Assets, liabilities & equity": "الموجودات والمطلوبات وحقوق المساهمين",
"Leverage & returns": "الرافعة المالية والعوائد",
"Liabilities ÷ equity (x, bars) · ROE and ROA % (lines, annual)": "المطلوبات ÷ حقوق المساهمين (x، أعمدة) · العائد على حقوق المساهمين والموجودات % (خطوط، سنوي)",
"Annual cash flow by activity": "التدفقات النقدية السنوية حسب النشاط",
"Cash conversion & closing cash": "تحويل الربح إلى نقد والنقد الختامي",
"Operating cash flow ÷ net profit (%, line) · closing cash (SAR m, bars)": "التدفق النقدي التشغيلي ÷ صافي الربح (%، خط) · النقد الختامي (مليون ر.س، أعمدة)",
"Balance sheet snapshots (SAR m)": "لقطات المركز المالي (مليون ر.س)",
"Cash flow (SAR m)": "التدفقات النقدية (مليون ر.س)",
"Date": "التاريخ",
"Total assets": "إجمالي الموجودات",
"Total liabilities": "إجمالي المطلوبات",
"Liabilities ÷ equity": "المطلوبات ÷ حقوق المساهمين",
"Equity ratio": "نسبة حقوق المساهمين",
"FY-#": "FY{1}",
"Basis": "الأساس",
"Operating": "التشغيلية",
"Investing": "الاستثمارية",
"Financing": "التمويلية",
"Closing cash": "النقد الختامي",
"FY#": "FY{1}",
"Full year": "سنة كاملة",
"YTD": "منذ بداية السنة",

/* ===== dividends ===== */
"Dividends & shareholder returns": "توزيعات الأرباح وعوائد المساهمين",
"All ten cash-dividend declarations since listing (Feb #). DPS in SAR per share. Fiscal-year DPS = interim + final attributable to that year.": "جميع إعلانات التوزيعات النقدية العشرة منذ الإدراج (فبراير {1}). الربح الموزع للسهم بالريال. والربح الموزع للسنة المالية = المرحلي + النهائي العائد لتلك السنة.",
"FY# DPS": "الربح الموزع للسهم FY{1}",
"#% payout of EPS": "نسبة التوزيع {1}% من ربحية السهم",
"DPS CAGR FY#–FY#": "نمو الربح الموزع المركب FY{1}–FY{2}",
"SAR # → #": "{1} ← {2} ر.س",
"Latest declaration": "آخر إعلان",
"Interim FY# ·": "مرحلي FY{1} ·",
"vs FY# interim": "مقابل مرحلي FY{1}",
"TTM dividends (record date)": "توزيعات آخر 12 شهراً (تاريخ الاستحقاق)",
"yield #% at SAR #": "العائد {1}% عند {2} ر.س",
"Cash returned FY#": "النقد الموزع عن FY{1}",
"≈ SAR #bn": "≈ {1} مليار ر.س",
"DPS × ~#m shares": "الربح الموزع × نحو {1} مليون سهم",
"Dividends since listing": "التوزيعات منذ الإدراج",
"SAR #/sh": "{1} ر.س/سهم",
"# declarations, all paid by account transfer": "{1} إعلانات، جميعها دُفعت بالتحويل للحساب",
"Dividend per share by declaration": "الربح الموزع للسهم حسب الإعلان",
"SAR per share, by announcement date": "ريال للسهم، حسب تاريخ الإعلان",
"EPS vs DPS & payout ratio": "ربحية السهم مقابل الربح الموزع ونسبة التوزيع",
"SAR per share (bars) · payout % of EPS (line)": "ريال للسهم (أعمدة) · نسبة التوزيع % من ربحية السهم (خط)",
"Dividend history": "سجل التوزيعات",
"Announced": "تاريخ الإعلان",
"Record date": "تاريخ الاستحقاق",
"Payment date": "تاريخ التوزيع",
"Type": "النوع",
"For FY": "عن السنة",
"DPS (SAR)": "الربح الموزع للسهم (ر.س)",
"Price at record": "السعر عند الاستحقاق",
"Yield": "العائد",
"Cash paid (SAR m)": "النقد المدفوع (مليون ر.س)",
"Final": "نهائي",
"Interim": "مرحلي",

/* ===== share price ===== */
"Share price & valuation": "سعر السهم والتقييم",
"Daily history since listing (# Feb #), # trading days, prices adjusted for corporate actions by the exchange. Valuation multiples use trailing-twelve-month figures known at each date (results release dates) and #m issued shares.": "السجل اليومي منذ الإدراج ({1} فبراير {2})، {3} يوم تداول، والأسعار معدلة لإجراءات الشركات من قبل السوق. وتستخدم مكررات التقييم أرقام آخر 12 شهراً المعروفة في كل تاريخ (تواريخ صدور النتائج) و{4} مليون سهم مصدر.",
"Last close": "آخر إغلاق",
"day · #-#-#": "اليوم · {1}-{2}-{3}",
"vs # close SAR #": "مقابل إغلاق {1} البالغ {2} ر.س",
"#-week range": "نطاق {1} أسبوعاً",
"-#% vs high": "-{1}% عن الأعلى",
"#% vs high": "{1}% عن الأعلى",
"Max drawdown (since listing)": "أقصى تراجع (منذ الإدراج)",
"peak-to-trough": "من القمة إلى القاع",
"Since listing (# Feb #)": "منذ الإدراج ({1} فبراير {2})",
"from SAR #": "من {1} ر.س",
"P/E (TTM) · P/B": "مكرر الربحية (آخر 12 شهراً) · مكرر القيمة الدفترية",
"on #m shares": "على {1} مليون سهم",
"Avg. daily turnover (YTD)": "متوسط قيمة التداول اليومي (منذ بداية العام)",
"liquidity": "السيولة",
"YTD ": "منذ بداية العام",
"ALL": "الكل",
"Closing price with #- & #-day averages": "سعر الإغلاق مع متوسطي {1} و{2} يوماً",
"Volume & drawdown from peak": "حجم التداول والتراجع من القمة",
"Shares traded (bars) · drawdown % (line)": "الأسهم المتداولة (أعمدة) · التراجع % (خط)",
"Valuation: P/E (TTM) and P/B": "التقييم: مكرر الربحية (آخر 12 شهراً) ومكرر القيمة الدفترية",
"Point-in-time multiples, starting once four quarters of EPS were published": "مكررات في لحظة زمنية محددة، تبدأ بعد نشر أربعة أرباع من ربحية السهم",
"Calendar-year price return": "عائد السعر للسنة الميلادية",
"% change in closing price (price only, excl. dividends)": "% التغير في سعر الإغلاق (السعر فقط دون التوزيعات)",
"Annual share-price statistics": "إحصاءات سعر السهم السنوية",
"Year": "السنة",
"Year-end close": "إغلاق نهاية السنة",
"Return": "العائد",
"High": "الأعلى",
"Low": "الأدنى",
"Ann. volatility": "التذبذب السنوي",
"Avg daily volume": "متوسط الكمية اليومية",
"Avg daily turnover (SAR m)": "متوسط القيمة اليومية (مليون ر.س)",
"# (from listing)": "{1} (منذ الإدراج)",
"# (YTD)": "{1} (منذ بداية العام)",

/* ===== forecast ===== */
"Forecast & scenario lab": "مختبر التوقعات والسيناريوهات",
"Predictive": "تنبؤي",
"Driver-based quarterly model through Q# #: revenue = same quarter last year × (# + growth); margins use annual targets plus Arabian Internet and Communications Services's own quarterly seasonality; zakat applied on pre-tax profit; DPS from payout ratio; implied price from next-#-month EPS × P/E. Move the sliders or pick a scenario — everything recalculates instantly.": "نموذج ربع سنوي قائم على المحركات حتى Q{1} {2}: الإيرادات = نفس الربع من العام السابق × ({3} + النمو)؛ وتستخدم الهوامش مستهدفات سنوية مع موسمية Arabian Internet and Communications Services Co. الربعية؛ وتُحتسب الزكاة على الربح قبل الزكاة؛ والربح الموزع من نسبة التوزيع؛ والسعر الضمني من ربحية السهم للأشهر الـ{4} القادمة × مكرر الربحية. حرّك المؤشرات أو اختر سيناريو — ويُعاد الحساب فوراً.",
"Assumptions": "الافتراضات",
"Reset to scenario": "إعادة الضبط إلى السيناريو",
"Target seek": "البحث عن المستهدف",
"What revenue growth is required for a target FY#E net profit?": "ما نمو الإيرادات المطلوب لتحقيق صافي ربح مستهدف في FY{1}E؟",
"Solve": "احسب",
"Revenue growth shift vs base path": "إزاحة نمو الإيرادات عن المسار الأساسي",
"+# pts": "+{1} نقطة",
"-# pts": "-{1} نقطة",
"Base path: Q#-# +#%, # +#%, # +#% YoY": "المسار الأساسي: Q{1}-{2} +{3}%، {4} +{5}%، {6} +{7}% سنوياً",
"Gross margin (annual target)": "هامش الربح الإجمالي (مستهدف سنوي)",
"#M-# actual #% · FY# #%": "الفعلي {1}M-{2} {3}% · FY{4} {5}%",
"Operating expenses % revenue": "المصروفات التشغيلية % من الإيرادات",
"Net other income % revenue": "صافي الإيرادات الأخرى % من الإيرادات",
"Murabaha income, associates, finance cost": "دخل المرابحة والشركات الزميلة وتكلفة التمويل",
"Zakat & tax rate on pre-tax profit": "معدل الزكاة والضريبة على الربح قبل الزكاة",
"#M-# effective #% · FY# #%": "الفعلي {1}M-{2} {3}% · FY{4} {5}%",
"Dividend payout ratio": "نسبة توزيع الأرباح",
"FY#–FY#: #%, #%, #%, #%": "FY{1}–FY{2}: {3}%، {4}%، {5}%، {6}%",
"Target P/E multiple": "مكرر الربحية المستهدف",
"Current #x · # peak #x": "الحالي {1}x · ذروة {2} {3}x",
"Weighted shares (m)": "الأسهم المرجحة (مليون)",
"≈#m implied by reported EPS": "≈{1} مليون وفق ربحية السهم المعلنة",
"FY#E net profit": "صافي ربح FY{1}E",
"vs FY# · EPS #": "مقابل FY{1} · ربحية السهم {2}",
"FY#E revenue": "إيرادات FY{1}E",
"vs FY#E": "مقابل FY{1}E",
"vs FY#E · margin #%": "مقابل FY{1}E · الهامش {2}%",
"FY#E EPS · DPS": "ربحية السهم · الربح الموزع FY{1}E",
"SAR per share": "ريال للسهم",
"Implied #M price": "السعر الضمني خلال {1} شهراً",
"NTM EPS # × #x": "ربحية السهم للأشهر الـ12 القادمة {1} × {2}x",
"P/E on FY#E": "مكرر الربحية على FY{1}E",
"dividend yield #%": "عائد التوزيعات {1}%",
"Revenue — actual vs forecast": "الإيرادات — الفعلي مقابل المتوقع",
"SAR m per quarter · shaded band = ±# pt growth sensitivity": "مليون ر.س لكل ربع · النطاق المظلل = حساسية النمو ±{1} نقاط",
"Net profit & EPS — actual vs forecast": "صافي الربح وربحية السهم — الفعلي مقابل المتوقع",
"SAR m (bars) · EPS SAR (line)": "مليون ر.س (أعمدة) · ربحية السهم بالريال (خط)",
"Annual outlook": "النظرة السنوية",
"Scenario comparison (preset assumptions)": "مقارنة السيناريوهات (افتراضات مسبقة)",
"Sensitivity — FY#E EPS": "الحساسية — ربحية السهم FY{1}E",
"Revenue growth shift (rows, pts) × gross margin (columns) at the current other assumptions": "إزاحة نمو الإيرادات (الصفوف، نقاط) × هامش الربح الإجمالي (الأعمدة) عند باقي الافتراضات الحالية",
"Model accuracy (back-test)": "دقة النموذج (اختبار رجعي)",
"Quarterly forecast detail": "تفاصيل التوقعات الربعية",
"Important:": "هام:",
"forecasts are model outputs driven by the assumptions shown, not company guidance and not investment advice. No public quantitative guidance from Arabian Internet and Communications Services is used in the sources. The implied price is a simple P/E-based illustration and should be read alongside market conditions and the company's own plans. Use this tool to test sensitivities and stress cases with the planning team.": "التوقعات مخرجات نموذج مبنية على الافتراضات المعروضة، وليست توجيهاً من الشركة ولا نصيحة استثمارية. ولا تُستخدم أي توجيهات كمية معلنة من Arabian Internet and Communications Services Co. في المصادر. والسعر الضمني توضيح بسيط قائم على مكرر الربحية ويجب قراءته مع ظروف السوق وخطط الشركة. استخدم هذه الأداة لاختبار الحساسيات وسيناريوهات الضغط مع فريق التخطيط.",
"Fiscal year ": "السنة المالية",
"FY#A": "FY{1}A",
"Actual": "فعلي",
"FY#E": "FY{1}E",
"#M actual + Q#E": "{1} أشهر فعلية + Q{2}E",
"Forecast": "توقع",
"FY#E rev growth": "نمو إيرادات FY{1}E",
"FY#E DPS": "الربح الموزع FY{1}E",
"Implied price": "السعر الضمني",
"vs current": "مقابل الحالي",
"Growth shift ↓ / GM →": "إزاحة النمو ↓ / الهامش →",
"Quarter": "الربع",
"Rev YoY": "نمو الإيرادات",
"Pre-tax": "قبل الزكاة",
"To reach SAR #m FY#E net profit you need growth": "لتحقيق صافي ربح قدره {1} مليون ر.س في FY{2}E تحتاج إلى نمو",
"vs the base path: FY#E revenue SAR #m (": "مقارنة بالمسار الأساسي: إيرادات FY{1}E بقيمة {2} مليون ر.س (",
"YoY), implying roughly": "سنوياً)، أي نحو",
"quarterly growth in #.": "نمواً ربعياً في {1}.",
"Apply to sliders": "تطبيق على المؤشرات",
"Naive momentum-seasonal rule (revenue = same quarter last year × last quarter's YoY growth) back-tested on # quarters: mean absolute error #%. Forecast uncertainty is wider the further out you go.": "قاعدة زخم موسمية مبسطة (الإيرادات = نفس الربع من العام السابق × نمو الربع الأخير سنوياً) تم اختبارها رجعياً على {1} ربعاً: متوسط الخطأ المطلق {2}%. وتزداد عدم اليقين في التوقعات كلما ابتعدنا في الزمن.",

/* ===== data & methodology ===== */
"Data, downloads & methodology": "البيانات والتنزيلات والمنهجية",
"Downloads": "التنزيلات",
"Excel workbook (formulas + scenario model) and Tableau-ready CSV files": "ملف إكسل (معادلات + نموذج السيناريوهات) وملفات CSV جاهزة لـ Tableau",
"Methodology & data notes": "المنهجية وملاحظات البيانات",
"Public information only:": "معلومات عامة فقط:",
"no confidential or internal Arabian Internet and Communications Services data is used anywhere in this dashboard.": "لا تُستخدم أي بيانات سرية أو داخلية لشركة Arabian Internet and Communications Services Co. في أي موضع من هذه اللوحة.",
"Source:": "المصدر:",
"Saudi Exchange (Tadawul) — company profile, issuer results announcements, dividends calendar and historical prices for symbol #, retrieved # Nov #.": "السوق المالية السعودية (تداول) — ملف الشركة وإعلانات نتائج المصدر وتقويم توزيعات الأرباح والأسعار التاريخية للرمز {1}، تم الاسترجاع في {2} نوفمبر {3}.",
"Quarterly series:": "السلسلة الربعية:",
"Q#–Q# from interim results; Q# = full year − nine months. Latest restated comparatives are used so quarters add to reported annual totals (rounding ±SAR #m).": "Q{1}–Q{2} من النتائج الأولية؛ وQ{3} = السنة كاملة − تسعة أشهر. وتُستخدم أحدث المقارنات المعاد عرضها لتتطابق الأرباع مع إجماليات السنة المعلنة (تقريب ±{4} مليون ر.س).",
"Restatements:": "إعادة العرض:",
"Gross profit for #–# and Q#/Q#-# equity were re-presented in later releases; figures here follow the latest comparatives.": "أُعيد عرض إجمالي الربح للأعوام {1}–{2} وحقوق المساهمين في Q{3}/Q{4}-{5} في إصدارات لاحقة؛ وتتبع الأرقام هنا أحدث المقارنات.",
"Opex": "المصروفات التشغيلية",
"= gross profit − operating profit.": "= إجمالي الربح − الربح التشغيلي.",
"is attributable to shareholders.": "عائد لمساهمي الشركة.",
"EPS": "ربحية السهم",
"as reported (≈#m weighted shares); valuation multiples use #m issued shares (matches the exchange's P/E).": "كما هي معلنة (≈{1} مليون سهم مرجح)؛ وتستخدم مكررات التقييم {2} مليون سهم مصدر (بما يطابق مكرر الربحية لدى السوق).",
"Balance sheet / cash flow": "المركز المالي / التدفقات النقدية",
"quarterly detail is only published on the profile for recent periods; older quarters are not available from the exchange profile.": "لا تُنشر التفاصيل الربعية في ملف الشركة إلا للفترات الأخيرة؛ ولا تتوفر الأرباع الأقدم من ملف السوق.",
"Forecast:": "التوقعات:",
"see the Forecast tab; assumptions are editable. Back-test uses the same momentum-seasonal logic on past quarters.": "راجع تبويب التوقعات؛ والافتراضات قابلة للتعديل. ويستخدم الاختبار الرجعي المنطق الموسمي ذاته على الأرباع السابقة.",
"The Capital Market Authority and Saudi Exchange take no responsibility for the contents of the underlying disclosures. This dashboard is an analytical aid for internal executive use and does not replace the audited financial statements.": "لا تتحمل هيئة السوق المالية ولا السوق المالية السعودية أي مسؤولية عن محتويات الإفصاحات الأصلية. وهذه اللوحة أداة تحليلية للاستخدام التنفيذي الداخلي ولا تحل محل القوائم المالية المدققة.",
"Excel workbook — all data, formulas, dashboard, scenario model": "ملف إكسل — جميع البيانات والمعادلات واللوحة ونموذج السيناريوهات",
"Quarterly P&L, margins, growth, TTM": "الأرباح والخسائر الربعية والهوامش والنمو وآخر 12 شهراً",
"Annual P&L, balance sheet, cash flow, dividends": "الأرباح والخسائر السنوية والمركز المالي والتدفقات النقدية والتوزيعات",
"Year-to-date cumulative metrics": "مقاييس تراكمية منذ بداية السنة",
"Quarterly metrics in long format (Tableau-friendly)": "المقاييس الربعية بصيغة طويلة (ملائمة لـ Tableau)",
"Daily OHLCV + DMA, drawdown, P/E, P/B": "الأسعار والكميات اليومية + المتوسطات المتحركة والتراجع ومكرر الربحية والقيمة الدفترية",
"Monthly OHLC & volume": "الأسعار والكميات الشهرية",
"Annual price statistics": "إحصاءات الأسعار السنوية",
"Dividend declarations": "إعلانات التوزيعات",
"Balance sheet snapshots": "لقطات المركز المالي",
"Cash flow (annual & YTD)": "التدفقات النقدية (سنوية ومنذ بداية السنة)",
"Business-line growth from commentary": "نمو خطوط الأعمال من التعليقات",
"Quarterly forecasts — Bear / Base / Bull": "التوقعات الربعية — متشائم / أساسي / متفائل",
"Annual forecasts by scenario": "التوقعات السنوية حسب السيناريو",
"Generated insights": "النقاط المُولَّدة"
};

/* ---- tooltips on tiles (keyed by tile label) ---- */
const AR_TIPS = {
 "TTM revenue":"إيرادات آخر 12 شهراً: مجموع الأرباع الأربعة الأخيرة المعلنة. تُخفف أثر الموسمية ليصبح النمو قابلاً للمقارنة من سنة لأخرى.",
 "TTM net profit":"الربح العائد للمساهمين خلال الأرباع الأربعة الأخيرة بعد الزكاة والضريبة. يعكس معدل الأرباح الحالي.",
 ytd_rev:"إيرادات السنة المالية حتى تاريخه. وتقارن النسبة بالفترة نفسها من السنة السابقة (نمو منذ بداية السنة على أساس متماثل).",
 ytd_np:"ربح السنة المالية حتى تاريخه العائد للمساهمين. وقد ترفعه أو تخفضه بنود لمرة واحدة — راجع نقطة جودة الأرباح.",
 q_opm:"الربح التشغيلي ÷ الإيرادات في الربع الأخير: كم يتبقى من كل ريال مبيعات بعد تكلفة المبيعات والمصروفات التشغيلية وقبل التمويل والزكاة.",
 q_np:"ربح الربع الأخير العائد للمساهمين. سنوياً = مقابل الربع نفسه قبل عام؛ ربعياً = مقابل الربع السابق.",
 "TTM EPS":"ربحية السهم خلال آخر أربعة أرباع (مجموع ربحية الأرباع). وهي أساس احتساب مكرر الربحية.",
 "ROE (TTM)":"العائد على حقوق المساهمين: صافي ربح آخر 12 شهراً ÷ متوسط حقوق المساهمين الحالية ومنذ سنة. يُقرأ مع تبويب المركز المالي إذا تحركت حقوق المساهمين بشدة.",
 "Equity / leverage":"حقوق المساهمين في أحدث تاريخ للمركز المالي. الرافعة = إجمالي المطلوبات ÷ حقوق المساهمين؛ وانخفاضها يعني اعتماداً أقل على مصادر التمويل الأخرى.",
 cf_ytd:"النقد المتولد من العمليات منذ بداية السنة المالية. النسبة هي النمو مقابل الفترة نفسها من العام الماضي؛ و«من صافي الربح» تبين تحويل الربح إلى نقد.",
 "Share price":"آخر سعر إغلاق في تداول (ر.س). منذ بداية العام = التغير منذ آخر إغلاق للسنة السابقة؛ والرقم الثاني الفارق عن أعلى مستوى في 52 أسبوعاً.",
 "P/E (TTM) · Market cap":"القيمة السوقية (السعر × 240 مليون سهم مصدر) ÷ صافي ربح آخر 12 شهراً، كما تحتسب السوق مكرر الربحية. العائد = التوزيعات خلال آخر 12 شهراً ÷ السعر.",
 dps_last:"الربح الموزع للسهم عن آخر سنة مالية كاملة (المرحلي + النهائي). نسبة التوزيع = الربح الموزع ÷ ربحية السهم، أي حصة الأرباح الموزعة.",
 dps_cagr:"معدل النمو السنوي المركب للربح الموزع للسهم بين أول وآخر سنة مالية كاملة معروضة.",
 "Latest declaration":"أحدث توزيع معلن وتغيره مقابل التوزيع السابق من النوع نفسه (مرحلي أو نهائي).",
 "TTM dividends (record date)":"التوزيعات التي وقع تاريخ استحقاقها خلال آخر 12 شهراً، والعائد على سعر اليوم.",
 cash_ret:"النقد المدفوع تقريباً للمساهمين عن آخر سنة مالية كاملة: الربح الموزع للسهم × الأسهم المرجحة.",
 "Dividends since listing":"مجموع الأرباح الموزعة للسهم منذ الإدراج.",
 "Last close":"آخر سعر تداول في أحدث جلسة والتغير اليومي.",
 "YTD":"التغير في السعر منذ آخر إغلاق للسنة الميلادية السابقة.",
 "52-week range":"أدنى وأعلى سعر خلال 52 أسبوعاً؛ وتبين النسبة بُعد السعر الحالي عن الأعلى.",
 "Max drawdown (since listing)":"أكبر تراجع من القمة إلى القاع في سعر الإغلاق منذ الإدراج — أسوأ هبوط واجهه حملة الأسهم.",
 "Since listing":"إجمالي التغير في السعر منذ إغلاق أول يوم تداول، دون احتساب التوزيعات.",
 "P/E (TTM) · P/B":"مكرر الربحية = القيمة السوقية ÷ صافي ربح آخر 12 شهراً. مكرر القيمة الدفترية = القيمة السوقية ÷ حقوق المساهمين. كلاهما على 240 مليون سهم مصدر.",
 "Avg. daily turnover (YTD)":"متوسط قيمة الأسهم المتداولة يومياً هذا العام — مؤشر على السيولة.",
 fc_np0:"تقدير النموذج للسنة المالية الحالية: الفعلي منذ بداية السنة مضافاً إليه توقع للأرباع المتبقية وفق الافتراضات على اليمين.",
 fc_rev1:"تقدير النموذج لإيرادات السنة المالية القادمة: كل ربع = نفس الربع من السنة السابقة × (1 + النمو).",
 fc_np1:"تقدير النموذج للربح العائد للمساهمين في السنة المالية القادمة بعد المصروفات التشغيلية والإيرادات الأخرى والزكاة. الهامش = صافي الربح ÷ الإيرادات.",
 fc_eps1:"ربحية السهم وفق النموذج (صافي الربح ÷ الأسهم المرجحة) والتوزيع الضمني من نسبة التوزيع.",
 "Implied 12M price":"قيمة توضيحية: ربحية السهم للأشهر الـ12 القادمة × مكرر الربحية المستهدف. ليست سعراً مستهدفاً ولا نصيحة — وسيلة لاختبار حساسية التقييم.",
 fc_pe1:"سعر اليوم مقسوماً على ربحية السهم المتوقعة للسنة المالية القادمة (مكرر مستقبلي)، مع عائد التوزيعات الضمني.",
 inv_rev:"معدل النمو السنوي المركب للإيرادات بين أول وآخر سنة مالية كاملة في البيانات.",
 inv_np:"معدل النمو السنوي المركب للربح العائد للمساهمين بين أول وآخر سنة مالية كاملة.",
 inv_fpe:"سعر اليوم ÷ ربحية السهم المتوقعة للسنة المالية القادمة في السيناريو الأساسي بتبويب التوقعات. مكرر مستقبلي، وليس توقعاً للسعر.",
 "P/E vs own history":"موقع مكرر الربحية الحالي (على ربحية السهم المعلنة) بين كل أيام التداول منذ توفر أربعة أرباع من ربحية السهم. 50 = الوسيط.",
 "TTM dividend yield":"التوزيعات التي وقع تاريخ استحقاقها خلال آخر 12 شهراً ÷ آخر سعر.",
 "Price vs 200-day avg":"آخر إغلاق مقابل متوسطه لـ 200 يوم — مؤشر بسيط للاتجاه."
};
const AR_CTIPS = [
 ["Quarterly revenue","الإيرادات في كل ربع (أعمدة) مع النمو مقابل الربع نفسه من العام السابق (خط). يُحتسب الربع الرابع بطرح التسعة أشهر من السنة كاملة."],
 ["Quarterly net profit","الربح العائد للمساهمين في كل ربع وهامش الربح الصافي (الربح ÷ الإيرادات)."],
 ["Annual revenue, EBITDA","إجماليات السنة المالية. والأرباح قبل الفوائد والضرائب والإهلاك كما أفصحت عنها Arabian Internet and Communications Services Co. (حيثما أُفصح عنها)."],
 ["Trailing-12-month","صافي الربح وربحية السهم لأربعة أرباع متحركة: اتجاه الأرباح الأساسي دون موسمية."],
 ["Revenue, gross, operating","الإيرادات وإجمالي الربح والربح التشغيلي وصافي الربح جنباً إلى جنب."],
 ["Quarterly revenue, gross","الإيرادات وإجمالي الربح والربح التشغيلي وصافي الربح جنباً إلى جنب."],
 ["Annual revenue, gross","الإيرادات وإجمالي الربح والربح التشغيلي وصافي الربح جنباً إلى جنب."],
 ["Year-over-year growth","النمو مقابل الفترة نفسها من العام السابق لكل بند؛ الخطوط فوق الصفر تعني نمواً."],
 ["Year-to-date vs prior year","نتائج تراكمية داخل السنة المالية قابلة للمقارنة من سنة لأخرى."],
 ["Quarter-on-quarter","التغير المتتابع عن الربع السابق — يعكس الموسمية والزخم."],
 ["Margin trends","هوامش الربح الإجمالي والأرباح قبل الفوائد والضرائب والإهلاك والتشغيلي والصافي كنسبة من الإيرادات."],
 ["Gross profit vs operating","إجمالي الربح والمصروفات التشغيلية (= إجمالي الربح − الربح التشغيلي)؛ والخط هو المصروفات % من الإيرادات — وانخفاضه يعني رافعة تشغيلية."],
 ["Seasonality","هامش الربح الإجمالي حسب الربع لكل سنة؛ والربع الرابع هو الأضعف هيكلياً."],
 ["Revenue mix drivers","نمو الإيرادات السنوي حسب خط الأعمال كما ورد في تعليق الإدارة على النتائج."],
 ["Assets, liabilities","إجماليات المركز المالي في كل تاريخ منشور."],
 ["Leverage & returns","المطلوبات ÷ حقوق المساهمين (أعمدة) والعائد السنوي على حقوق المساهمين/الموجودات (خطوط)."],
 ["Annual cash flow","النقد من الأنشطة التشغيلية والاستثمارية والتمويلية لكل سنة."],
 ["Cash conversion","التدفق النقدي التشغيلي كنسبة من صافي الربح (خط) والنقد الختامي (أعمدة)."],
 ["Dividend per share","كل إعلان توزيع؛ الأزرق الداكن = نهائي، السماوي = مرحلي."],
 ["EPS vs DPS","ربحية السهم والربح الموزع للسهم لكل سنة مالية؛ والخط هو نسبة التوزيع."],
 ["Closing price","الإغلاق اليومي مع المتوسطين المتحركين لـ 50 و200 يوم (مؤشرات اتجاه)."],
 ["Volume & drawdown","الأسهم المتداولة يومياً، ونسبة التراجع عن أعلى قمة سابقة."],
 ["Valuation: P/E","مكررات في لحظة زمنية محددة باستخدام أرقام آخر 12 شهراً المعروفة في كل تاريخ."],
 ["Calendar-year price return","التغير في سعر الإغلاق خلال كل سنة ميلادية (السعر فقط)."],
 ["Revenue — actual vs forecast","التاريخ مع الأرباع المتوقعة؛ والنطاق المظلل يبين حساسية نمو ±4 نقاط."],
 ["Net profit & EPS — actual","الربح وربحية السهم الربعية الفعلية والمتوقعة (البرتقالي)."],
 ["Sensitivity","ربحية السهم للسنة المالية القادمة عبر تركيبات النمو وهامش الربح الإجمالي؛ الأخضر = أعلى من الحالة الحالية، الأحمر = أقل."],
 ["Model accuracy","اختبار رجعي لقاعدة الإيرادات على أرباع سابقة — مدى بُعد التوقعات عن الفعلي."],
 ["Assumptions","محركات التوقع القابلة للتعديل. اختر سيناريو أو حرّك أي مؤشر."],
 ["Target seek","يحسب نمو الإيرادات المطلوب لتحقيق صافي ربح مستهدف للسنة المالية القادمة."]
];

/* ---- chart labels (dataset names, axis titles) ---- */
const AR_CH = {
 "Revenue (SAR m)":"الإيرادات (مليون ر.س)","YoY growth":"النمو السنوي","Net profit (SAR m)":"صافي الربح (مليون ر.س)","Net margin":"هامش الربح الصافي",
 "Revenue":"الإيرادات","EBITDA":"الأرباح قبل الفوائد والضرائب والإهلاك","Net profit":"صافي الربح","TTM net profit (SAR m)":"صافي ربح آخر 12 شهراً (مليون ر.س)","TTM EPS (SAR)":"ربحية السهم لآخر 12 شهراً (ر.س)",
 "Gross profit":"إجمالي الربح","Operating profit":"الربح التشغيلي","EPS":"ربحية السهم","Revenue QoQ":"الإيرادات ربعياً","Net profit QoQ":"صافي الربح ربعياً",
 "Gross margin":"هامش الربح الإجمالي","EBITDA margin":"هامش الأرباح قبل الفوائد والضرائب والإهلاك","Operating margin":"هامش التشغيل","Operating expenses":"المصروفات التشغيلية","Opex % revenue":"المصروفات % من الإيرادات",
 "Digital Business":"الأعمال الرقمية","Business Process Outsourcing":"إسناد العمليات التجارية","Professional Services":"الخدمات المهنية",
 "Total assets":"إجمالي الموجودات","Total liabilities":"إجمالي المطلوبات","Shareholders' equity":"حقوق المساهمين","Liabilities ÷ equity (x)":"المطلوبات ÷ حقوق المساهمين (x)",
 "ROE (annual)":"العائد على حقوق المساهمين (سنوي)","ROA (annual)":"العائد على الموجودات (سنوي)","Operating":"التشغيلية","Investing":"الاستثمارية","Financing":"التمويلية",
 "Closing cash (SAR m)":"النقد الختامي (مليون ر.س)","CFO ÷ net profit":"التدفق التشغيلي ÷ صافي الربح","DPS (SAR)":"الربح الموزع للسهم (ر.س)","SAR / share":"ر.س / سهم","DPS":"الربح الموزع للسهم",
 "Payout ratio":"نسبة التوزيع","SAR":"ر.س","Close":"الإغلاق","50-day avg":"متوسط 50 يوماً","200-day avg":"متوسط 200 يوم","Volume":"الحجم","Drawdown":"التراجع",
 "P/E (TTM)":"مكرر الربحية (آخر 12 شهراً)","P/B":"مكرر القيمة الدفترية","P/E (x)":"مكرر الربحية (x)","P/B (x)":"مكرر القيمة الدفترية (x)","Price return":"عائد السعر",
 "Actual":"فعلي","High (+4 pts)":"أعلى (+4 نقاط)","Low (−4 pts)":"أدنى (−4 نقاط)","Forecast":"توقع","EPS (SAR)":"ربحية السهم (ر.س)","Actual revenue":"الإيرادات الفعلية","Model prediction":"تنبؤ النموذج"
};

const AR_NUMSEP = {};

/* ---- official Saudi Riyal symbol (SAMA): always LEFT of the number, with a space; never mirrored ---- */
const LRI = "⁦", RLI = "⁧", PDI = "⁩", SYM = "⃁", NB = " ";
const NUMP = "(\\d[\\d,]*(?:\\.\\d+)?)";
const SGN = "([+\\-\\u2212\\u2013]?)";
function riyalEn(s){
  if(s.indexOf("SAR") < 0) return s;
  s = s.replace(new RegExp(SGN + "SAR ?" + NUMP + "(bn|m)?", "g"), (m, sg, n, u) => LRI + SYM + NB + sg + n + (u || "") + PDI);
  return s.replace(/\bSAR\b/g, SYM);
}
function riyalAr(s){
  if(s.indexOf("ر.س") < 0) return s;
  const U = "(مليار|مليون)";
  s = s.replace(new RegExp(SGN + NUMP + " " + U + " ر\\.س", "g"), (m, sg, n, u) => LRI + SYM + NB + RLI + u + PDI + NB + sg + n + PDI);
  s = s.replace(new RegExp(SGN + NUMP + " ر\\.س", "g"), (m, sg, n) => LRI + SYM + NB + sg + n + PDI);
  s = s.replace(new RegExp(U + " ر\\.س", "g"), (m, u) => SYM + NB + u);
  return s.replace(/ر\.س/g, SYM);
}
function riyal(s){ return typeof s === "string" ? riyalAr(riyalEn(s)) : s; }
function riyalC(s){ // canvas text: no bidi controls
  if(typeof s !== "string") return s;
  return s.replace(/\bSAR\b/g, SYM).replace(/(مليار|مليون) ر\.س/g, (m, u) => SYM + " " + u).replace(/ر\.س/g, SYM);
}

let LANG = "en";
function nz(s){ const nums = []; const key = s.replace(/\d+(?:,\d{3})*(?:\.\d+)?/g, m => { nums.push(m); return "#"; }); return {key, nums}; }
function post(s){
  return s
    .replace(/Q(\d)-(\d{2})/g, (m, q, y) => "الربع " + ORD[q] + " 20" + y)
    .replace(/H(\d)-(\d{2})/g, (m, h, y) => "النصف " + ORD[h] + " 20" + y)
    .replace(/(\d{1,2})M-(\d{2})/g, (m, n, y) => "أول " + n + " أشهر من 20" + y)
    .replace(/FY(\d{4})E/g, "السنة المالية $1 (متوقعة)").replace(/FY(\d{2})E/g, "السنة المالية 20$1 (متوقعة)")
    .replace(/FY(\d{4})A/g, "السنة المالية $1 (فعلية)").replace(/FY(\d{2})A/g, "السنة المالية 20$1 (فعلية)")
    .replace(/FY(\d{4})/g, "السنة المالية $1").replace(/FY(\d{2})/g, "السنة المالية 20$1")
    .replace(/\bQ([1-4]) (20\d\d)/g, (m, q, y) => "الربع " + ORD[q] + " " + y)
    .replace(/\bQ([1-4])(?!\d)/g, (m, q) => "الربع " + ORD[q]);
}
function trStr(raw){
  const s = raw.replace(/\s+/g, " ").trim(); if(!s) return null;
  const {key, nums} = nz(s); const t = AR[key]; if(t == null) return null;
  const out = t.includes("{") ? t.replace(/\{(\d+)\}/g, (m, n) => nums[n - 1] != null ? nums[n - 1] : "") : t;
  return post(out);
}
function T(s){ if(LANG !== "ar" || s == null) return s; return trStr(String(s)) || s; }
function trCh(s){ // chart label (legend / axis title)
  if(LANG !== "ar" || typeof s !== "string") return riyalC(s);
  if(AR_CH[s] != null) return AR_CH[s];
  const m = s.match(/^FY(\d{4})$/); if(m) return "السنة المالية " + m[1];
  const t = trStr(s); return riyalC(t || post(s));
}
function trCat(s){ // category tick labels (short)
  if(LANG !== "ar" || typeof s !== "string") return s;
  let m = s.match(/^Q(\d)-(\d{2})$/); if(m) return "ر" + m[1] + "-" + m[2];
  m = s.match(/^FY(\d{4})$/); if(m) return m[1];
  m = s.match(/^Q([1-4])$/); if(m) return "ر" + m[1];
  m = s.match(/^(\d{4}-\d{2}) ([FI])$/); if(m) return m[1] + (m[2] === "F" ? " ن" : " م");
  m = s.match(/^(\d{4}) \(from listing\)$/); if(m) return m[1] + " (منذ الإدراج)";
  m = s.match(/^(\d{4}) \(YTD\)$/); if(m) return m[1] + " (منذ بداية العام)";
  return s;
}
function tipFor(label){ return LANG === "ar" ? AR_TIPS[label] : null; }
function ctipFor(title){ if(LANG !== "ar") return null; const m = AR_CTIPS.find(c => c[0] === title); return m ? m[1] : null; }

/* ---- DOM translation (text nodes + a few attributes), reversible ---- */
const REC = new WeakMap();
function textNodes(root){
  const out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while(w.nextNode()){ const n = w.currentNode, p = n.parentElement; if(p && !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)) out.push(n); }
  return out;
}
function compute(en){
  const lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0], core = en.slice(lead.length, en.length - trail.length);
  if(!core) return en;
  let out = core;
  if(LANG === "ar"){ const tr = trStr(core); out = tr != null ? tr : post(core); }
  out = riyal(out);
  return out === core ? en : lead + out + trail;
}
function apply(root){
  root = root || document.body;
  textNodes(root).forEach(n => {
    const r = REC.get(n);
    if(r && n.nodeValue === r.out){
      if(r.lang === LANG) return;
      const v = compute(r.src); r.lang = LANG;
      if(v !== r.out){ n.nodeValue = v; if(v === r.src) REC.delete(n); else r.out = v; }
      return;
    }
    const src = n.nodeValue, v = compute(src);
    if(v !== src){ REC.set(n, {src, out: v, lang: LANG}); n.nodeValue = v; }
  });
  root.querySelectorAll && root.querySelectorAll("[title]").forEach(e => {
    if(LANG === "ar"){ const en = e.dataset.enTitle || e.getAttribute("title"); const ar = trStr(en); if(ar){ e.dataset.enTitle = en; e.setAttribute("title", ar); } }
    else if(e.dataset.enTitle){ e.setAttribute("title", e.dataset.enTitle); delete e.dataset.enTitle; }
  });
}
function setDocLang(l){
  LANG = l;
  document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  if(!document.documentElement.dataset.enTitle) document.documentElement.dataset.enTitle = document.title;
  document.title = l === "ar" ? (trStr("Arabian Internet and Communications Services (7202) – Financial Analytics") || document.title) : document.documentElement.dataset.enTitle;
}
window.I18N = {riyal, riyalC, T, trCh, trCat, tipFor, ctipFor, apply, setDocLang, get lang(){ return LANG; }};
})();
