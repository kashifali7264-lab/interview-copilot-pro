/* v8 (v2.9.0): silent button-driven structure. New topics (first/second/third fix, RFA, RFI, O&M, QA reports, IP vs analog),
   Kashi's exact current package, and K.sections = the 3 button sections shown on the Live tab.
   Answer style: one SAY FIRST sentence + 3 crisp points, about 20-30 seconds spoken. No invented personal claims. */
(function () {
var K = window.KB;
function T(id, cat, tags, q, say, quick, deep, ur) { K.topics.push({ id: id, cat: cat, tags: tags, q: q, quick: quick, deep: deep, ur: ur }); K.say = K.say || {}; K.say[id] = say; }
function G(id) { return K.topics.filter(function (x) { return x.id === id; })[0]; }

/* ---------- Kashi's exact current package (his facts, 2026-12-20) ---------- */
var CUR = "My current package at Red Sea Steel is 8,000 riyals basic plus 1,000 riyals allowances, which covers 500 food and mobile, with company accommodation, a company vehicle and medical insurance.";
var cs = G("hr-sal-current");
if (cs) {
  K.say["hr-sal-current"] = CUR;
  cs.quick = ["Basic salary is 8,000 SAR per month, and allowances are 1,000 SAR combined: 500 SAR food plus a mobile allowance.",
    "On top of the cash, the company provides accommodation, transportation with a company vehicle, and medical insurance.",
    "So my total package is worth more than the cash figure, and I compare offers on the total package, not salary alone."];
  cs.deep = "Say the numbers once, calmly: 8,000 basic plus 1,000 allowances (500 food and mobile) is 9,000 SAR cash per month, plus accommodation, company vehicle and medical insurance. These are your real figures, so keep them exact and never round them up. Then redirect: ask what the budgeted range for this role is.";
  cs.ur = "میرا موجودہ پیکیج ریڈ سی اسٹیل میں آٹھ ہزار ریال بنیادی تنخواہ اور ایک ہزار ریال الاؤنس ہے، جس میں پانچ سو ریال کھانا اور موبائل شامل ہے۔ ساتھ میں کمپنی کی رہائش، کمپنی کی گاڑی اور میڈیکل انشورنس بھی ملتی ہے۔ یعنی نقد نو ہزار ریال ماہانہ اور باقی سہولتیں الگ۔ میں آفر کو صرف تنخواہ نہیں بلکہ مکمل پیکیج کے لحاظ سے دیکھتا ہوں۔ آخر میں پوچھیں کہ اس پوزیشن کی بجٹ رینج کیا ہے۔";
}
var ce = G("hr-sal-expected");
if (ce) {
  K.say["hr-sal-expected"] = "Based on my QC and ELV experience, I'm looking for a total package that is a clear step up from my current one, and I'm flexible on how it is structured.";
  ce.quick = ["[[sal]]",
    "My current cash is 9,000 SAR plus accommodation, a company vehicle and medical, so I value the package as a whole and can discuss the split.",
    "I'd like to hear the budget for this role first, and I'm confident we can agree if the scope and growth are right."];
  ce.deep = "Do not name a lower figure than you want. Anchor on the total package: your current 9,000 SAR cash plus accommodation, vehicle and medical has real value, so a fair offer must beat that total, not just the basic. Let them give the range first; if pushed, give a range whose bottom is above your current total value. Ask for the offer in writing.";
  ce.ur = "میں اپنے کیو سی اور ای ایل وی تجربے کی بنیاد پر ایسا مکمل پیکیج چاہتا ہوں جو میرے موجودہ پیکیج سے واضح طور پر بہتر ہو، اور ڈھانچے پر لچک رکھتا ہوں۔ میری موجودہ نقد تنخواہ نو ہزار ریال ہے، اس کے ساتھ رہائش، گاڑی اور میڈیکل بھی ہے، اس لیے میں پورے پیکیج کو دیکھتا ہوں۔ اگر آپ رہائش، ٹرانسپورٹ اور میڈیکل دیتے ہیں تو بنیادی اور الاؤنس کی تقسیم پر بات ہو سکتی ہے۔ پہلے آپ سے اس کردار کی بجٹ رینج سننا چاہوں گا۔ کردار اور ترقی مناسب ہو تو مجھے یقین ہے ہم اتفاق کر لیں گے۔";
}
var cn = G("hr-negotiate");
if (cn) {
  K.say["hr-negotiate"] = "Yes, I'm flexible within reason; I look at the total package, including accommodation, transport and medical, more than a single figure.";
  cn.quick = ["I'm flexible on the structure: basic, allowances, accommodation, vehicle, medical, annual ticket and review date.",
    "I'd like the offer in writing, with a performance review after six months.",
    "I won't accept or refuse on the spot; I'll thank you and review the written offer."];
  cn.ur = "جی ہاں، میں معقول حد تک لچک رکھتا ہوں اور رہائش، ٹرانسپورٹ اور میڈیکل سمیت مکمل پیکیج کو ایک رقم سے زیادہ اہمیت دیتا ہوں۔ میں بنیادی تنخواہ، الاؤنس، گاڑی، میڈیکل، سالانہ ٹکٹ اور ریویو کی تاریخ پر بات کر سکتا ہوں۔ میں تحریری آفر اور چھ ماہ بعد کارکردگی کا جائزہ چاہوں گا۔ موقع پر ہاں یا نہ نہیں کہوں گا، شکریہ ادا کر کے تحریری آفر دیکھوں گا۔";
}
K.cvOldAll = K.cvOldAll || {};
K.cvOldAll.sal = (K.cvOldAll.sal || []).concat(["Open to discussing a competitive market package based on the role scope and responsibilities.", "My current package is 8,000 SAR basic plus 1,000 SAR allowances (500 food plus mobile), with accommodation, a company vehicle and medical insurance. I am looking for a total package that is a clear step up, and I am flexible on how it is structured."]);
K.cvDefaults.sal = "I am looking for a total package that is a clear step up from my current one, and I am flexible on how it is structured.";
K.cvUr = K.cvUr || {};
K.cvUr.sal = "میں ایسا مکمل پیکیج چاہتا ہوں جو میرے موجودہ پیکیج سے واضح طور پر بہتر ہو، اور ڈھانچے پر لچک رکھتا ہوں۔";

/* ---------- QC office ---------- */
T("off-rfa", "QC Office", "rfa request for approval material approval request approval drawing datasheet submittal code a b c",
 "What is an RFA and how do you review it?",
 "An RFA is the request for approval of a material, datasheet or drawing before it is purchased or used, and I review it line by line against the specification.",
 ["I check the compliance matrix against the specification and BOQ, plus the datasheet, certificates and country of origin.",
  "I reject any unapproved 'or equal' substitution, and a Code C means revise and resubmit.",
  "No approved RFA means no order and no installation, and I log the result in the submittal register."],
 "RFA is the approval request; MAR is the same idea for materials. Review codes: A approved, B approved with comments (close them before use), C revise and resubmit. Check UL/FM, Civil Defense and HCIS approvals where required, spare parts and warranty.",
 "آر ایف اے خریداری یا استعمال سے پہلے مٹیریل، ڈیٹا شیٹ یا ڈرائنگ کی منظوری کی درخواست ہے، اور میں اسے اسپیک کے مطابق لائن بہ لائن دیکھتا ہوں۔ میں کمپلائنس میٹرکس، بی او کیو، ڈیٹا شیٹ، سرٹیفیکیٹ اور ملک پیدائش چیک کرتا ہوں۔ غیر منظور شدہ اوآر ایکوئل متبادل مسترد کرتا ہوں اور کوڈ سی کا مطلب نظرثانی کر کے دوبارہ جمع کرانا ہے۔ منظور شدہ آر ایف اے کے بغیر نہ آرڈر ہوتا ہے نہ انسٹالیشن۔");
T("off-rfi", "QC Office", "rfi request for information clarification drawing query specification conflict clash",
 "What is an RFI and when do you raise one?",
 "An RFI is a written question to clarify a drawing or specification conflict, and I raise it before work starts rather than guess on site.",
 ["I raise it when drawings and specification disagree, details are missing, or there is a clash with another service.",
  "I write the question clearly with the drawing number, clause and a sketch or photo, and send it through the document system.",
  "Work in that area waits for the reply, and I keep the answer in the register and update the drawings."],
 "RFI is not an inspection request: that is the WIR / IR. Track RFIs by number and response date, and make sure the answer is reflected in the IFC or shop drawing revision before work continues.",
 "آر ایف آئی ڈرائنگ یا اسپیک کے تضاد کی وضاحت کے لیے تحریری سوال ہے، اور میں کام شروع ہونے سے پہلے اسے اٹھاتا ہوں، اندازہ نہیں لگاتا۔ جب ڈرائنگ اور اسپیک میں فرق ہو یا کسی دوسری سروس سے ٹکراؤ ہو تو میں ڈرائنگ نمبر، شق اور تصویر کے ساتھ واضح سوال لکھتا ہوں۔ جواب آنے تک اس حصے کا کام رکتا ہے۔ جواب رجسٹر میں درج کر کے ڈرائنگ اپ ڈیٹ کرواتا ہوں۔");
T("off-om", "QC Office", "o&m manuals operation maintenance manual om manual warranty spare parts training closeout",
 "What do you check in the O&M manuals?",
 "I check that the O&M manual is complete, project-specific and matches what was actually installed, before I support handover.",
 ["Contents: system description, as-built drawings, equipment datasheets, operating and maintenance procedures and spare parts list.",
  "Also warranties, software licences and passwords, contact details of the vendor, and the preventive maintenance schedule.",
  "The model and serial numbers must match the installed equipment, and the client reviews it before final submission."],
 "A generic vendor catalogue is not an O&M manual. Check training records for the client's operators, and that software backups and credentials are handed over securely.",
 "میں دیکھتا ہوں کہ او اینڈ ایم مینول مکمل ہے، اسی پروجیکٹ کا ہے اور نصب شدہ سامان سے مطابقت رکھتا ہے، پھر ہی ہینڈ اوور کی حمایت کرتا ہوں۔ اس میں سسٹم کی تفصیل، ایز بلٹ ڈرائنگز، ڈیٹا شیٹس، آپریشن اور مینٹیننس کے طریقے اور اسپیئر پارٹس لسٹ ہوتی ہے۔ ساتھ وارنٹی، سافٹ ویئر لائسنس اور پاس ورڈ، وینڈر کے رابطے اور مینٹیننس شیڈول بھی۔ ماڈل اور سیریل نمبر نصب شدہ سامان سے ملنے چاہئیں اور کلائنٹ جمع کرانے سے پہلے جائزہ لیتا ہے۔");
T("off-qa-reports", "QC Office", "daily report weekly report qa qc report progress report inspection log register kpi ncr status",
 "What goes into your daily and weekly QA/QC reports?",
 "My daily report records the inspections done, results and open issues, and the weekly report summarizes the same with the trends and the closure status.",
 ["Daily: WIRs and MIRs raised, approved or rejected, tests done, NCRs and SORs raised, and safety observations.",
  "Weekly: counts and ageing of open NCRs, SORs and punch items, rejection rate, and look-ahead of hold and witness points.",
  "Each report is supported by photos and register references, signed, and sent to the project manager and the client."],
 "Keep the registers (MAR, MIR, WIR, NCR, calibration) up to date so the report is just a summary. Use trends, such as the same defect repeating, to trigger preventive action.",
 "میری روزانہ رپورٹ میں اس دن کے معائنے، نتائج اور کھلے مسائل درج ہوتے ہیں اور ہفتہ وار رپورٹ میں وہی خلاصہ رجحان اور بندش کی صورتحال کے ساتھ ہوتا ہے۔ روزانہ رپورٹ میں ڈبلیو آئی آر اور ایم آئی آر کی منظوری یا رد، ہونے والے ٹیسٹ، این سی آر اور ایس او آر اور حفاظتی مشاہدات ہوتے ہیں۔ ہفتہ وار میں کھلے این سی آر اور پنچ آئٹمز کی عمر، رد ہونے کی شرح اور آنے والے ہولڈ اور ویٹنس پوائنٹس۔ ہر رپورٹ تصاویر اور رجسٹر حوالوں کے ساتھ دستخط ہو کر پراجیکٹ مینیجر اور کلائنٹ کو جاتی ہے۔");

/* ---------- QC site: First / Second / Third fix ---------- */
T("fix-qc-1", "QC Site", "first fix 1st fix conduit backbox containment tray sleeve riser embedded concealed chasing before plaster slab",
 "Explain First Fix inspection.",
 "First fix is the containment stage: conduits, back boxes, trays and sleeves, and I inspect it before anything is concealed in the slab, wall or ceiling.",
 ["I check routes, sizes, bends, supports and box heights against the approved shop drawing, and fill within 40 percent.",
  "Hold point: before concealment, with a WIR signed by the contractor's QC first and then approved by the client or consultant.",
  "Common defects: too many bends, no draw wire, unsupported runs, wrong box height, power and ELV not separated, and unsealed openings."],
 "Also check sleeves and firestopping at fire-rated penetrations, earth continuity of metal containment, expansion joints, and that protection caps keep debris out. Take photos before concealment: they are the only proof after it.",
 "فرسٹ فکس کنٹینمنٹ کا مرحلہ ہے، یعنی کنڈیوٹ، بیک باکس، ٹرے اور سلیوز، اور میں اسے سلیب، دیوار یا چھت میں چھپنے سے پہلے چیک کرتا ہوں۔ میں منظور شدہ شاپ ڈرائنگ کے مطابق راستے، سائز، موڑ، سپورٹ اور باکس کی اونچائی دیکھتا ہوں اور فل چالیس فیصد کے اندر رکھتا ہوں۔ ہولڈ پوائنٹ چھپانے سے پہلے ہے، پہلے کنٹریکٹر کی کیو سی دستخط کرتی ہے پھر کلائنٹ ڈبلیو آئی آر منظور کرتا ہے۔ عام خامیاں: زیادہ موڑ، ڈرا وائر نہ ہونا، بغیر سپورٹ لائن، غلط اونچائی، پاور اور ای ایل وی الگ نہ ہونا اور کھلے سوراخ۔");
T("fix-qc-2", "QC Site", "second fix 2nd fix cable pulling laying cabling drawing in segregation labelling pull tension bend radius",
 "Explain Second Fix inspection.",
 "Second fix is cable pulling: I inspect cable type, routing, segregation, pulling care and labels, and I test the cable before it is terminated.",
 ["I verify the cable type and size against the approved MAR and schedule, with correct drum records and no damaged jacket.",
  "I check segregation from power, bend radius, pulling tension, no joints in runs, fire-rated cable where required, and labels both ends.",
  "Hold point: continuity and insulation resistance recorded before termination, and common defects are kinks, wrong cable and missing labels."],
 "Also check cable support spacing, sealing of penetrations after pulling, spare cable loops at the correct length, and that fire alarm cable is fire-rated and red where the spec says so. Record the drum number against each cable run.",
 "سیکنڈ فکس کیبل کھینچنے کا مرحلہ ہے، اور میں کیبل کی قسم، راستہ، پاور سے فاصلہ، کھینچنے کی احتیاط اور لیبل چیک کرتا ہوں، اور ٹرمینیشن سے پہلے کیبل ٹیسٹ کرتا ہوں۔ میں منظور شدہ ایم اے آر اور شیڈول کے مطابق کیبل کی قسم اور سائز دیکھتا ہوں اور ڈرم کا ریکارڈ اور جیکٹ کی حالت چیک کرتا ہوں۔ بینڈ ریڈیس، کھنچاؤ، جوڑ کا نہ ہونا، فائر ریٹڈ کیبل اور دونوں سروں پر لیبل بھی دیکھتا ہوں۔ ہولڈ پوائنٹ پر کنٹینیوٹی اور آئی آر ریکارڈ ہوں؛ عام خامیاں مڑی کیبل، غلط کیبل اور لیبل کی غیر موجودگی ہیں۔");
T("fix-qc-3", "QC Site", "third fix 3rd fix devices installation termination testing commissioning final fix detectors cameras readers rack labelling",
 "Explain Third Fix inspection.",
 "Third fix is devices, terminations and testing: I inspect the installed devices, the terminations and labels, and then witness the tests before sign-off.",
 ["I check device type, location and mounting against the approved drawing, with correct terminations, ferrules, shields, labels and rack dressing.",
  "Hold and witness points: pre-power checks, then witness testing and commissioning with the client, with signed test sheets for each system.",
  "Common defects: loose terminations, wrong labels, devices out of position or damaged, no earth bonding, and unrecorded test results."],
 "Check that calibrated test equipment is used and the calibration certificate is valid. Raise a snag list for anything open, close it with re-inspection, and sign only against evidence. The closed WIRs, T&C reports and as-builts feed the handover dossier.",
 "تھرڈ فکس ڈیوائسز، ٹرمینیشن اور ٹیسٹنگ کا مرحلہ ہے، اور میں نصب شدہ ڈیوائسز، ٹرمینیشن اور لیبل دیکھتا ہوں، پھر دستخط سے پہلے ٹیسٹ کی گواہی دیتا ہوں۔ میں ڈیوائس کی قسم، جگہ اور ماؤنٹنگ منظور شدہ ڈرائنگ کے مطابق، اور درست ٹرمینیشن، فیرول، شیلڈ، لیبل اور ریک ڈریسنگ چیک کرتا ہوں۔ ہولڈ اور ویٹنس پوائنٹس میں پاور سے پہلے کی چیک، پھر کلائنٹ کے ساتھ ٹیسٹنگ اور کمیشننگ اور ہر سسٹم کی دستخط شدہ ٹیسٹ شیٹ ہوتی ہے۔ عام خامیاں ڈھیلی ٹرمینیشن، غلط لیبل، غلط جگہ ڈیوائس، بانڈنگ نہ ہونا اور ٹیسٹ ریکارڈ نہ ہونا ہیں۔");

/* ---------- ELV: First / Second / Third fix ---------- */
T("fix-elv-1", "ELV", "elv first fix conduit backbox containment fire alarm cctv access control pa risers sleeves separation",
 "ELV First Fix: what do you check?",
 "For ELV, first fix means conduits, back boxes and containment, and I check that every ELV route is separate from power and ready for the cable pull.",
 ["Back boxes and conduits for detectors, cameras, readers and speakers are at the right location, height and size on the shop drawing.",
  "ELV and power containment are segregated, trays are bonded, and fire-rated penetrations are sleeved and sealed.",
  "Every conduit has a draw wire and pull boxes at the right spacing, with a WIR approved before concealment."],
 "Camera locations also need the correct field of view and a clear mounting surface; detector boxes must keep clear of diffusers and walls; access control door frames need conduit for lock, contact and reader before the door is installed.",
 "ای ایل وی میں فرسٹ فکس کا مطلب کنڈیوٹ، بیک باکس اور کنٹینمنٹ ہے، اور میں دیکھتا ہوں کہ ہر راستہ پاور سے الگ اور کیبل کھینچنے کے لیے تیار ہے۔ ڈیٹیکٹر، کیمرے، ریڈر اور اسپیکر کے بیک باکس شاپ ڈرائنگ کے مطابق درست جگہ، اونچائی اور سائز میں ہوں۔ ای ایل وی اور پاور کنٹینمنٹ الگ ہو، ٹرے بانڈ ہوں اور فائر ریٹڈ سوراخ سلیو اور سیل ہوں۔ ہر کنڈیوٹ میں ڈرا وائر اور مناسب فاصلے پر پل باکس ہو، اور چھپانے سے پہلے ڈبلیو آئی آر منظور ہو۔");
T("fix-elv-2", "ELV", "elv second fix cabling pulling fire alarm cable fp200 cat6 fibre 90 m labelling loop testing continuity ir before termination",
 "ELV Second Fix: what do you check?",
 "For ELV, second fix is cabling and pulling, and I check the right cable for each system, the pulling, the labels and the pre-termination tests.",
 ["Fire alarm uses fire-rated shielded cable, CCTV and network use Cat6 or Cat6A within 90 metres, and fibre is pulled within its bend and tension limits.",
  "Cables are labelled at both ends, clipped on trays, not mixed with power, and the drum numbers are recorded.",
  "Before termination I record continuity and insulation resistance, with devices disconnected, and I log the results."],
 "For addressable loops, check the loop cable length and loading against the panel limit. For fibre, check the pigtails and sealing at the entries. Raise a WIR for cable laying, and attach the approved MAR and the test sheet.",
 "ای ایل وی میں سیکنڈ فکس کیبلنگ اور پلنگ ہے، اور میں ہر سسٹم کے لیے درست کیبل، کھینچنے کا طریقہ، لیبل اور ٹرمینیشن سے پہلے کے ٹیسٹ چیک کرتا ہوں۔ فائر الارم میں فائر ریٹڈ شیلڈڈ کیبل، سی سی ٹی وی اور نیٹ ورک میں نوے میٹر کے اندر کیٹ سکس یا کیٹ سکس اے، اور فائبر اپنی موڑ اور کھنچاؤ کی حد میں کھینچی جاتی ہے۔ کیبل پر دونوں سروں پر لیبل، ٹرے پر کلپ، پاور سے الگ اور ڈرم نمبر ریکارڈ ہوتا ہے۔ ٹرمینیشن سے پہلے ڈیوائسز منقطع کر کے کنٹینیوٹی اور آئی آر ناپ کر لاگ کرتا ہوں۔");
T("fix-elv-3", "ELV", "elv third fix devices terminations testing commissioning t&c fire alarm programming cause effect cctv focus access control sat",
 "ELV Third Fix: what do you check?",
 "For ELV, third fix is devices, terminations and testing and commissioning, and nothing is signed until each system passes its witnessed test.",
 ["I check devices are mounted correctly, terminations and EOL resistors are done, and panels, racks and labels match the as-built.",
  "Then testing and commissioning with records: loop and cause-and-effect for fire alarm, camera views and recording for CCTV, and door release for access control.",
  "I log snags with owners and dates, close them with re-inspection, and sign only against signed test sheets."],
 "Typical third fix tests: fire alarm device-by-device and full cause and effect; CCTV focus, PoE, retention, failover; ACS card read, REX, break glass and fire release; PA coverage and STI; Fluke and OTDR reports for cabling. Present the results in the T&C dossier.",
 "ای ایل وی میں تھرڈ فکس ڈیوائسز، ٹرمینیشن اور ٹیسٹنگ اور کمیشننگ ہے، اور ہر سسٹم کے گواہی والے ٹیسٹ پاس ہونے تک کچھ دستخط نہیں ہوتا۔ میں ڈیوائسز کی درست ماؤنٹنگ، ٹرمینیشن، ای او ایل ریزسٹر، پینلز، ریک اور لیبل کا ایز بلٹ سے ملاپ دیکھتا ہوں۔ پھر ریکارڈ کے ساتھ ٹیسٹنگ: فائر الارم میں لوپ اور کاز اینڈ ایفیکٹ، سی سی ٹی وی میں کیمرہ ویو اور ریکارڈنگ، اور ایکسیس کنٹرول میں دروازہ ریلیز۔ خامیاں مالک اور تاریخ کے ساتھ لاگ کر کے دوبارہ معائنے سے بند کرتا ہوں اور صرف دستخط شدہ ٹیسٹ شیٹ پر دستخط کرتا ہوں۔");
T("cctv-ip-analog", "ELV", "ip vs analog cctv analogue camera coax dvr nvr hd-tvi ahd difference megapixel poe cat6",
 "CCTV: IP versus analog cameras?",
 "Analog sends video over coax to a DVR, while IP sends digital video over a network to an NVR, and IP gives better resolution, PoE power and easier expansion.",
 ["Analog: coax cable, a power cable per camera, limited resolution, and a DVR, but cheap and simple for small upgrades.",
  "IP: Cat6 cable up to 90 metres carries data and PoE power, higher megapixel resolution, analytics, ONVIF, and an NVR.",
  "IP needs a planned network: VLAN, PoE budget with 20 percent margin, storage sized by bitrate, and cybersecurity hardening."],
 "Retention is calculated from bitrate times days; for example a 4 Mbps camera is about 43 GB per day. Never leave default passwords on cameras, and keep CCTV on its own VLAN.",
 "اینالاگ ویڈیو کو کواکس کے ذریعے ڈی وی آر تک بھیجتا ہے جبکہ آئی پی ڈیجیٹل ویڈیو نیٹ ورک کے ذریعے این وی آر تک بھیجتا ہے، اور آئی پی میں بہتر ریزولوشن، پی او ای بجلی اور آسان توسیع ملتی ہے۔ اینالاگ میں کواکس اور ہر کیمرے کے لیے الگ پاور کیبل ہوتی ہے اور ریزولوشن محدود، مگر چھوٹے اپ گریڈ کے لیے سستا ہے۔ آئی پی میں نوے میٹر تک کیٹ سکس ڈیٹا اور پی او ای دونوں دیتی ہے، ساتھ ایم پی ریزولوشن، اینالیٹکس اور او این وی آئی ایف۔ آئی پی کے لیے منصوبہ بند نیٹ ورک چاہیے: وی لین، بیس فیصد مارجن کے ساتھ پی او ای بجٹ، بٹ ریٹ سے اسٹوریج کا حساب اور سائبر سیکیورٹی۔");

/* ---------- Live tab: 3 sections of one-tap buttons ---------- */
var QN = [["c4-fiber", "Q1 Fibre OTDR"], ["c4-cat6", "Q2 Cat6A Fluke"], ["c4-poe-net", "Q3 PoE / VLAN"], ["c4-control-room", "Q4 Control room"], ["c4-perimeter", "Q5 Perimeter ACS"], ["c4-pava-sti", "Q6 PA / STI"], ["c4-hcis", "Q7 HCIS"], ["c4-osp-isp", "Q8 OSP / ISP"], ["c4-fire-sca", "Q9 Fire / Civil Defense"], ["c4-precomm-ir", "Q10 IR / loop"], ["sub-mar", "Q11 MAR"], ["sub-mir", "Q11 MIR"], ["sub-sd", "Q12 Shop drawings"], ["sub-ms-itp", "Q12 Method / ITP"], ["sub-wir", "Q13 WIR / hold"], ["sub-pq-cal", "Q14 PQ / calibration"], ["sub-sor-ncr", "Q15 SOR / NCR"], ["sub-handover", "Q16 Handover dossier"], ["c4-rack-audit", "Q17 Rack audit"], ["c4-hse-ptw", "Q18 PTW / HSE"], ["c4-sce", "Q19 SCE"]];
K.sections = [
 { id: "qc", name: "1 · QC", groups: [
  { n: "Office / Documentation", items: [["pqp", "PQP"], ["itp", "ITP"], ["itp-points", "Hold / witness"], ["mos", "Method statement"], ["mar-mir", "MAR / MIR"], ["off-rfa", "RFA"], ["off-ir-fir", "WIR / IR / FIR"], ["off-rfi", "RFI"], ["off-incr", "NCR vs INCR"], ["ncr-capa", "NCR / CAPA"], ["sor", "SOR"], ["punchlist", "Snag list"], ["asbuilt", "As-builts"], ["off-om", "O&M manuals"], ["sub-handover", "Handover dossier"], ["calib-log", "Calibration logs"], ["off-qa-reports", "Daily / weekly reports"], ["sub-sd", "Shop drawings"], ["sub-tc-dossier", "T&C dossier"]] },
  { n: "Site Inspection / Field", items: [["incoming-mat", "Receiving material"], ["fix-qc-1", "First fix"], ["fix-qc-2", "Second fix"], ["fix-qc-3", "Third fix"], ["site-containment-fill", "Tray / conduit fill 40%"], ["site-termination-rack", "Terminations / rack"], ["site-bonding", "Grounding / bonding"], ["ir-test", "IR / Megger"], ["continuity", "Continuity"], ["site-wah", "Height / PTW"], ["site-witness", "Witness T&C"], ["cable-laying", "Cable laying"], ["earth-pit", "Earth pit"], ["walkthrough", "Walkthrough"], ["safety", "Site safety"]] },
  { n: "Frequent QC questions", items: [["cv-ncr-refuse", "Refused to sign?"], ["cv-wir-rejected", "WIR rejected"], ["cv-why-qc", "Why QC"], ["star-ncr", "STAR NCR"], ["star-pushback", "STAR pushback"], ["fat-sat", "FAT / SAT"]] }
 ] },
 { id: "elv", name: "2 · ELV", groups: [
  { n: "Fire alarm", items: [["conv-vs-addr", "Conv vs addressable"], ["facp-loop", "FACP / loop"], ["eol", "EOL"], ["nfpa72", "NFPA 72"], ["detectors", "Detectors"], ["slc-nac-idc", "Class A / B"], ["cause-effect", "Cause & effect"], ["battery-calc", "Battery calc"], ["mcp-sounder", "MCP / sounder"], ["troubleshoot", "Troubleshooting"]] },
  { n: "CCTV", items: [["cctv-ip", "PoE / storage"], ["cctv-ip-analog", "IP vs analog"]] },
  { n: "Access control · PA/VA · cabling · BMS", items: [["acs", "ACS fail-safe"], ["pava", "PA / VA"], ["cabling", "Cabling / Fluke"], ["bms-integ", "BMS interface"], ["4-20", "4-20 mA"], ["loop-check", "Loop check"]] },
  { n: "ELV Fix stages", items: [["fix-elv-1", "ELV First fix"], ["fix-elv-2", "ELV Second fix"], ["fix-elv-3", "ELV Third fix"], ["comm-snag", "T&C / snags"], ["boq-takeoff", "BOQ / take-off"], ["cv-elv-hands", "My ELV work"]] },
  { n: "Your Excel sheet Q1–Q19", items: QN }
 ] },
 { id: "hr", name: "3 · HR", groups: [
  { n: "Core HR", items: [["cv-pitch", "About me"], ["cv-why-leave", "Why leave"], ["cv-strength-weak", "Strength / weakness"], ["hr-pressure", "Pressure"], ["hr-conflict", "Contractor conflict"], ["hr-notice", "Notice / Iqama"], ["hr-relocate", "Relocate"], ["hr-licence", "Licence"], ["hr-5yrs", "5 years"], ["hr-hire-you", "Why hire you"], ["hr-questions-for-us", "Ask them"], ["cv-gap", "Gap"]] },
  { n: "Salary & package", items: [["hr-sal-current", "Salary now"], ["hr-sal-expected", "Expected salary"], ["hr-negotiate", "Negotiate"]] },
  { n: "STAR stories", items: [["star-ncr", "STAR NCR"], ["star-pushback", "STAR pushback"], ["star-fault", "STAR fault"]] }
 ] }
];
})();
