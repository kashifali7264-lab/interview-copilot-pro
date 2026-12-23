/* v10 (v2.10.0): (1) section "4 · C4 Q&A" = C4 / Telecom & ELV QC Inspector Q&A bank (17 short speakable answers, from Kashi's C4_Telecom_ELV_QC_Inspector_Interview_QA.docx brief),
   (2) HR group "Previous Projects & Salary" (3 answers). Project answers use ONLY the CV fields (ex1, ex3, ex4, ex5 + jobs line); nothing invented.
   Zero-mic: all one-tap buttons. */
(function () {
var K = window.KB;
function T(id, cat, tags, q, say, quick, deep, ur) { K.topics.push({ id: id, cat: cat, tags: tags, q: q, quick: quick, deep: deep, ur: ur }); K.say = K.say || {}; K.say[id] = say; }

/* ---------------- C4 / Telecom & ELV QC Inspector Q&A ---------------- */
var C = "C4 Q&A";

/* Core QA/QC documents and definitions */
T("qa-qa-vs-qc", C, "qa vs qc difference quality assurance quality control proactive reactive",
 "What is the difference between QA and QC?",
 "QA is proactive and process-focused; QC is reactive and product-focused.",
 ["QA prevents defects through plans, ITPs and audits.",
  "QC verifies compliance through inspections, material checks and testing against drawings and specs.",
  "So QA sets the system, and QC proves the work meets it."],
 "QA is proactive and process-focused (plans, ITPs, audits to prevent defects). QC is reactive and product-focused (inspections, material checks, and testing to verify compliance with drawings and specs).",
 "کیو اے فعال اور عمل پر مبنی ہے، جبکہ کیو سی ردعمل پر مبنی اور پروڈکٹ پر مرکوز ہے۔ کیو اے پلانز، آئی ٹی پی اور آڈٹ کے ذریعے نقص روکتا ہے۔ کیو سی معائنے، مٹیریل چیک اور ٹیسٹ سے ڈرائنگ اور اسپیک کی تعمیل ثابت کرتا ہے۔");

T("qa-itp", C, "itp inspection and test plan contents hold witness review surveillance matrix",
 "What is an ITP and what does it contain?",
 "An Inspection and Test Plan is a step-by-step matrix of every inspection and test point.",
 ["It lists the activity sequence, reference specs and drawings, frequency and acceptance criteria.",
  "It names the verifying records: WIR, checklists, Fluke and OTDR reports.",
  "It sets intervention levels H, W, R and S for Contractor, Consultant and Client."],
 "An Inspection and Test Plan is a step-by-step matrix defining every inspection and test point. It includes activity sequence, reference specs/drawings, frequency and acceptance criteria, verifying records (WIR, checklists, Fluke/OTDR reports), and intervention levels (H, W, R, S) for Contractor, Consultant, and Client.",
 "آئی ٹی پی ہر معائنے اور ٹیسٹ پوائنٹ کی مرحلہ وار میٹرکس ہے۔ اس میں سرگرمی کی ترتیب، حوالہ اسپیک اور ڈرائنگ، تعدد اور قبولیت کا معیار شامل ہوتا ہے۔ ریکارڈ جیسے ڈبلیو آئی آر، چیک لسٹ، فلوک اور او ٹی ڈی آر رپورٹس درج ہوتے ہیں۔ ایچ، ڈبلیو، آر اور ایس لیول ٹھیکیدار، کنسلٹنٹ اور کلائنٹ کے لیے طے ہوتے ہیں۔");

T("qa-pqp", C, "pqp project quality plan contents quality plan",
 "What is a PQP (Project Quality Plan)?",
 "The PQP is the overarching document that details how quality is achieved on the project.",
 ["It covers project scope and policy, and the QA/QC organisation chart.",
  "It covers document and submittal control, and material control through MIR.",
  "It covers method statements, ITPs, calibration, and the NCR, CAPA and audit procedures."],
 "It is the overarching document detailing how quality is achieved, covering project scope/policy, QA/QC org chart, document/submittal control, material control (MIR), method statements/ITPs/calibration, and NCR/CAPA/audit procedures.",
 "پی کیو پی وہ بنیادی دستاویز ہے جو بتاتی ہے کہ پروجیکٹ میں معیار کیسے حاصل ہوگا۔ اس میں پالیسی، کیو اے کیو سی تنظیمی چارٹ، دستاویز اور سبمیٹل کنٹرول اور ایم آئی آر کے ذریعے مٹیریل کنٹرول شامل ہے۔ میتھڈ اسٹیٹمنٹ، آئی ٹی پی، کیلیبریشن اور این سی آر، کیپا اور آڈٹ طریقہ کار بھی اسی میں ہوتے ہیں۔");

T("qa-mos-vs-itp", C, "method statement mos vs itp difference how when inspected",
 "What is a Method Statement (MOS) versus an ITP?",
 "The MOS explains how the work is safely executed; the ITP defines when and how it is inspected and signed off.",
 ["MOS covers manpower, tools, pulling tension, sequence and HSE.",
  "ITP covers the inspection and test points, acceptance criteria and sign-off.",
  "MOS is for the installer; ITP is for the inspector."],
 "The MOS explains HOW an installation activity is safely executed (manpower, tools, pulling tension, sequence, HSE). The ITP defines WHEN and HOW that work is inspected, tested, and signed off.",
 "ایم او ایس بتاتا ہے کہ انسٹالیشن کا کام محفوظ طریقے سے کیسے ہوگا، یعنی افرادی قوت، اوزار، کھینچنے کا ٹینشن، ترتیب اور ایچ ایس ای۔ آئی ٹی پی بتاتا ہے کہ اسی کام کا معائنہ، ٹیسٹ اور سائن آف کب اور کیسے ہوگا۔");

T("qa-hold-witness", C, "hold point vs witness point h w difference mandatory stop notice",
 "Hold Point (H) versus Witness Point (W)?",
 "A Hold Point is a mandatory stop; a Witness Point is advance notice with the option to proceed.",
 ["Hold Point: work cannot proceed without consultant or client inspection and written sign-off.",
  "Witness Point: they get advance notice so they can attend.",
  "If they do not show up at a Witness Point, work may proceed per the ITP rules."],
 "A Hold Point is a mandatory stop—work cannot proceed without consultant/client inspection and written sign-off. A Witness Point requires advance notice so they can attend, but work may proceed per ITP rules if they don't show up.",
 "ہولڈ پوائنٹ لازمی رکاوٹ ہے، کنسلٹنٹ یا کلائنٹ کے معائنے اور تحریری سائن آف کے بغیر کام آگے نہیں بڑھ سکتا۔ وٹنس پوائنٹ میں پیشگی اطلاع دی جاتی ہے تاکہ وہ حاضر ہو سکیں۔ اگر وہ نہ آئیں تو آئی ٹی پی کے اصولوں کے مطابق کام جاری رہ سکتا ہے۔");

T("qa-ncr-flow", C, "ncr non conformance when raise closure workflow root cause capa re-inspect",
 "When do you raise an NCR, and what is the closure workflow?",
 "I raise an NCR whenever work, material or test results fail the approved specs or drawings.",
 ["Document location, ID, photos and the violated spec, then issue the NCR.",
  "The contractor submits Root Cause Analysis and CAPA.",
  "Rectify, re-inspect and re-test, then close with client or consultant approval."],
 "Whenever work, material, or test results fail approved specs or drawings. Workflow: (1) Document location, ID, photos, and violated spec; (2) Issue NCR; (3) Contractor submits Root Cause Analysis & CAPA; (4) Rectify, re-inspect, and re-test; (5) Close with client/consultant approval.",
 "جب بھی کام، مٹیریل یا ٹیسٹ نتیجہ منظور شدہ اسپیک یا ڈرائنگ پر پورا نہ اترے تو این سی آر جاری کرتا ہوں۔ پہلے مقام، آئی ڈی، تصاویر اور خلاف ورزی والی شق درج کرتا ہوں اور این سی آر جاری کرتا ہوں۔ ٹھیکیدار روٹ کاز اور کیپا جمع کراتا ہے۔ درستگی، دوبارہ معائنہ اور ٹیسٹ کے بعد کلائنٹ یا کنسلٹنٹ کی منظوری سے بند کرتا ہوں۔");

T("qa-daily-forms", C, "daily site qc forms mir wir rfi sor ncr documents",
 "What are the key daily site QC forms?",
 "Four forms drive daily QC: MIR, WIR or RFI, SOR and NCR.",
 ["MIR checks delivered materials against approved submittals.",
  "WIR or RFI is the formal inspection request before work proceeds.",
  "SOR flags minor workmanship issues early; NCR records formal specification violations."],
 "MIR (checks delivered materials against approved submittals), WIR/RFI (formal inspection request before proceeding), SOR (flags minor workmanship issues early), and NCR (records formal specification violations).",
 "روزانہ چار فارم چلتے ہیں۔ ایم آئی آر ڈیلیور شدہ مٹیریل کو منظور شدہ سبمیٹل سے ملاتا ہے۔ ڈبلیو آئی آر یا آر ایف آئی آگے بڑھنے سے پہلے معائنے کی باضابطہ درخواست ہے۔ ایس او آر چھوٹی ورک مین شپ خامیاں جلد بتاتا ہے اور این سی آر اسپیک کی باضابطہ خلاف ورزی درج کرتا ہے۔");

/* Technical inspection */
T("qa-containment", C, "containment inspection elv telecom tray conduit routing fill ratio emi separation bonding firestopping",
 "What do you check during ELV / Telecom containment inspection?",
 "I check routing, fill, protection, separation, bonding and fire-stopping.",
 ["Routing, elevation and support spacing against shop drawings; fill ratio maximum 40 to 50 percent.",
  "Sharp-edge protection or bushings, and EMI separation from MV and LV power cables.",
  "Earth continuity bonding, and fire-stopping at fire-rated penetrations."],
 "Routing, elevation, and support spacing vs. shop drawings; fill ratio (max 40–50%); sharp-edge protection/bushings; EMI separation from MV/LV power cables; earth continuity bonding; and fire-stopping at fire-rated penetrations.",
 "میں روٹنگ، بلندی اور سپورٹ کا فاصلہ شاپ ڈرائنگ سے ملاتا ہوں، اور فل ریشو زیادہ سے زیادہ چالیس سے پچاس فیصد دیکھتا ہوں۔ تیز کناروں کی حفاظت یا بشنگ، اور ایم وی اور ایل وی پاور کیبلز سے ای ایم آئی علیحدگی چیک کرتا ہوں۔ ارتھ کنٹی نیوٹی بانڈنگ اور فائر ریٹڈ سوراخوں پر فائر اسٹاپنگ بھی دیکھتا ہوں۔");

T("qa-cable-install", C, "cat6 cat6a fiber cable installation critical checks lszh plenum pulling tension bend radius velcro zip ties untwist",
 "What are the critical checks during Cat6 / Cat6A and fibre cable installation?",
 "I verify the cable against the approved MIR, then control tension, bend radius and dressing.",
 ["Check cable type, LSZH or plenum rating and batch against the MIR.",
  "Respect pulling tension and bend radius: 4 times diameter for UTP, 10 to 20 times for fibre.",
  "No kinks, no untwisting beyond 13 mm, and Velcro straps instead of over-tightened nylon zip ties."],
 "Verify cable type, LSZH/plenum rating, and batch against MIR; respect pulling tension and bend radius (4x diameter UTP, 10x–20x fiber); no kinks or untwisting beyond 13 mm; use Velcro straps instead of over-tightened nylon zip ties.",
 "میں کیبل کی قسم، ایل ایس زیڈ ایچ یا پلینم ریٹنگ اور بیچ ایم آئی آر سے ملاتا ہوں۔ کھینچنے کا ٹینشن اور موڑ کا رداس دیکھتا ہوں: یو ٹی پی کے لیے قطر کا چار گنا اور فائبر کے لیے دس سے بیس گنا۔ کوئی کنک نہیں، تیرہ ملی میٹر سے زیادہ ٹوئسٹ نہ کھلے، اور زپ ٹائی کی جگہ ویلکرو استعمال ہو۔");

T("qa-cabling-tests", C, "tests structured cabling fluke dsx wiremap length insertion loss next psnext return loss alien crosstalk olts otdr",
 "What tests are performed on structured cabling?",
 "Copper is certified with a Fluke DSX, and fibre with OLTS and OTDR.",
 ["Copper: Wiremap, Length (max 90 m Permanent Link, 100 m Channel), Insertion Loss, NEXT, PSNEXT and Return Loss.",
  "Cat6A adds Alien Crosstalk.",
  "Fibre: OLTS for insertion loss and attenuation; OTDR trace for splice loss, reflectance and length."],
 "Copper (Fluke DSX): Wiremap, Length (max 90m Permanent Link / 100m Channel), Insertion Loss, NEXT, PSNEXT, Return Loss, and Alien Crosstalk (Cat6A). Fiber: OLTS insertion loss/attenuation and OTDR trace for splice loss, reflectance, and length.",
 "کاپر کی فلوک ڈی ایس ایکس سے تصدیق ہوتی ہے: وائر میپ، لمبائی (پرمننٹ لنک نوے میٹر، چینل سو میٹر)، انسرشن لاس، نیکسٹ، پی ایس نیکسٹ اور ریٹرن لاس۔ کیٹ سکس اے میں ایلین کراس ٹاک بھی۔ فائبر میں او ایل ٹی ایس سے انسرشن لاس اور او ٹی ڈی آر ٹریس سے اسپلائس لاس، ریفلیکٹنس اور لمبائی۔");

T("qa-telecom-room", C, "telecom room mdf idf rack inspection tmgb tgb patch panel ups labels hvac access control",
 "What do you inspect in Telecom Rooms (MDF / IDF) and racks?",
 "I check room readiness first, then rack, grounding, dressing and labelling.",
 ["Room readiness: dust-free, HVAC, lighting and access control.",
  "Rack anchoring and grounding to TMGB or TGB, patch panel layout, neat dressing and bend radius.",
  "UPS redundancy, and permanent printed labels on both ends and ports."],
 "Room readiness (dust-free, HVAC, lighting, access control), rack anchoring/grounding (TMGB/TGB), patch panel layout, neat cable dressing, bend radius, UPS redundancy, and permanent printed labels on both ends and ports.",
 "پہلے کمرے کی تیاری دیکھتا ہوں: دھول سے پاک، ایچ وی اے سی، روشنی اور ایکسیس کنٹرول۔ پھر ریک کی اینکرنگ اور ٹی ایم جی بی یا ٹی جی بی گراؤنڈنگ، پیچ پینل ترتیب، صاف کیبل ڈریسنگ اور موڑ کا رداس۔ آخر میں یو پی ایس ریڈنڈنسی اور دونوں سروں اور پورٹس پر مستقل پرنٹڈ لیبل چیک کرتا ہوں۔");

T("qa-elv-commission", C, "elv field device commissioning cctv acs pava fire alarm sat ip ik eol loop continuity sti cause effect",
 "What do you verify during ELV field device commissioning (CCTV, ACS, PAVA, Fire Alarm)?",
 "I verify installation data first, then witness the SAT tests system by system.",
 ["Model numbers, mounting height, IP and IK ratings, EOL resistors, loop continuity and backup power.",
  "CCTV: camera field of view and night vision. ACS: fail-safe door release.",
  "PAVA: STI intelligibility. Fire alarm: the cause-and-effect matrix."],
 "Model numbers, mounting height, IP/IK ratings, EOL resistors, loop continuity, backup power, and SAT witness tests—camera FOV/night vision, ACS fail-safe door release, PAVA STI intelligibility, and fire alarm cause-and-effect matrix.",
 "پہلے ماڈل نمبر، ماؤنٹنگ اونچائی، آئی پی اور آئی کے ریٹنگ، ای او ایل ریزسٹر، لوپ کنٹی نیوٹی اور بیک اپ پاور دیکھتا ہوں۔ پھر ایس اے ٹی ٹیسٹ: کیمرے کا فیلڈ آف ویو اور نائٹ ویژن، ایکسیس کنٹرول کا فیل سیف دروازہ، پی اے وی اے کی ایس ٹی آئی سمجھ اور فائر الارم کی کاز اینڈ ایفیکٹ میٹرکس۔");

/* Practical site scenarios */
T("qa-sc-cat6a-power", C, "scenario cat6a pulled next to 400v power cables no divider segregation tia-569 emi",
 "Cat6A cables are being pulled next to 400V power cables without a divider. What do you do?",
 "I stop the pulling immediately and enforce segregation.",
 ["Enforce TIA-569 segregation: a grounded metallic divider or the required clearance.",
  "Cross power cables only at 90 degrees.",
  "If it was installed against the approved drawings, I raise an SOR or NCR."],
 "Stop pulling immediately, enforce TIA-569 segregation (grounded metallic divider or required clearance, crossing only at 90°), and raise an SOR/NCR if installed against approved drawings.",
 "میں کھینچائی فوراً روک دیتا ہوں اور ٹی آئی اے 569 کے مطابق علیحدگی نافذ کرتا ہوں، یعنی گراؤنڈڈ دھاتی ڈیوائیڈر یا مطلوبہ فاصلہ۔ پاور کیبلز کو صرف نوے ڈگری پر کراس کرنے دیتا ہوں۔ اگر منظور شدہ ڈرائنگ کے خلاف لگ چکا ہو تو ایس او آر یا این سی آر جاری کرتا ہوں۔");

T("qa-sc-ceiling-close", C, "scenario contractor close false ceiling before wir sign off schedule pressure hold point escalate",
 "The contractor wants to close the false ceiling before WIR sign-off because of schedule pressure. What do you do?",
 "I refuse to release the Hold Point.",
 ["Concealing uninspected work risks costly rework.",
  "I notify the Construction Manager.",
  "If they proceed anyway, I escalate immediately to the QC Manager."],
 "Refuse to release the Hold Point—concealing uninspected work risks costly rework. Notify the Construction Manager and escalate immediately to the QC Manager if they proceed.",
 "میں ہولڈ پوائنٹ جاری کرنے سے انکار کرتا ہوں، کیونکہ بغیر معائنہ چھپایا گیا کام مہنگی دوبارہ کاری کا خطرہ ہے۔ میں کنسٹرکشن مینیجر کو مطلع کرتا ہوں، اور اگر وہ پھر بھی آگے بڑھیں تو فوراً کیو سی مینیجر کو ایسکلیٹ کرتا ہوں۔");

T("qa-sc-idf-prep", C, "scenario idf pre inspection 30 minutes before consultant walkthrough missing labels zip ties uncalibrated fluke reschedule wir",
 "At an IDF pre-inspection 30 minutes before the consultant walkthrough, labels are missing, zip ties are used and the Fluke leads are uncalibrated. What do you do?",
 "I reschedule the WIR immediately; I never present unready work or uncalibrated gear.",
 ["Replace the zip ties with Velcro.",
  "Complete the permanent labels.",
  "Bring calibrated, referenced Fluke test cords before re-offering the inspection."],
 "Reschedule the WIR immediately—never present unready work or uncalibrated gear. Replace zip ties with Velcro, complete permanent labels, and bring calibrated/referenced Fluke test cords.",
 "میں ڈبلیو آئی آر فوراً دوبارہ شیڈول کرتا ہوں، غیر تیار کام یا غیر کیلیبریٹڈ آلات کبھی پیش نہیں کرتا۔ زپ ٹائی کی جگہ ویلکرو لگواتا ہوں، مستقل لیبل مکمل کرواتا ہوں، اور کیلیبریٹڈ اور ریفرنس شدہ فلوک ٹیسٹ کورڈز لاتا ہوں۔");

T("qa-sc-next-rl-fail", C, "scenario 75m cat6a drops fail next return loss fluke untwisting keystone punch down re-terminate retest",
 "75 m Cat6A drops fail NEXT and Return Loss on the Fluke. What do you do?",
 "I look for the usual causes, reject the failed links and re-test 100 percent until they pass.",
 ["Likely causes: excessive pair untwisting at the keystone jack, sharp bends, crushed jackets or bad punch-downs.",
  "Reject the failed links.",
  "Re-terminate or re-pull the damaged runs, then re-test 100 percent until passed."],
 "Likely excessive pair untwisting at the keystone jack, sharp bends, crushed jackets, or bad punch-downs. Reject failed links, re-terminate or re-pull damaged runs, and re-test 100% until passed.",
 "عام وجوہات کیسٹون جیک پر جوڑوں کا حد سے زیادہ کھلنا، تیز موڑ، کچلی ہوئی جیکٹ یا خراب پنچ ڈاؤن ہیں۔ میں ناکام لنکس مسترد کرتا ہوں، خراب رنز کو دوبارہ ٹرمینیٹ یا دوبارہ کھینچواتا ہوں، اور سو فیصد دوبارہ ٹیسٹ کرتا ہوں جب تک پاس نہ ہوں۔");

T("qa-sc-rcp-conflict", C, "scenario conflict elv shop drawing architectural rcp reflected ceiling plan camera speaker location rfi",
 "The ELV shop drawing conflicts with the architectural RCP for camera and speaker locations. What do you do?",
 "I stop mounting at the conflicting spots and wait for a formal answer.",
 ["Document the gridlines and drawing revisions.",
  "Notify the ELV engineering team.",
  "Wait for a formal RFI response or a coordinated drawing approval before installing."],
 "Stop mounting at conflicting spots, document gridlines and drawing revisions, notify the ELV engineering team, and wait for a formal RFI or coordinated drawing approval before installing.",
 "میں متضاد مقامات پر ماؤنٹنگ روک دیتا ہوں، گرڈ لائنز اور ڈرائنگ ریویژن درج کرتا ہوں، اور ای ایل وی انجینئرنگ ٹیم کو مطلع کرتا ہوں۔ باضابطہ آر ایف آئی جواب یا مربوط ڈرائنگ کی منظوری کے بعد ہی انسٹالیشن کرتا ہوں۔");

/* ---------------- HR: Previous Projects & Salary (CV-driven, nothing invented) ---------------- */
T("hr-proj-current", "CV", "last current project red sea steel role job description client responsibilities previous project tell me about your current project",
 "Tell me about your last / current project (Red Sea Steel): what is your role, job description and client?",
 "I'm currently a QC Inspector (Low Current) at Red Sea Steel Industries, since January 2024.",
 ["[[ex1]]",
  "[[ex4]]",
  "Dates: January 2024 to present, with Red Sea Steel Industries."],
 "Role, employer and dates come straight from your CV: QC Inspector (Low Current), Red Sea Steel Industries, Jan 2024 to present. Duties are your own CV fields ex1 and ex4 (CV tab). Your CV names no separate end client for this role, so say Red Sea Steel Industries and only add a client if you fill it in on the CV tab.",
 "میں جنوری 2024 سے ریڈ سی اسٹیل انڈسٹریز میں کیو سی انسپکٹر (لو کرنٹ) ہوں۔ میری ذمہ داریاں سی وی میں درج فائر الارم پری کمیشننگ، آئی آر اور لوپ چیک، سی اینڈ ای ٹیسٹنگ، اور ڈبلیو آئی آر، ایم اے آر، ایم آئی آر اور این سی آر کی پابندی ہیں۔");

T("hr-proj-previous", "CV", "previous project before red sea steel mopco mobco kaust hotel junior site engineer elv responsibilities",
 "Which project did you work on before Red Sea Steel (MOBCO)?",
 "Before Red Sea Steel I was a Junior Site Engineer (ELV) with MOBCO on the KAUST Hotel project, from January 2021 to December 2023.",
 ["[[ex3]]",
  "[[ex5]]",
  "Dates: January 2021 to December 2023."],
 "Everything here is from your CV: Junior Site Engineer (ELV), MOBCO / KAUST Hotel project, Jan 2021 to Dec 2023, with duties from CV fields ex3 and ex5. Your request spelled it Mopco; the CV in the app says MOBCO, so the app uses MOBCO. Nothing generic like electronics and instrumentation is added.",
 "ریڈ سی اسٹیل سے پہلے میں جنوری 2021 سے دسمبر 2023 تک MOBCO کے ساتھ KAUST Hotel پروجیکٹ پر جونیئر سائٹ انجینئر (ای ایل وی) تھا۔ میں نے کیٹ سکس اور فائبر کی روٹنگ کی نگرانی کی، لیبلنگ ریڈ لائن ایز بلٹ سے ملائی، اور پی او ای، وی لین اور فیل سیف ایگریس ڈور ریلیز ٹیسٹ میں معاونت کی۔");

T("hr-sal-package", "CV", "current salary and benefits package salary now 8500 sar allowances accommodation transportation",
 "What is your current salary and benefits package?",
 "My current salary is 8,500 SAR per month including allowances, plus company-provided accommodation and transportation.",
 ["Salary: 8,500 SAR per month, allowances included.",
  "Accommodation is provided by the company.",
  "Transportation is provided by the company."],
 "Exact wording as you confirmed on 2026-12-23: 8,500 SAR per month including allowances, plus company accommodation and transportation. The older Salary now card now matches.",
 "میری موجودہ تنخواہ الاؤنس سمیت ماہانہ 8,500 ریال ہے، اس کے ساتھ کمپنی کی طرف سے رہائش اور ٹرانسپورٹ بھی ملتی ہے۔");


/* ---------------- Salary consistency (Kashi confirmed 2026-12-23: 8,500 SAR incl. allowances + accommodation + transportation) ---------------- */
function G(id) { return K.topics.filter(function (x) { return x.id === id; })[0]; }
var SAL = "My current salary is 8,500 SAR per month including allowances, plus company-provided accommodation and transportation.";
var cs = G("hr-sal-current");
if (cs) {
  K.say["hr-sal-current"] = SAL;
  cs.quick = ["Salary: 8,500 SAR per month, allowances included.", "Accommodation is provided by the company.", "Transportation is provided by the company."];
  cs.deep = "Say the figure once, calmly: 8,500 SAR per month including allowances, plus company accommodation and transportation. Keep it exact and never round it up. Then redirect: ask what the budgeted range for this role is.";
  cs.ur = "میری موجودہ تنخواہ الاؤنس سمیت ماہانہ 8,500 ریال ہے، اس کے ساتھ کمپنی کی طرف سے رہائش اور ٹرانسپورٹ بھی ملتی ہے۔ میں آفر کو صرف تنخواہ نہیں بلکہ مکمل پیکیج کے لحاظ سے دیکھتا ہوں۔ آپ کے اس کردار کی بجٹ رینج کیا ہے؟";
}
var ce = G("hr-sal-expected");
if (ce) {
  ce.quick = ["[[sal]]", "My current salary is 8,500 SAR including allowances, plus accommodation and transportation, so I value the package as a whole and can discuss the split.", "I'd like to hear the budget for this role first, and I'm confident we can agree if the scope and growth are right."];
  ce.deep = "Do not name a lower figure than you want. Anchor on the total package: your current 8,500 SAR including allowances plus accommodation and transportation has real value, so a fair offer must beat that total. Let them give the range first; if pushed, give a range whose bottom is above your current total value. Ask for the offer in writing.";
  ce.ur = "میں ایسا مکمل پیکیج چاہتا ہوں جو میرے موجودہ پیکیج سے واضح طور پر بہتر ہو، اور ڈھانچے پر لچک رکھتا ہوں۔ میری موجودہ تنخواہ الاؤنس سمیت 8,500 ریال ہے، اس کے ساتھ رہائش اور ٹرانسپورٹ بھی ہے، اس لیے میں پورے پیکیج کو دیکھتا ہوں۔ میں پہلے اس کردار کی بجٹ رینج سننا چاہوں گا۔";
}
K.cvOldAll = K.cvOldAll || {};

/* ---------------- Buttons ---------------- */
var secs = K.sections || [];
var hr = secs.filter(function (s) { return s.id === "hr"; })[0];
if (hr) hr.groups.splice(2, 0, { n: "Previous Projects & Salary", items: [["hr-proj-current", "Red Sea Steel (current)"], ["hr-proj-previous", "Before: MOBCO"], ["hr-sal-package", "Salary & package"]] });
secs.push({ id: "c4", name: "4 · C4 Q&A", groups: [
  { n: "Core QA/QC documents & definitions", items: [["qa-qa-vs-qc", "QA vs QC"], ["qa-itp", "ITP contents"], ["qa-pqp", "PQP"], ["qa-mos-vs-itp", "MOS vs ITP"], ["qa-hold-witness", "Hold vs Witness"], ["qa-ncr-flow", "NCR closure"], ["qa-daily-forms", "Daily QC forms"]] },
  { n: "Technical inspection", items: [["qa-containment", "Containment"], ["qa-cable-install", "Cat6 / fibre install"], ["qa-cabling-tests", "Cabling tests"], ["qa-telecom-room", "MDF / IDF racks"], ["qa-elv-commission", "ELV commissioning"]] },
  { n: "Practical site scenarios", items: [["qa-sc-cat6a-power", "Cat6A near 400V"], ["qa-sc-ceiling-close", "Ceiling closing"], ["qa-sc-idf-prep", "IDF not ready"], ["qa-sc-next-rl-fail", "NEXT / RL fail"], ["qa-sc-rcp-conflict", "Drawing vs RCP"]] }
] });
K.sections = secs;
})();
