/* v5 (v2.6.0): A-to-Z interview readiness: HR + negotiation pack, STAR answers, extra site/office topics.
   Honesty rules: no invented employers, titles, numbers or tools. Personal facts (licence, mobility, weakness) are editable fields in My CV.
   Spoken length target: 30-45 seconds = one SAY FIRST sentence + 3 short bullets. */
(function () {
var K = window.KB;
function T(id, cat, tags, q, quick, deep, ur) { return { id: id, cat: cat, tags: tags, q: q, quick: quick, deep: deep, ur: ur }; }

/* ---- editable personal fields (defaults are neutral, never invented facts) ---- */
K.cvOldAll = {
  lic: ["Licence status: please confirm your exact status in My CV before the interview."],
  mob: ["I am based in Rabigh and open to project locations across KSA, subject to accommodation, transport and allowances."],
  weak: ["I am still building depth on the newer IP and network side of systems beyond cabling and testing, so I study vendor documents and ask for hands-on exposure."]
};
K.cvDefaults.lic = "Valid Saudi Arabia Driving License.";
K.cvDefaults.mob = "Open to relocating anywhere in Saudi Arabia (with valid Saudi driving license).";
K.cvDefaults.weak = "Sometimes I double-check documentation and inspection details more than necessary to make sure nothing is missed, which can slow me down slightly. I'm managing this by using standardized checklists and prioritizing urgent items first.";
K.cvDefaults.sal = "Open to discussing a competitive market package based on the role scope and responsibilities.";
K.cvUr.lic = "درست سعودی عرب ڈرائیونگ لائسنس۔";
K.cvUr.mob = "پورے سعودی عرب میں منتقل ہونے کے لیے تیار (درست سعودی ڈرائیونگ لائسنس کے ساتھ)۔";
K.cvUr.weak = "کبھی کبھی میں دستاویزات اور معائنے کی تفصیلات ضرورت سے زیادہ دوبارہ چیک کرتا ہوں تاکہ کچھ رہ نہ جائے، جس سے رفتار تھوڑی کم ہو سکتی ہے۔ میں معیاری چیک لسٹس اور فوری کاموں کو پہلے رکھ کر اسے سنبھالتا ہوں۔";
K.cvUr.sal = "رول کے دائرے اور ذمہ داریوں کی بنیاد پر مسابقتی مارکیٹ پیکیج پر بات کرنے کے لیے تیار۔";

var REPLACED = ["cv-pitch", "cv-why-leave", "cv-strength-weak"];
K.topics = K.topics.filter(function (t) { return REPLACED.indexOf(t.id) < 0; });

K.topics = K.topics.concat([
/* ================= HR & NEGOTIATION ================= */
T("cv-pitch", "CV", "tell me about yourself introduce yourself introduction walk me through your background profile summary pitch cv resume kashif career so far",
 "Tell me about yourself / Introduce yourself / Walk me through your background",
 ["B.Tech in Electronics Engineering plus a DAE in Instrumentation.",
  "Five-plus years in Saudi Arabia on ELV and low-current: Junior Site Engineer with MOBCO on the KAUST Hotel project, now QC Inspector at Red Sea Steel Industries.",
  "Strengths: inspections and testing, troubleshooting, NCR / WIR / MIR documentation and HSE discipline.",
  "Available immediately, Iqama transferable, and ready to bring this to your low-current QC scope."],
 "Keep it to 30 to 45 seconds: who you are, where you worked, what you inspect, why you are reliable, availability. If they ask for more: [[ex1]] [[ex4]] Say only what is true.",
 "تعارف: میں Kashif Ali Shah ہوں، B.Tech Electronics Engineering اور DAE Instrumentation۔ سعودی عرب میں پانچ سال سے زیادہ ELV اور low-current کا تجربہ: MOBCO کے ساتھ KAUST Hotel پروجیکٹ پر Junior Site Engineer اور اب Red Sea Steel Industries میں QC Inspector۔ مضبوط پہلو: انسپکشن اور ٹیسٹنگ، troubleshooting، NCR / WIR / MIR دستاویزات اور HSE نظم۔ فوری دستیاب، Iqama ٹرانسفر ایبل۔"),
T("hr-sal-current", "CV", "current salary present salary how much do you earn drawing package basic allowances payslip what are you earning now",
 "What is your current salary?",
 ["Answer with your real figure: basic plus allowances, exactly as on your payslip. Never inflate it.",
  "Then move to value: what matters most to me is the role scope, growth and the total package.",
  "Ask: what is the budgeted range for this position?",
  "Offers are often checked against payslips or contracts, so an honest number protects you."],
 "Say the number once, calmly, then redirect to the role. Do not apologise for it and do not round it up. If you prefer not to give it first, say you would like to hear the budgeted range for the role and will then be fully open.",
 "موجودہ تنخواہ: اپنی اصل رقم بتائیں، basic اور الاؤنسز، جیسا پے سلپ پر ہے۔ بڑھا کر نہ بتائیں۔ پھر کردار کے دائرے، ترقی اور مکمل پیکیج پر بات لے جائیں۔ پوچھیں کہ اس پوزیشن کی بجٹ رینج کیا ہے۔ آفر اکثر پے سلپ یا کنٹریکٹ سے ملائی جاتی ہے۔"),
T("hr-sal-expected", "CV", "expected expecting expects salary expectation expected package how much do you want salary expectation range ctc ask for",
 "What is your expected salary?",
 ["Based on five-plus years in ELV and low-current and the scope of this QC role, I expect a package in line with the market for this level.",
  "[[sal]]",
  "Speak total package: basic, housing, transport, food, medical, annual ticket, end-of-service.",
  "Close: I am confident we can agree if the role and growth fit."],
 "Decide your range and your walk-away number before the interview. Never name a single low number first. If pushed, ask for their range and respond to it.",
 "متوقع تنخواہ: میرے پانچ سال سے زیادہ ELV اور low-current تجربے اور اس QC کردار کے دائرے کے مطابق مارکیٹ کے برابر پیکیج۔ پہلے سے طے کی ہوئی رینج بتائیں، ایک کم رقم نہیں۔ مکمل پیکیج کی بات کریں: basic، رہائش، ٹرانسپورٹ، کھانا، میڈیکل، سالانہ ٹکٹ، end-of-service۔"),
T("hr-negotiate", "CV", "open to negotiation negotiable negotiate flexible flexibility offer counter offer package discuss can we adjust",
 "Are you open to negotiation?",
 ["Yes, I am flexible within reason; the whole package matters more than one line.",
  "Ask what is fixed and what is flexible: allowances, annual ticket, medical, accommodation, review date.",
  "Ask for the offer in writing and for a performance review after six months.",
  "Do not accept or refuse on the spot: thank them and ask for time to review the written offer."],
 "Professional Saudi-style negotiation: stay warm, talk total package and scope, protect your floor, and trade benefits or a review date instead of simply lowering your number.",
 "کیا آپ بات چیت کے لیے تیار ہیں؟ جی ہاں، معقول حد تک لچک ہے، ایک لائن سے زیادہ مکمل پیکیج اہم ہے۔ پوچھیں کہ کیا مقرر ہے اور کیا لچکدار: الاؤنسز، ٹکٹ، میڈیکل، رہائش، ریویو کی تاریخ۔ تحریری آفر اور چھ ماہ بعد جائزہ مانگیں۔ موقع پر ہاں یا نہ نہ کہیں۔"),
T("cv-why-leave", "CV", "why do you want to leave your current company why leave red sea steel why are you looking for a new role reason for leaving looking to change job why change why resign",
 "Why do you want to leave your current company?",
 ["I am grateful for what I learned at Red Sea Steel Industries.",
  "I am looking for a bigger C4 / low-current QC scope and faster growth.",
  "This role matches where my skills are strongest.",
  "I will leave on good terms with a clean handover."],
 "Forward-looking only: growth, scope and fit. Never criticise the current employer, manager or salary. Confirm probation, allowances, annual ticket, medical and end-of-service at the offer stage.",
 "موجودہ کمپنی کیوں چھوڑ رہے ہیں؟ Red Sea Steel Industries میں جو سیکھا اس کا شکر گزار ہوں۔ میں بڑے C4 / low-current QC دائرے اور تیز ترقی کا خواہش مند ہوں۔ یہ کردار میری مضبوط مہارتوں سے ملتا ہے۔ صاف ہینڈ اوور کے ساتھ اچھے انداز میں رخصت ہوں گا۔ کبھی شکایت نہ کریں۔"),
T("hr-notice", "CV", "notice period joining date when can you join start date available availability immediate iqama transfer transferable sponsorship kafala visa",
 "When can you join us? What is your notice period? Is your Iqama transferable?",
 ["I am available immediately.",
  "My Iqama is transferable, so there is no visa delay on your side.",
  "I will complete a clean handover of anything open.",
  "I can start on your date once I have the offer letter."],
 "Be exact and consistent with your documents. Say immediate only if it is true on the day.",
 "نوٹس اور جوائننگ: میں فوری دستیاب ہوں۔ میری Iqama ٹرانسفر ایبل ہے اس لیے ویزا میں تاخیر نہیں۔ کوئی کھلا کام ہو تو صاف ہینڈ اوور کروں گا۔ آفر لیٹر ملتے ہی آپ کی تاریخ پر شروع کر سکتا ہوں۔"),
T("hr-relocate", "CV", "relocation relocate mobility travel project location different city site transfer willing to move rabigh jeddah riyadh accommodation rotation",
 "Are you willing to relocate or travel to project sites in KSA?",
 ["[[mob]]",
  "Ask: which locations, accommodation, transport and rotation or leave pattern?",
  "My inspection standard is the same on every site."],
 "Answer with your real position. If you have limits (family, city), say them politely rather than agreeing and failing later.",
 "منتقلی اور سفر: اپنی اصل پوزیشن بتائیں۔ پوچھیں: مقامات کون سے، رہائش، ٹرانسپورٹ اور چھٹی کا نظام کیا ہے۔ ہر سائٹ پر میرا معیار ایک جیسا رہتا ہے۔"),
T("hr-licence", "CV", "saudi driving license licence driving licence drive car vehicle transport own car do you drive",
 "Do you have a Saudi driving licence?",
 ["[[lic]]",
  "If you do not hold one, say so plainly; only promise to obtain one if you really will.",
  "Never claim a licence you cannot show."],
 "Set your exact status in My CV so this card reads correctly. Being honest here avoids a document-check problem later.",
 "سعودی ڈرائیونگ لائسنس: اپنی درست حیثیت بتائیں۔ اگر لائسنس نہیں تو صاف بتائیں۔ لائسنس لینے کا وعدہ تب کریں جب واقعی ارادہ ہو۔ جو لائسنس دکھا نہ سکیں اس کا دعویٰ نہ کریں۔"),
T("cv-strength-weak", "CV", "strengths weaknesses weakness strength greatest strength biggest weakness area of improvement what are your strengths",
 "What are your strengths and your weakness?",
 ["Strengths: hands-on ELV testing, troubleshooting and documentation discipline (NCR / WIR / MIR).",
  "I stay calm under pressure and escalate with evidence, not opinion.",
  "Weakness: [[weak]]",
  "Then show the fix and your progress."],
 "Use a real, non-critical weakness with an action you take weekly. Never say you have none. Edit the weakness in My CV so it is your own.",
 "مضبوط پہلو: عملی ELV ٹیسٹنگ، troubleshooting اور دستاویزی نظم (NCR / WIR / MIR)۔ دباؤ میں پرسکون رہتا ہوں اور ثبوت کے ساتھ بات کرتا ہوں۔ کمزوری: اپنی اصل کمزوری بتائیں، پھر بتائیں کہ اسے کیسے بہتر کر رہے ہیں۔"),
T("hr-pressure", "CV", "pressure tight deadline deadlines stress time management priorities handle pressure multiple tasks workload urgent",
 "How do you handle pressure and tight deadlines?",
 ["I prioritise safety and hold points first, then whatever blocks other trades.",
  "I plan inspections in batches and give the contractor early notice.",
  "I never skip a hold point to save time; I raise the delay with facts.",
  "That keeps the records complete and the schedule risk visible early."],
 "Show a method, not a feeling. Mention one real situation if you have it, in your own words.",
 "دباؤ اور ڈیڈ لائن: پہلے حفاظت اور hold points، پھر وہ کام جو دوسرے ٹریڈز کو روکتا ہو۔ انسپکشن بیچ میں پلان کرتا ہوں اور کنٹریکٹر کو پہلے اطلاع دیتا ہوں۔ وقت بچانے کے لیے hold point نہیں چھوڑتا، تاخیر حقائق کے ساتھ اوپر بتاتا ہوں۔"),
T("hr-conflict", "CV", "conflict disagreement contractor site engineer pushback argue dispute difficult person rejected work handle conflict",
 "How do you handle a conflict with a contractor or site engineer?",
 ["Stay calm and factual: show the drawing, the specification clause and a photo.",
  "Listen first; separate the person from the issue.",
  "Agree the fix and a re-inspection date in writing.",
  "If it stays open, escalate to the QC manager or consultant: the specification decides, not opinion."],
 "Respect plus evidence. Never sign off to avoid an argument.",
 "کنٹریکٹر یا سائٹ انجینئر سے اختلاف: پرسکون اور حقائق کے ساتھ، ڈرائنگ، اسپیک کی شق اور تصویر دکھائیں۔ پہلے سنیں، شخص اور مسئلہ الگ رکھیں۔ حل اور دوبارہ انسپکشن کی تاریخ تحریری طے کریں۔ حل نہ ہو تو QC مینیجر یا کنسلٹنٹ کو اوپر لے جائیں، فیصلہ اسپیک کرتی ہے۔"),
T("hr-5yrs", "CV", "five years 5 years future career goal where do you see yourself plan growth ambition senior",
 "Where do you see yourself in five years?",
 ["Growing into a senior QC / C4 inspector or QA/QC engineer.",
  "Building depth in fire alarm, CCTV and network systems, supported by my SCE accreditation once verified.",
  "Taking more responsibility, training juniors and growing with your company."],
 "Show commitment to the field and to this employer. Do not mention leaving for another country or industry.",
 "پانچ سال بعد: سینئر QC / C4 انسپکٹر یا QA/QC انجینئر۔ فائر الارم، CCTV اور نیٹ ورک سسٹمز میں گہرائی، SCE تصدیق کے بعد۔ زیادہ ذمہ داری، جونیئرز کی تربیت اور آپ کی کمپنی کے ساتھ ترقی۔"),
T("hr-hire-you", "CV", "why should we hire you hire you why you best candidate what makes you different value you bring",
 "Why should we hire you?",
 ["Hands-on ELV experience plus QC discipline: I know what correct looks like and prove it with records.",
  "Five-plus years in KSA, familiar with MAR, MIR, WIR and NCR flows and Civil Defense expectations.",
  "Immediate joining with a transferable Iqama.",
  "Calm under pressure and honest in every report."],
 "Three reasons maximum: skill, local experience, reliability and availability.",
 "ہم آپ کو کیوں رکھیں؟ عملی ELV تجربہ اور QC نظم، سعودی عرب میں پانچ سال سے زیادہ، MAR / MIR / WIR / NCR اور سول ڈیفنس سے واقفیت، فوری جوائننگ اور ٹرانسفر ایبل Iqama۔ دباؤ میں پرسکون اور ہر رپورٹ میں ایماندار۔"),
T("hr-questions-for-us", "CV", "any questions for us do you have any questions questions for you closing question last question ask interviewer anything you want to ask",
 "Do you have any questions for us?",
 ["What does success look like in the first 90 days of this role?",
  "Which projects, systems and standards will I be inspecting, and who will I report to?",
  "What are the next steps and the timeline for the decision?"],
 "Always ask two or three. Optional fourth: is there training or certification support for the team? Never ask about salary first.",
 "کیا آپ کے کوئی سوالات ہیں؟ پہلے 90 دن میں کامیابی کا مطلب کیا ہے؟ کن پروجیکٹس، سسٹمز اور معیارات کا معائنہ کرنا ہوگا اور رپورٹنگ کس کو ہوگی؟ اگلے مراحل اور فیصلے کی مدت کیا ہے؟ دو تین سوال ضرور پوچھیں۔"),

/* ================= STAR ANSWERS (built from your own examples) ================= */
T("star-ncr", "CV", "tell me about a time you issued raised an ncr nonconformance report star example situation incident rejected material wrong material found",
 "Tell me about a time you issued an NCR.",
 ["Situation: material arrived that did not match the approved MAR.",
  "Action: I held and tagged it, then raised the NCR with photos and model and serial evidence.",
  "Result: the wrong material was never installed, and the NCR closed after root cause and re-inspection."],
 "In your own words: [[ex2]] [[ex4]]",
 "NCR جاری کرنے کی مثال: Situation: ایسا مٹیریل آیا جو منظور شدہ MAR سے مختلف تھا۔ Action: روکا، ٹیگ کیا اور تصویروں اور ماڈل / سیریل ثبوت کے ساتھ NCR جاری کیا۔ Result: غلط مٹیریل کبھی انسٹال نہیں ہوا اور NCR روٹ کاز اور دوبارہ انسپکشن کے بعد بند ہوا۔"),
T("star-pushback", "CV", "tell me about a time contractor pushback pushed back pressure to skip inspection close ceiling trench hold point disagreement star example",
 "Tell me about a time a contractor pushed back on your inspection.",
 ["Situation: the contractor wanted to close a ceiling or trench before the hold-point inspection.",
  "Action: I showed the ITP and the specification, held the point and offered the earliest inspection slot.",
  "Result: the work closed only after release, with the evidence on file."],
 "In your own words: [[ex4]]",
 "کنٹریکٹر کے دباؤ کی مثال: Situation: کنٹریکٹر hold point انسپکشن سے پہلے چھت یا trench بند کرنا چاہتا تھا۔ Action: ITP اور اسپیک دکھائی، hold point برقرار رکھا اور جلد انسپکشن وقت دیا۔ Result: ریلیز کے بعد ہی کام بند ہوا اور ثبوت فائل میں رکھا۔"),
T("star-fault", "CV", "tell me about a time you found resolved a major fault problem troubleshooting defect fire alarm loop earth fault open circuit star example",
 "Tell me about a time you found or resolved a major fault.",
 ["My method, from my pre-commissioning work: [[ex1]]",
  "Action: read the panel log, isolate the circuit, split at junction boxes, then megger and continuity.",
  "Result: the fault cleared, I retested and filed the signed record."],
 "Use a real event if you have one and keep the numbers true. If not, present this as your method.",
 "بڑی خرابی حل کرنے کی مثال: میرا طریقہ: پینل لاگ پڑھنا، سرکٹ الگ کرنا، junction box پر تقسیم کر کے megger اور continuity۔ نتیجہ: خرابی دور ہوئی، دوبارہ ٹیسٹ کیا اور دستخط شدہ ریکارڈ فائل کیا۔"),

/* ================= EXTRA SITE / OFFICE ================= */
T("site-containment-fill", "QC Site", "conduit tray fill 40 percent containment trunking cable tray ladder capacity segregation spare capacity supports covers",
 "How do you check conduit and cable tray fill (the 40% rule) and containment?",
 ["Fill stays under 40% of the cross-section for conduit and tray, as per the project spec, leaving spare capacity.",
  "Check segregation: power, ELV and fire alarm cables in separate trays or with barriers.",
  "Check supports, covers, bend radius and earth continuity of metal tray.",
  "Verify against the approved shop drawing before pulling cable and record it on the WIR."],
 "The 40% figure is the common rule; always confirm the contract specification.",
 "Conduit اور tray fill: اسپیک کے مطابق cross-section کا 40 فیصد سے کم، تاکہ spare گنجائش رہے۔ power، ELV اور فائر الارم کیبل الگ ٹرے یا barrier کے ساتھ۔ سپورٹس، کور، bend radius اور میٹل ٹرے کی earth continuity دیکھیں۔ کیبل کھینچنے سے پہلے منظور شدہ shop drawing سے ملائیں اور WIR میں ریکارڈ کریں۔"),
T("site-termination-rack", "QC Site", "termination terminate terminations rack dressing dress patch panel labelling cable management bend radius velcro ferrules glands heat shrink punch down untwist",
 "How do you inspect terminations and rack dressing?",
 ["Terminals: correct ferrules, no loose strands, secure grip, shields and glands done right.",
  "Cat6 / Cat6A: untwist kept short (about 13 mm per your sheet), bend radius respected, no tight ties.",
  "Rack: velcro dressing, labels both ends matching the red-line as-built, ports in order, earth bar bonded.",
  "I record pass or fail on the checklist with photos before closing."],
 "Defects here are cheap to fix now and expensive after handover.",
 "Terminations اور rack dressing: ٹرمینل پر درست ferrule، کھلے strands نہیں، shield اور gland درست۔ Cat6/6A میں untwist کم (آپ کی شیٹ کے مطابق تقریباً 13 mm)، bend radius برقرار۔ Rack میں velcro، دونوں سروں پر لیبل جو red-line as-built سے ملیں، earth bar bonded۔ بند کرنے سے پہلے چیک لسٹ اور تصاویر۔"),
T("site-bonding", "QC Site", "grounding bonding earthing earth bar tmgb tgb screens shield rack bonding equipotential earth continuity conductor",
 "How do you check grounding and bonding for ELV systems?",
 ["Racks, trays and metallic conduits are bonded to the earth bar with proper lugs and labels.",
  "Cable screens are earthed as the manufacturer specifies, usually at one end only.",
  "I test bonding continuity and earth resistance (fall of potential) and compare with the spec.",
  "Telecom rooms follow TIA-607 with TMGB and TGB."],
 "Bonding failures cause noise, false alarms and safety risk, so record the values.",
 "گراؤنڈنگ اور بانڈنگ: ریک، ٹرے اور میٹل conduit کو earth bar سے درست lug اور لیبل کے ساتھ bond کریں۔ شیلڈ مینوفیکچرر کے مطابق، عموماً ایک سرے پر earth۔ bonding continuity اور earth resistance (fall of potential) ٹیسٹ کر کے اسپیک سے ملائیں۔ ٹیلی کام روم TIA-607 کے مطابق۔"),
T("site-wah", "QC Site", "working at height scaffold ladder harness mewp scissor lift permit rescue plan fall protection height safety",
 "How do you ensure safety when working at height?",
 ["Valid PTW and JSA first; trained and fit workers.",
  "Right equipment: tagged scaffold or MEWP; a ladder only for short, light tasks.",
  "Harness inspected and tied off, area below barricaded, rescue plan ready.",
  "I have stop-work authority and use it if conditions are unsafe."],
 "Safety first answer: no permit, no work.",
 "اونچائی پر کام کی حفاظت: پہلے درست PTW اور JSA، تربیت یافتہ اور فٹ عملہ۔ ٹیگ شدہ scaffold یا MEWP، سیڑھی صرف مختصر ہلکے کام کے لیے۔ ہارنس چیک شدہ اور بندھا ہوا، نیچے کا علاقہ بند، ریسکیو پلان تیار۔ غیر محفوظ حالات میں کام روکنے کا اختیار استعمال کرتا ہوں۔"),
T("site-witness", "QC Site", "witness test witness testing sat fat client consultant attend test procedure signed test report calibrated instruments acceptance test",
 "How do you conduct witness testing of a system?",
 ["Approved test procedure, calibrated instruments (certificate in hand) and notice given.",
  "Run the test step by step with the consultant or client and record actual values.",
  "A failure means stop, log, fix and retest that test from the start; I never sign on assumption.",
  "Sign the report on the spot and file it in the dossier."],
 "Show discipline: procedure, calibration, evidence, signature.",
 "ویٹنس ٹیسٹنگ: منظور شدہ ٹیسٹ پروسیجر، calibrated آلات (سرٹیفکیٹ ساتھ) اور پیشگی اطلاع۔ کنسلٹنٹ یا کلائنٹ کے ساتھ قدم بہ قدم ٹیسٹ اور اصل ویلیوز ریکارڈ۔ ناکامی پر رکیں، لاگ کریں، ٹھیک کریں اور وہ ٹیسٹ شروع سے دہرائیں۔ رپورٹ پر موقع پر دستخط اور ڈوزیئر میں فائل۔"),
T("off-ir-fir", "QC Office", "ir inspection request fir field inspection report rfa request for approval wir rfi request for inspection difference material approval forms",
 "What are RFA, IR / WIR, FIR and RFI, and how do they differ?",
 ["RFA (or MAR): request approval of a material or drawing before it is used.",
  "IR / WIR: request to inspect completed work; the FIR is the consultant's result: approved, approved with comments or rejected.",
  "RFI: a question to clarify a drawing or specification, not an inspection.",
  "Approval before purchase, inspection before concealment."],
 "Form names vary by project, so follow the contract's document control procedure.",
 "RFA، IR / WIR، FIR اور RFI: RFA مٹیریل یا ڈرائنگ کی منظوری کی درخواست، استعمال سے پہلے۔ IR / WIR مکمل کام کے معائنے کی درخواست اور FIR کنسلٹنٹ کا نتیجہ: منظور، تبصرے کے ساتھ منظور یا مسترد۔ RFI ڈرائنگ یا اسپیک کی وضاحت کا سوال ہے۔ خریداری سے پہلے منظوری، چھپانے سے پہلے انسپکشن۔"),
T("off-incr", "QC Office", "incr internal ncr non conformance internal contractor consultant issued difference ncr lifecycle root cause closure cpar",
 "What is an INCR and how is it different from an NCR?",
 ["NCR is raised against a nonconformity formally, usually by the consultant or client.",
  "INCR is the contractor's own internal NCR raised by QC before the consultant sees the problem (naming varies, check the project QA plan).",
  "Lifecycle: evidence, root cause, disposition, corrective and preventive action, re-inspection, close.",
  "I never close one without a physical re-inspection."],
 "If the project uses different terms, say so and explain the lifecycle, which is the same.",
 "INCR اور NCR میں فرق: NCR باقاعدہ طور پر عموماً کنسلٹنٹ یا کلائنٹ جاری کرتا ہے۔ INCR کنٹریکٹر کی اپنی اندرونی NCR ہے جو QC کنسلٹنٹ کے دیکھنے سے پہلے جاری کرتا ہے (نام پروجیکٹ کے مطابق مختلف ہو سکتے ہیں)۔ مراحل: ثبوت، روٹ کاز، disposition، corrective اور preventive action، دوبارہ انسپکشن اور بندش۔")
]);

/* ---- spoken openers (first sentence) ---- */
var S = K.say = K.say || {};
S["cv-pitch"] = "I'm Kashif Ali Shah, an electronics engineer with five-plus years in Saudi Arabia on ELV and low-current projects, now working as a QC Inspector at Red Sea Steel Industries.";
S["hr-sal-current"] = "I'm happy to be open about it: my current package is my basic plus allowances as per my payslip, and what matters most to me is the scope of the role and the total package.";
S["hr-sal-expected"] = "I'm looking for a package in line with the market for a low-current QC inspector with my experience, and I'm open to discuss it as a whole: basic, allowances and benefits.";
S["hr-negotiate"] = "Yes, I'm flexible within reason; for me the total package, the scope and a clear review date matter more than a single figure.";
S["cv-why-leave"] = "I'm grateful for what I learned at Red Sea Steel Industries, and I'm now looking for a bigger C4 and low-current QC scope where I can grow faster.";
S["hr-notice"] = "I'm available immediately and my Iqama is transferable, so I can join as soon as I receive the offer.";
S["hr-relocate"] = "[[mob]]";
S["hr-licence"] = "[[lic]]";
S["cv-strength-weak"] = "My strength is hands-on ELV testing with strict documentation discipline, and my honest area to improve is that I sometimes double-check details more than necessary, which I manage with standard checklists and by prioritising urgent items first.";
S["hr-pressure"] = "Under pressure I go back to priorities: safety and hold points first, then whatever blocks other trades, and I raise any delay early with facts.";
S["hr-conflict"] = "I stay calm and factual: I show the drawing, the specification clause and a photo, agree the fix and a re-inspection date, and escalate only if it stays open.";
S["hr-5yrs"] = "In five years I see myself as a senior QC or C4 inspector, with deeper skills in fire alarm, CCTV and networks, and training juniors.";
S["hr-hire-you"] = "You get an engineer who has built these systems and now verifies them: hands-on ELV experience, QC discipline, local KSA experience and immediate availability.";
S["hr-questions-for-us"] = "Yes: what does success look like in the first 90 days, which systems and standards will I be inspecting, and what are the next steps?";
S["star-ncr"] = "Let me give a real example: material arrived that did not match the approved MAR, so I held it and raised an NCR with evidence.";
S["star-pushback"] = "A contractor once wanted to close a ceiling before the hold-point inspection, so I showed the ITP and specification and held the point.";
S["star-fault"] = "My approach to a major fault is always the same: read the panel log, isolate, split the circuit, test, fix, retest and record.";
S["site-containment-fill"] = "I keep conduit and tray fill under 40 percent per the spec, check segregation, supports and earth continuity, and verify against the approved shop drawing.";
S["site-termination-rack"] = "I inspect terminations for ferrules, strands, shields and untwist, and racks for dressing, labels matching the as-built, and bonding.";
S["site-bonding"] = "I check that racks, trays and conduits are bonded to the earth bar, screens are earthed as the maker specifies, and I test continuity and earth resistance.";
S["site-wah"] = "No permit, no work: valid PTW and JSA, the right access equipment, harness tied off, area barricaded, and I use stop-work authority if it is unsafe.";
S["site-witness"] = "I witness tests with an approved procedure and calibrated instruments, record actual values, retest from the start on a failure, and sign the report on the spot.";
S["off-ir-fir"] = "An RFA approves material or drawings before use, an IR or WIR requests inspection of finished work, the FIR is the consultant's result, and an RFI is just a clarification question.";
S["off-incr"] = "An NCR is formally raised, usually by the consultant, while an INCR is the contractor's internal NCR raised by QC; both follow the same lifecycle to a physical re-inspection.";

/* ---- Mock role: HR & Negotiation ---- */
K.roles["HR & Negotiation (KSA)"] = { icon: "H", q: [
 {t:"Tell me about yourself.", kw:["electronics","dae","kaust","red sea","qc inspector","five","immediate","iqama"], model:"B.Tech Electronics and DAE Instrumentation, five-plus years in KSA on ELV and low-current, Junior Site Engineer with MOBCO on KAUST Hotel then QC Inspector at Red Sea Steel Industries, strengths in inspection, testing, documentation, available immediately with a transferable Iqama.", follow:"Which project are you proudest of?"},
 {t:"What is your current salary?", kw:["payslip","basic","allowances","honest","package","range","scope"], model:"State the real basic plus allowances as on the payslip, then move to role scope and total package and ask for the budgeted range.", follow:"Why are you asking for more?"},
 {t:"What is your expected salary?", kw:["market","range","total package","housing","transport","ticket","medical","flexible"], model:"A market-level package for my experience, given as a range, discussed as a whole: basic, housing, transport, food, medical, annual ticket and end-of-service.", follow:"Can you accept less?"},
 {t:"Are you open to negotiation?", kw:["flexible","package","written offer","review","benefits","scope"], model:"Yes within reason; I look at the total package, ask what is flexible, and request the offer in writing with a review after six months.", follow:"What is the minimum you would accept?"},
 {t:"Why do you want to leave your current company?", kw:["grateful","growth","scope","c4","fit","handover","good terms"], model:"Grateful for what I learned, looking for a bigger C4 and low-current QC scope and faster growth, leaving on good terms with a clean handover.", follow:"Is the salary the reason?"},
 {t:"When can you join and is your Iqama transferable?", kw:["immediately","iqama","transferable","offer letter","handover"], model:"Immediately, Iqama transferable, no visa delay, and I start on your date after the offer letter.", follow:"Any documents pending?"},
 {t:"How do you handle pressure and a conflict with a contractor?", kw:["priorities","hold point","evidence","specification","drawing","escalate","re-inspection"], model:"Priorities first: safety and hold points. In a conflict I stay factual, show drawing and spec clause, agree the fix and re-inspection date and escalate only if unresolved.", follow:"What if your manager sides with the contractor?"},
 {t:"Do you have any questions for us?", kw:["90 days","success","projects","standards","report","next steps"], model:"What does success look like in the first 90 days, which systems and standards will I inspect and who do I report to, and what are the next steps?", follow:"Anything else?"}
]};
})();
