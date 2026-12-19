/* v6 (v2.8.0): full-sentence answers. Every Live card = one SAY FIRST line + 3-4 complete professional points (~25-35 s spoken).
   The first Urdu sentence of each `ur` is shown as the Urdu SAY FIRST; the rest are the Urdu points. No invented facts. */
(function () {
var K = window.KB;
function set(id, say, quick, ur) {
  var t = K.topics.filter(function (x) { return x.id === id; })[0]; if (!t) { if (window.console) console.warn('data6: missing ' + id); return; }
  if (say) { K.say = K.say || {}; K.say[id] = say; }
  if (quick) t.quick = quick;
  if (ur) t.ur = ur;
}
set("detectors", "I choose the detector by the hazard, ceiling height and environment: optical smoke for offices, heat for kitchens and dust, beam or aspirating for tall or critical spaces.",
 ["Optical smoke detectors suit offices, rooms and corridors because they respond well to smouldering fires.",
  "Heat detectors suit kitchens, garages and dusty areas, where smoke detectors would cause false alarms.",
  "Multi-sensor detectors combine smoke and heat to cut false alarms, and beam detectors cover tall atriums and warehouses.",
  "Aspirating systems protect data centres and clean rooms, and flame detectors protect fuel and hydrocarbon hazards."],
 "ڈیٹیکٹر کا انتخاب خطرے، چھت کی اونچائی اور ماحول کے مطابق کرتا ہوں۔ دفاتر، کمروں اور کوریڈور میں optical smoke ڈیٹیکٹر موزوں ہیں کیونکہ وہ سلگتی آگ پر اچھا ردعمل دیتے ہیں۔ کچن، گیراج اور گرد والی جگہوں پر heat ڈیٹیکٹر لگتے ہیں تاکہ جھوٹے الارم نہ آئیں۔ Multi-sensor دھوئیں اور حرارت کو ملا کر جھوٹے الارم کم کرتا ہے اور beam ڈیٹیکٹر اونچے atrium اور گودام کو کور کرتا ہے۔ ڈیٹا سینٹر میں aspirating سسٹم اور ایندھن کے خطرے والی جگہ پر flame ڈیٹیکٹر استعمال ہوتے ہیں۔");
set("plc-dcs", "A PLC is fast discrete logic for machines and packaged units, a DCS runs large continuous process plants, and safety functions sit on a separate rated SIS.",
 ["PLCs give fast discrete logic, flexibility and lower cost for machines, packaged units and smaller systems.",
  "A DCS suits large continuous plants, with integrated engineering, redundancy and advanced control built in.",
  "SCADA is the supervision and data acquisition layer over many remote controllers, not the controller itself.",
  "Safety functions run on a separate safety PLC or SIS, rated to a SIL under IEC 61508 and IEC 61511."],
 "PLC مشینوں اور پیکیجڈ یونٹس کے لیے تیز discrete logic ہے، DCS بڑے مسلسل process پلانٹ چلاتا ہے اور حفاظتی افعال الگ SIS پر ہوتے ہیں۔ PLC تیز، لچکدار اور نسبتاً سستا ہے۔ DCS میں مربوط انجینئرنگ، redundancy اور ایڈوانس کنٹرول ہوتا ہے۔ SCADA کئی ریموٹ کنٹرولرز پر نگرانی اور ڈیٹا اکٹھا کرنے کی تہہ ہے، خود کنٹرولر نہیں۔ حفاظتی افعال الگ safety PLC پر IEC 61508 اور 61511 کے SIL کے مطابق چلتے ہیں۔");
set("pid", "PID adds three actions together: P reacts to the present error, I removes the leftover offset, and D predicts the trend.",
 ["Proportional gain corrects the present error at once; too much causes oscillation and too little makes the response slow.",
  "Integral action removes the steady offset but adds lag and windup risk, so I keep it moderate.",
  "Derivative gives a lead action for slow loops such as temperature, while flow and pressure loops are usually PI only.",
  "I tune with a step test and keep the loop in auto with bumpless transfer when changing modes."],
 "PID تین عمل ملاتا ہے: P موجودہ غلطی پر ردعمل دیتا ہے، I باقی رہ جانے والا offset ختم کرتا ہے اور D رجحان کا اندازہ لگاتا ہے۔ P زیادہ ہو تو oscillation اور کم ہو تو ردعمل سست ہوتا ہے۔ I steady offset ختم کرتا ہے مگر lag اور windup کا خطرہ بڑھاتا ہے، اس لیے اعتدال میں رکھتا ہوں۔ D سست loops جیسے temperature میں مدد دیتا ہے، جبکہ flow اور pressure عموماً صرف PI ہوتے ہیں۔ Tuning step test سے کرتا ہوں اور loop کو auto میں bumpless transfer کے ساتھ رکھتا ہوں۔");
set("fat-sat", "FAT proves the system at the vendor before shipping, SAT proves it on site with real wiring, and the cause-and-effect matrix lists every input and the outputs it must trigger.",
 ["FAT finds hardware, software and documentation problems while they are still cheap to fix, before shipment.",
  "SAT repeats the key tests with real field wiring and loads to prove the system works on site.",
  "The cause-and-effect matrix lists each input (cause) and the outputs it must trigger (effect).",
  "I test every line of the matrix, including fault conditions, and record pass or fail with signed results."],
 "FAT وینڈر کے ہاں شپمنٹ سے پہلے سسٹم ثابت کرتا ہے، SAT سائٹ پر اصل وائرنگ کے ساتھ اور cause-and-effect میٹرکس ہر input اور اس کے مطلوبہ outputs کی فہرست ہے۔ FAT ہارڈ ویئر، سافٹ ویئر اور دستاویزات کی خرابیاں سستے مرحلے پر پکڑتا ہے۔ SAT اہم ٹیسٹ اصل فیلڈ وائرنگ اور لوڈ کے ساتھ دہراتا ہے۔ Cause-and-effect میں ہر input (cause) کے ساتھ اس سے چلنے والے outputs (effect) درج ہوتے ہیں۔ میں میٹرکس کی ہر لائن، خرابی کی حالتوں سمیت، ٹیسٹ کرتا ہوں اور دستخط شدہ pass یا fail ریکارڈ کرتا ہوں۔");
set("safety", "On an industrial site no permit means no work: PTW and toolbox talk first, lock out before touching live equipment, and a gas test in hazardous areas.",
 ["A valid Permit to Work and a toolbox talk come before any task starts.",
  "LOTO, lock out and tag out, is applied before touching live or stored-energy equipment.",
  "Hot work, confined space and work at height each need their own permit and controls.",
  "I gas test before work in hazardous areas, use Ex-rated tools, and I use stop-work authority if anything is unsafe."],
 "صنعتی سائٹ پر پرمٹ نہیں تو کام نہیں: پہلے PTW اور toolbox talk، لائیو آلات کو چھونے سے پہلے lock out اور خطرناک علاقے میں gas test۔ کام شروع ہونے سے پہلے درست Permit to Work اور toolbox talk ضروری ہیں۔ لائیو یا ذخیرہ شدہ توانائی والے آلات سے پہلے LOTO یعنی lock out اور tag out لگاتا ہوں۔ Hot work، confined space اور اونچائی کے کام کے لیے الگ پرمٹ اور کنٹرولز چاہئیں۔ خطرناک علاقے میں gas test، Ex-rated اوزار اور کوئی بھی غیر محفوظ بات ہو تو stop-work کا اختیار استعمال کرتا ہوں۔");
set("cctv-acs", "ELV covers fire alarm, CCTV, access control, PA and cabling; they integrate through relays, Modbus, BACnet or IP, and I test every integration point.",
 ["ELV means Extra-Low Voltage systems: fire alarm, CCTV, access control, PA and voice evacuation, structured cabling and BMS.",
  "Integration uses monitored relays, Modbus, BACnet, OPC or IP protocols, depending on the systems involved.",
  "The fire alarm releases access doors, shuts down HVAC and starts voice evacuation through programmed logic.",
  "I test each integration point and document it in the cause-and-effect matrix with signed results."],
 "ELV میں فائر الارم، CCTV، ایکسیس کنٹرول، PA اور cabling آتے ہیں اور وہ relays، Modbus، BACnet یا IP سے جڑتے ہیں، اور میں ہر integration پوائنٹ ٹیسٹ کرتا ہوں۔ ELV یعنی Extra-Low Voltage سسٹمز: فائر الارم، CCTV، ایکسیس کنٹرول، PA/voice evacuation، structured cabling اور BMS۔ Integration monitored relays، Modbus، BACnet، OPC یا IP پروٹوکول سے ہوتی ہے۔ فائر الارم ایکسیس دروازے کھولتا ہے، HVAC بند کرتا ہے اور voice evacuation شروع کرتا ہے۔ ہر integration پوائنٹ کو ٹیسٹ کر کے cause-and-effect میں دستخط شدہ نتائج کے ساتھ درج کرتا ہوں۔");
set("pqp", "The PQP is the project's quality plan: how we will meet the contract's quality requirements, who is responsible and which records we keep.",
 ["It is a project-specific document, built on the company QMS (ISO 9001) and the contract requirements.",
  "It covers organisation and responsibilities, document control, procedures, ITPs, inspection, calibration, NCR handling and audits.",
  "It is approved by the client before work starts, and everyone on the project must follow it.",
  "QC follows it daily and keeps the records that prove the plan was followed."],
 "PQP پروجیکٹ کا کوالٹی پلان ہے: ہم معاہدے کے معیار کیسے پورے کریں گے، ذمہ داری کس کی ہے اور کون سے ریکارڈ رکھیں گے۔ یہ پروجیکٹ کے لیے مخصوص دستاویز ہے جو کمپنی QMS (ISO 9001) اور معاہدے کی ضروریات پر بنتی ہے۔ اس میں تنظیم، ذمہ داریاں، document control، طریقہ کار، ITP، انسپکشن، calibration، NCR اور آڈٹ شامل ہوتے ہیں۔ کام شروع ہونے سے پہلے کلائنٹ اسے منظور کرتا ہے اور سب پر عمل لازم ہے۔ QC روزانہ اس پر عمل کرتا ہے اور اس کے ثبوت کے ریکارڈ رکھتا ہے۔");
set("sor", "A Site Observation Report records an issue seen on site that is not yet a formal NCR; I respond fast, fix it and close it with evidence.",
 ["An SOR flags a minor or early deviation, for example an untidy tray, missing labels or a missing permit board.",
  "It is raised by the client or consultant, or by contractor QC as an early warning.",
  "It records the location, description, photo, reference, required action and due date.",
  "The contractor responds with corrective action; unresolved or repeated SORs can escalate to an NCR."],
 "Site Observation Report سائٹ پر دیکھا گیا مسئلہ ریکارڈ کرتی ہے جو ابھی باقاعدہ NCR نہیں، اور میں جلد جواب دے کر ثبوت کے ساتھ اسے بند کرتا ہوں۔ SOR معمولی یا ابتدائی خلاف ورزی کی نشاندہی کرتی ہے، جیسے بے ترتیب ٹرے، لیبل کی کمی یا permit board کا نہ ہونا۔ اسے کلائنٹ یا کنسلٹنٹ جاری کرتا ہے، یا کنٹریکٹر QC ابتدائی وارننگ کے طور پر۔ اس میں جگہ، تفصیل، تصویر، حوالہ، مطلوبہ کارروائی اور آخری تاریخ ہوتی ہے۔ کنٹریکٹر اصلاحی کارروائی کرتا ہے، ورنہ بار بار کی SOR NCR میں بدل سکتی ہے۔");
set("asbuilt", "Red-lines mark the actual installed routes and changes on the site drawings, and the as-built is the final CAD drawing updated from the approved red-lines.",
 ["A red-line is a marked-up site drawing showing the actual route, quantity and any change from the IFC drawing.",
  "I update red-lines daily or per completed section, and sign and date each markup.",
  "The as-built is the final CAD drawing, updated from the approved red-lines.",
  "It is submitted for approval before handover and goes into the dossier, with labels matching the installation."],
 "Red-line سائٹ ڈرائنگ پر اصل نصب شدہ راستے اور تبدیلیاں نشان زد کرتی ہے اور as-built منظور شدہ red-lines سے اپ ڈیٹ ہونے والی حتمی CAD ڈرائنگ ہے۔ Red-line وہ نشان زد ڈرائنگ ہے جو اصل راستہ، مقدار اور IFC سے فرق دکھاتی ہے۔ میں red-lines روزانہ یا ہر مکمل حصے پر اپ ڈیٹ کرتا ہوں اور ہر نشان پر دستخط اور تاریخ ڈالتا ہوں۔ As-built منظور شدہ red-lines سے بننے والی حتمی CAD ڈرائنگ ہے۔ اسے ہینڈ اوور سے پہلے منظوری کے لیے جمع کرتے ہیں اور لیبل اصل تنصیب سے ملنے چاہئیں۔");
set("calib-log", "Every test instrument has a register entry and a valid certificate, and an expired instrument is out of use immediately.",
 ["The register records the instrument ID, make, model, serial number, certificate number, calibration date and due date.",
  "Certificates must be traceable to national or international standards through an accredited laboratory.",
  "A sticker shows the due date, and an expired instrument is withdrawn from use immediately.",
  "If an instrument is found out of calibration, I review all tests done since its last good calibration."],
 "ہر ٹیسٹ آلے کی رجسٹر میں اندراج اور درست سرٹیفکیٹ ہوتا ہے اور میعاد ختم آلہ فوراً استعمال سے باہر ہو جاتا ہے۔ رجسٹر میں آلے کی ID، میک، ماڈل، سیریل نمبر، سرٹیفکیٹ نمبر، calibration کی تاریخ اور اگلی تاریخ درج ہوتی ہے۔ سرٹیفکیٹ تسلیم شدہ لیبارٹری کے ذریعے قومی یا بین الاقوامی معیار سے traceable ہونا چاہیے۔ اسٹیکر پر اگلی تاریخ ہوتی ہے اور میعاد ختم آلہ فوراً ہٹا دیا جاتا ہے۔ اگر آلہ calibration سے باہر ملے تو آخری درست calibration کے بعد کے تمام ٹیسٹ دوبارہ جانچتا ہوں۔");
set("submittal", "I track every submittal in a register and never allow installation on anything that is not approved.",
 ["The register holds the number, description, revision, date sent, due date, status and comments.",
  "Typical status is A approved, B approved as noted, C revise and resubmit, D rejected; codes vary by project.",
  "I follow up review deadlines and chase late approvals using an ageing list.",
  "Only the latest approved revision stays on site, with transmittals kept for traceability."],
 "ہر submittal کو رجسٹر میں ٹریک کرتا ہوں اور غیر منظور شدہ چیز پر تنصیب کی اجازت کبھی نہیں دیتا۔ رجسٹر میں نمبر، تفصیل، revision، بھیجنے کی تاریخ، آخری تاریخ، حیثیت اور تبصرے ہوتے ہیں۔ عام حیثیت: A منظور، B تبصروں کے ساتھ منظور، C ترمیم اور دوبارہ جمع، D مسترد، اور کوڈ پروجیکٹ کے مطابق بدل سکتے ہیں۔ میں review کی آخری تاریخوں کی پیروی کرتا ہوں اور ageing لسٹ سے تاخیر والی منظوریاں آگے بڑھاتا ہوں۔ سائٹ پر صرف تازہ ترین منظور شدہ revision رہتی ہے اور transmittals ریکارڈ میں رکھی جاتی ہیں۔");
set("sub-sd", null,
 ["I check cable routes, tray and conduit fill (not above 40 percent), device addressing and riser diagrams.",
  "I coordinate MEP clashes against the IFC drawings and confirm devices clear ducts, lights and sprinklers.",
  "I never inspect or build from drawings marked For Information or not approved.",
  "Revision control: only the latest approved revision is used on site, and old copies are withdrawn."],
 "میں IFC ڈرائنگ کے مقابل راستے، tray fill 40 فیصد سے کم، ایڈریسنگ اور MEP clashes دیکھتا ہوں اور صرف منظور شدہ revision سے انسپکشن کرتا ہوں۔ میں کیبل کے راستے، tray اور conduit fill (40 فیصد سے زیادہ نہیں)، ڈیوائس ایڈریسنگ اور riser ڈایاگرام چیک کرتا ہوں۔ MEP clashes کو IFC کے مطابق دیکھتا ہوں اور تصدیق کرتا ہوں کہ ڈیوائسز duct، لائٹ اور sprinkler سے الگ ہیں۔ For Information یا غیر منظور شدہ ڈرائنگ سے نہ انسپکشن کرتا ہوں نہ تنصیب۔ سائٹ پر صرف تازہ منظور شدہ revision استعمال ہوتی ہے اور پرانی کاپیاں ہٹا دی جاتی ہیں۔");
set("sub-ms-itp", null,
 ["The method statement gives the step-by-step sequence, the JSA safety controls and the calibrated tools to be used.",
  "The ITP defines Hold (H) and Witness (W) points at the right steps of the work.",
  "I never allow a Hold Point to be skipped before concealing work, such as ceilings or trench backfill.",
  "Both documents must be approved before work starts, and I raise an NCR if work proceeds without them."],
 "Method statement اور ITP پہلے منظور ہوتے ہیں اور چھپانے سے پہلے hold points ہوتے ہیں، جیسے چھت یا trench، اور میں کبھی hold نہیں چھوڑتا۔ Method statement میں مرحلہ وار ترتیب، JSA کے حفاظتی کنٹرولز اور calibrated اوزار درج ہوتے ہیں۔ ITP صحیح مراحل پر Hold (H) اور Witness (W) پوائنٹس طے کرتا ہے۔ چھت بند کرنے یا trench بھرنے سے پہلے کسی Hold Point کو چھوڑنے کی اجازت نہیں دیتا۔ دونوں دستاویزات کام سے پہلے منظور ہونی چاہئیں، ورنہ NCR جاری کرتا ہوں۔");
set("sub-pq-cal", null,
 ["For PQ, I verify the CVs of the subcontractor and the testing engineers, plus their OEM certifications.",
  "For calibration, I verify valid ISO/IEC 17025 certificates from an accredited laboratory.",
  "The serial number on the certificate must match the physical tool being used on site.",
  "An expired or mismatched certificate means the tool cannot be used and its earlier tests must be repeated."],
 "میں calibration سرٹیفکیٹ کا سیریل نمبر ہاتھ میں موجود آلے سے ملاتا ہوں اور ہر بار تاریخ دیکھتا ہوں۔ PQ میں سب کنٹریکٹر اور ٹیسٹنگ انجینئرز کے CV اور OEM سرٹیفیکیشن دیکھتا ہوں۔ Calibration کے لیے تسلیم شدہ لیب کے درست ISO/IEC 17025 سرٹیفکیٹ دیکھتا ہوں۔ سرٹیفکیٹ کا سیریل نمبر سائٹ پر استعمال ہونے والے آلے سے ملنا لازمی ہے۔ میعاد ختم یا غیر مطابقت والا سرٹیفکیٹ ہو تو آلہ استعمال نہیں ہوتا اور اس کے پرانے ٹیسٹ دوبارہ کیے جاتے ہیں۔");
set("sub-mir", null,
 ["First I confirm the MAR is approved, Code A or B, before accepting the material.",
  "I match model, part number and serial numbers to the packing list and the approved MAR.",
  "I check that the factory test certificates are present and the quantity is complete.",
  "I inspect for physical or moisture damage, and if I find any I reject, tag and photograph the material."],
 "ڈیلیوری پر میں ماڈل اور سیریل نمبر منظور شدہ MAR اور packing list سے ملاتا ہوں، سرٹیفکیٹ اور نقصان چیک کرتا ہوں اور مسترد مال پر ٹیگ لگاتا ہوں۔ سب سے پہلے تصدیق کرتا ہوں کہ MAR منظور شدہ ہے، Code A یا B۔ ماڈل، پارٹ نمبر اور سیریل نمبر packing list اور منظور شدہ MAR سے ملاتا ہوں۔ فیکٹری ٹیسٹ سرٹیفکیٹ اور مقدار کی تکمیل دیکھتا ہوں۔ جسمانی یا نمی کا نقصان ملے تو مال مسترد، ٹیگ اور تصویر کرتا ہوں۔");
set("sub-tc-dossier", null,
 ["Copper and fibre results: Fluke Cat6 and Cat6A certification reports, plus OTDR and OLTS fibre traces for every link.",
  "Electrical results: megger insulation resistance logs and loop resistance sheets for each cable.",
  "System results: signed cause-and-effect matrix tests, plus STI and dBA acoustic logs for the PA.",
  "Each report is signed and witnessed, calibration certificates are attached, and everything is indexed against the schedule."],
 "میں ڈوزیئر ٹیسٹنگ کے ساتھ ساتھ بناتا ہوں: دستخط شدہ Fluke رپورٹس، OTDR اور OLTS traces، megger لاگز، C&E نتائج اور صوتی لاگز۔ کاپر اور فائبر: ہر link کی Fluke Cat6/Cat6A رپورٹس اور OTDR/OLTS traces۔ برقی نتائج: ہر کیبل کے megger insulation لاگز اور loop resistance شیٹس۔ سسٹم نتائج: دستخط شدہ cause-and-effect ٹیسٹ اور PA کے STI اور dBA لاگز۔ ہر رپورٹ پر دستخط اور witness ہوتا ہے، calibration سرٹیفکیٹ لگے ہوتے ہیں اور سب کچھ schedule کے مطابق انڈیکس ہوتا ہے۔");
set("sub-handover", null,
 ["As-built CAD drawings must match the rack elevations, the labels and the actual installation on site.",
  "The client receives the O&M manuals, software licences and admin passwords, and the OEM warranty documents.",
  "The punch list must be closed and verified by re-inspection before handover.",
  "Civil Defense and HCIS completion certificates are included, and the client signs an acknowledgment."],
 "ہینڈ اوور کا مطلب ہے کہ as-builts racks اور لیبلز سے ملیں، O&M مینوئل، لائسنس، وارنٹی، بند شدہ punch list اور سول ڈیفنس سرٹیفکیٹ ہوں۔ As-built CAD ڈرائنگ rack elevation، لیبل اور اصل تنصیب سے مطابقت رکھتی ہو۔ کلائنٹ کو O&M مینوئل، سافٹ ویئر لائسنس، admin پاس ورڈ اور OEM وارنٹی دی جاتی ہے۔ Punch list ہینڈ اوور سے پہلے بند اور دوبارہ انسپکشن سے تصدیق شدہ ہو۔ سول ڈیفنس اور HCIS تکمیلی سرٹیفکیٹ شامل ہوں اور کلائنٹ تحریری وصولی پر دستخط کرے۔");
set("cv-gap", "[[gap]]",
 ["[[gap]]",
  "I then completed my B.Tech in Electronics Engineering at Indus University, 2015 to 2019, and moved into site work.",
  "That practical grounding is why I became productive quickly on ELV site work.",
  "I can provide documents and dates for every period if you ask."],
 "میں سچ اور مختصر بتاتا ہوں اور پھر B.Tech مکمل کرنے اور سائٹ کام پر بات لے جاتا ہوں۔ میں نے Indus University سے B.Tech Electronics Engineering (2015 سے 2019) مکمل کی اور سائٹ کام میں آیا۔ اسی عملی بنیاد کی وجہ سے ELV سائٹ کام میں جلد مؤثر ہوا۔ پوچھا جائے تو ہر دور کے دستاویزات اور تاریخیں دے سکتا ہوں۔");
set("cv-safety", null,
 ["I check for an active, signed Permit to Work before entering any controlled area.",
  "I confirm the JSA, correct PPE, a harness at height, and a gas test for confined spaces.",
  "I use Stop Work Authority whenever conditions are unsafe, and I report the hazard.",
  "Safety and quality go together, because unsafe work cannot be good quality."],
 "پرمٹ نہیں تو کام نہیں: کنٹرولڈ علاقے میں داخل ہونے سے پہلے PTW اور JSA چیک کرتا ہوں، مکمل PPE پہنتا ہوں اور غیر محفوظ ہو تو کام روک دیتا ہوں۔ کنٹرولڈ علاقے میں جانے سے پہلے فعال اور دستخط شدہ Permit to Work دیکھتا ہوں۔ JSA، درست PPE، اونچائی پر harness اور confined space کے لیے gas test کی تصدیق کرتا ہوں۔ حالات غیر محفوظ ہوں تو Stop Work Authority استعمال کرتا ہوں اور خطرے کی رپورٹ دیتا ہوں۔ حفاظت اور معیار ساتھ چلتے ہیں کیونکہ غیر محفوظ کام اچھے معیار کا نہیں ہو سکتا۔");
set("cv-systems", null,
 ["I speak only about what I have used: [[systems]]",
  "For each system I say what I did, such as installing, inspecting, testing or programming, and the result.",
  "For test tools I name the ones I used, such as Fluke Versiv, OTDR and OLTS, megger or a sound level meter.",
  "For anything new, I say that I read the datasheet and manual first and I learn fast."],
 "میں صرف وہی بتاتا ہوں جو میں نے واقعی استعمال کیا ہے۔ ہر سسٹم کے لیے بتاتا ہوں کہ میں نے کیا کیا، جیسے تنصیب، انسپکشن، ٹیسٹنگ یا پروگرامنگ، اور نتیجہ کیا رہا۔ ٹیسٹ آلات میں وہی نام لیتا ہوں جو استعمال کیے، جیسے Fluke Versiv، OTDR اور OLTS، megger یا sound level meter۔ کسی نئی چیز کے لیے بتاتا ہوں کہ پہلے datasheet اور مینوئل پڑھتا ہوں اور جلد سیکھتا ہوں۔");
set("cv-sce", "[[sce]]",
 ["[[sce]]",
  "If it is active, my category, membership number and expiry date are ready for verification.",
  "If it is still pending, I say so plainly, because verification is in progress.",
  "My Iqama is transferable, so there is no delay on joining."],
 "SCE کی حیثیت ایک قابل تصدیق حقیقت ہے اس لیے میں درست اور واضح جواب دیتا ہوں۔ اگر فعال ہو تو کیٹیگری، رکنیت نمبر اور ختم ہونے کی تاریخ تصدیق کے لیے تیار ہیں۔ اگر ابھی زیر عمل ہو تو صاف بتاتا ہوں کہ تصدیق جاری ہے۔ میری Iqama ٹرانسفر ایبل ہے اس لیے جوائننگ میں تاخیر نہیں۔");
set("hr-relocate", "[[mob]]",
 ["[[mob]]",
  "I would ask about the location, accommodation, transport and the rotation or leave pattern.",
  "My inspection standard stays the same on every site and every project.",
  "I can start on the agreed date once I have the offer."],
 "میں اپنی اصل پوزیشن بتاتا ہوں اور حدود ہوں تو شائستگی سے پہلے ہی بتا دیتا ہوں۔ مقام، رہائش، ٹرانسپورٹ اور چھٹی کا نظام پوچھتا ہوں۔ ہر سائٹ اور ہر پروجیکٹ پر میرا انسپکشن معیار ایک جیسا رہتا ہے۔ آفر ملنے پر طے شدہ تاریخ سے شروع کر سکتا ہوں۔");
set("hr-licence", "[[lic]]",
 ["[[lic]]",
  "I can show the document on request, so there is nothing left to verify later.",
  "I only claim what I can document, and I keep my records ready for any check."],
 "میں اپنی لائسنس کی درست حیثیت بتاتا ہوں۔ درخواست پر دستاویز دکھا سکتا ہوں تاکہ بعد میں تصدیق کا کوئی مسئلہ نہ رہے۔ میں صرف وہی دعویٰ کرتا ہوں جس کا ثبوت دے سکوں اور ریکارڈ ہر جانچ کے لیے تیار رکھتا ہوں۔");
set("cv-strength-weak", null,
 ["My strength is hands-on ELV testing combined with strict documentation discipline in NCR, WIR and MIR.",
  "I stay calm under pressure and escalate with evidence from the drawing, specification and test records.",
  "My weakness: [[weak]]",
  "That is how I protect both accuracy and speed on every inspection."],
 "میری طاقت عملی ELV ٹیسٹنگ اور NCR، WIR اور MIR میں سخت دستاویزی نظم ہے، اور میری ایک کمزوری میں ایمانداری سے بتاتا ہوں۔ دباؤ میں پرسکون رہتا ہوں اور ڈرائنگ، اسپیک اور ٹیسٹ ریکارڈ کے ثبوت کے ساتھ بات اوپر لے جاتا ہوں۔ کمزوری کو معیاری چیک لسٹس اور فوری کاموں کو پہلے رکھ کر سنبھالتا ہوں۔ اس طرح ہر انسپکشن میں درستگی اور رفتار دونوں برقرار رکھتا ہوں۔");
set("star-fault", null,
 ["My method, from my pre-commissioning work: [[ex1]]",
  "I read the panel log first, isolate the circuit and split it at the junction boxes.",
  "Then I run megger and continuity tests, fix the cause, and retest the circuit.",
  "I close with the signed test record and the root cause, so the same fault does not return."],
 "بڑی خرابی کا میرا طریقہ ہمیشہ ایک ہے: پینل لاگ پڑھنا، سرکٹ الگ کرنا، junction box پر تقسیم کر کے ٹیسٹ کرنا اور دوبارہ ٹیسٹ۔ پہلے پینل لاگ پڑھتا ہوں اور سرکٹ کو الگ کر کے junction box پر تقسیم کرتا ہوں۔ پھر megger اور continuity ٹیسٹ کرتا ہوں، وجہ ٹھیک کرتا ہوں اور دوبارہ ٹیسٹ کرتا ہوں۔ آخر میں دستخط شدہ ٹیسٹ ریکارڈ اور بنیادی وجہ درج کرتا ہوں تاکہ وہی خرابی دوبارہ نہ آئے۔");
})();
