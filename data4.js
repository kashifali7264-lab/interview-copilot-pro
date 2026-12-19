/* v4: spoken openers ("Say first"), honest tool selector, crisper gap answer. */
(function () {
var K = window.KB;
K.cvOld = { gap: ["After completing my Diploma in Instrumentation & Process Control (2010-2013), I spent the next period building hands-on technical foundation and work exposure, and preparing for admission, before enrolling in B.Tech Electronics at Indus University (2015-2019), which I completed in 2019. That practical background is why my degree studies connected directly to site work."] };
K.cvDefaults.gap = "After my diploma (2010-2013) I spent two years building a hands-on technical foundation and preparing for engineering admission, then completed my B.Tech in Electronics at Indus University (2015-2019). That practical grounding is why I moved from degree into site work quickly.";
K.cvUr.gap = "ڈپلومہ (2010-2013) کے بعد میں نے دو سال عملی تکنیکی بنیاد بنانے اور انجینئرنگ داخلے کی تیاری میں لگائے، پھر Indus University سے B.Tech Electronics (2015-2019) مکمل کی۔ اسی عملی بنیاد کی وجہ سے میں ڈگری کے بعد جلد سائٹ کے کام میں آ گیا۔";
delete K.cvDefaults.systems; delete K.cvUr.systems;

/* Only generic instruments documented in the Q&A sheet default to familiar; brands stay unclaimed until Kashi taps them. */
K.toolsDoc = ["Fluke Versiv Cat6A tester", "Megger insulation tester", "OTDR / OLTS", "Multimeter"];
K.tools = [
  { g: "Fire alarm panels", items: ["Honeywell", "Notifier", "Simplex"] },
  { g: "IP CCTV / VMS", items: ["Hikvision", "Axis", "Milestone"] },
  { g: "Structured cabling", items: ["CommScope", "Panduit"] },
  { g: "Test instruments", items: ["Fluke Versiv Cat6A tester", "Megger insulation tester", "OTDR / OLTS", "Multimeter"] },
  { g: "Documents / drawings", items: ["Aconex", "Procore", "AutoCAD"] }
];

/* Natural first sentence to say out loud. First person, honest, tailored. Tokens [[..]] come from My CV. */
K.say = {
 "eol": "An EOL resistor sits at the last device so the panel can supervise the circuit: an open circuit shows as trouble, and I always use the exact value the panel maker specifies.",
 "conv-vs-addr": "Conventional only tells the panel which zone is in alarm; addressable tells it the exact device, so there is less cable and troubleshooting is faster. Large or industrial sites use addressable.",
 "facp-loop": "The FACP powers and supervises the loop. On Class A the loop returns to the panel, so one break does not lose devices; on Class B it does, unless isolators limit the damage.",
 "slc-nac-idc": "SLC is the addressable loop, NAC feeds sounders and strobes, IDC is the conventional zone; Class A has a return path and Class B does not.",
 "ir-test": "Before any IR test I disconnect the electronics, megger at 250 or 500 volts DC, test core to core and core to earth, compare with the spec minimum, then discharge the cable and record it.",
 "continuity": "I link the far end, measure loop resistance with a low-ohm meter, and compare it with the datasheet ohms per kilometre times the cable length.",
 "nfpa72": "NFPA 72 covers design, testing and maintenance. In the field I use it for spacing, circuit class, audibility and acceptance test records, together with SBC and Civil Defense requirements.",
 "saudi-std": "The contract specification comes first, then the client standard: SBC 801 and Civil Defense for fire, SATIP and SAIC for Aramco-style inspections. I always check the latest revision.",
 "troubleshoot": "I read the panel log first, then split the circuit at the junction boxes: megger for earth faults, continuity and the EOL for opens. Then I fix it, retest and record it.",
 "battery-calc": "Standby current times 24 hours, plus alarm current times 5 minutes, times a 1.25 derating factor, then I pick the next standard battery size and check the charger.",
 "cause-effect": "The cause-and-effect matrix lists every input and the outputs it must trigger. I test it line by line during SAT, including fault conditions, and file the signed results.",
 "4-20": "A 4-20 mA signal is immune to cable resistance, and the live zero means 0 mA is a broken wire, not a zero reading.",
 "loop-check": "A loop check proves the signal end to end: verify wiring and documents, calibrate the transmitter at five points, simulate in the field, and confirm value, alarms and trips on the control system.",
 "itp": "The ITP lists each activity with its acceptance criteria and who verifies it, using hold, witness, review and surveillance points.",
 "itp-points": "A hold point stops work until the client releases it; a witness point needs notice but work can continue if they do not attend. I never let work pass a hold point.",
 "ncr": "I contain the problem, raise the NCR with evidence, find the root cause, agree the disposition, and close it only after re-inspection.",
 "ncr-capa": "An NCR needs evidence, root cause by 5 Why, a disposition, corrective and preventive action, and consultant approval with a physical re-inspection before closure.",
 "rfi-wir": "I pre-inspect the work, then submit the WIR with the approved drawing, MIR and checklist; if it is rejected, I fix it and resubmit under a new number.",
 "mar-mir": "A MAR approves the material before purchase; the MIR inspects it on arrival against that approved MAR. No approved MAR, no order; no accepted MIR, no installation.",
 "mos": "The method statement explains how the work will be done safely and to specification, and it must be approved before work starts.",
 "dossier": "I build the dossier as we test: approved MARs, signed checklists, test reports, calibration certificates, NCR close-outs and as-builts.",
 "punchlist": "The punch list is the pre-handover walkdown: Category A items affect safety or operation and must close first; every item is verified by re-inspection.",
 "incoming-mat": "On delivery I match the nameplate, model and serial numbers to the approved MAR and packing list, check certificates and damage, and tag anything rejected.",
 "cable-laying": "I check cable type and route against the schedule, segregation, bend radius, glands and ferrules, labels on both ends, screen earthing, and then IR and continuity before connection.",
 "earth-pit": "I test earth resistance by fall-of-potential with the probe at 62 percent, confirm with readings either side, and compare with the spec value.",
 "hydro-pneu": "I check the test pack, calibrated gauges and permit, raise pressure in steps, witness the hold, then drain, restore and sign the certificate.",
 "walkthrough": "I prepare the documents and pre-inspect first, take every comment calmly, log it, and close each one with evidence and re-inspection.",
 "cctv-ip": "I add up the real PoE load against the switch budget with margin, and size storage from bitrate times days: about 43 GB per day for a 4 megabit camera.",
 "acs": "Fail-safe unlocks on power loss or fire alarm for escape routes; fail-secure stays locked for secure rooms with a mechanical override.",
 "pava": "I check speaker taps against amplifier power, supervise the line, and measure sound level and STI with calibrated meters.",
 "cabling": "Copper channels are 100 metres maximum, certified with a Fluke tester; fibre is tested with a power meter for loss and an OTDR for events.",
 "bms-integ": "Fire alarm to BMS is a monitored, read-only interface over Modbus or BACnet; the life-safety actions stay hardwired.",
 "boq-takeoff": "I count devices from the approved drawings, measure cable routes, add wastage and spares, and check shop drawings against IFC and the specification.",
 "load-calc": "Total the device currents, add 20 percent spare, and check voltage drop at the farthest device: current times loop resistance.",
 "comm-snag": "I get the test procedure approved first, run FAT and SAT with signed records, and keep a snag log with owners and dates.",
 "mcp-sounder": "MCPs go at exits and escape routes at about 1.1 to 1.2 metres, within about 61 metres travel distance, and I verify sounder levels with a meter.",
 "c4-fiber": "I inspect every end-face with a microscope, test loss with OLTS against the loss budget, and use OTDR for splice and connector events, never just a VFL pen.",
 "c4-cat6": "Failures are usually termination or routing: too much untwist, tight bends, bad shield earthing or running beside power. I re-terminate and accept only a fresh, signed Fluke pass.",
 "c4-poe-net": "I add up the real PoE load, keep 20 to 25 percent headroom, confirm VLAN separation from corporate IT, and test ring failover.",
 "c4-control-room": "Dual power from UPS and generator, bonded raised floor, cooling alarms, RAID health, retention days per spec, and a tested VMS failover.",
 "c4-perimeter": "For perimeter and access I test safety sensors, manual release and fire release, and I choose fail-safe for egress and fail-secure for secure rooms.",
 "c4-pava-sti": "I measure with a calibrated meter: ambient plus 10 to 15 dBA, STI at least 0.5, and I test fire alarm priority and amplifier backup.",
 "c4-hcis": "For HCIS I check perimeter, lighting, access control and the CCTV control room: no blind spots, the right pixel density, 90-day retention. I confirm clause details against the current directive.",
 "c4-osp-isp": "For OSP I check trench depth, encasement, warning tape and a mandrel test; for ISP rooms, TIA-569 layout and TIA-607 grounding bonded to earth.",
 "c4-fire-sca": "Battery load test, 20 percent spare addresses, spacing from diffusers, fire-rated cable, and 100 percent cause and effect, with Civil Defense witnessing the final test.",
 "c4-precomm-ir": "I disconnect electronics first, megger at 250 or 500 volts, expect new cable well above 100 megohms against the spec minimum, and record it with the megger serial number.",
 "c4-rack-audit": "I audit both directions, patch panel to device and back, on a sample, check labels on both ends, and enlarge the sample if I find a mismatch.",
 "c4-hse-ptw": "No permit, no work: valid PTW, JSA, harness and gas test where needed, and I use stop-work authority if it is unsafe.",
 "c4-sce": "[[sce]]",
 "sub-mar": "I check the MAR against the specification line by line, including datasheet, certificates and origin, and I reject Code C or any unapproved 'or equal'.",
 "sub-sd": "I review routes, tray fill under 40 percent, addressing and MEP clashes against IFC drawings, and I inspect only from approved revisions.",
 "sub-ms-itp": "The method statement and ITP are approved first, with hold points before anything is concealed, such as ceilings or trenches. I never skip a hold.",
 "sub-pq-cal": "I match the calibration certificate serial number to the tool in my hand and check the date every time.",
 "sub-mir": "On delivery I match model and serial numbers to the approved MAR and packing list, check certificates and damage, and tag rejects.",
 "sub-wir": "I give 24 to 48 hours notice with the approved drawing, MIR and my pre-check sheet, and I never sign retroactively for concealed work.",
 "sub-sor-ncr": "An SOR is an early warning, an NCR is a formal violation closed with root cause, CAPA and re-inspection, and the punch list is the final walkdown.",
 "sub-tc-dossier": "I build the dossier as we test: signed Fluke reports, OTDR and OLTS traces, megger logs, C&E results and acoustic logs.",
 "sub-handover": "Handover means as-builts that match the racks and labels, O&M manuals, licences, warranties, a closed punch list and the Civil Defense certificates.",
 "cv-pitch": "I am Kashif Ali Shah, an Electronics and Instrumentation engineer. I am a QC Inspector for low-current systems at Red Sea Steel, previously an ELV site engineer with MOBCO on the KAUST Hotel project, and I am available immediately.",
 "cv-why-qc": "On site I installed and tested ELV systems; as a QC inspector I own quality across the whole scope, and I know where installers cut corners.",
 "cv-why-leave": "I am grateful for the experience at Red Sea Steel. I am looking for a larger low-current QC scope, and I can join immediately with a transferable Iqama.",
 "cv-elv-hands": "At MOBCO I worked hands-on on the ELV scope at KAUST Hotel: cabling supervision, labelling against as-builts, MEP coordination, and PoE, VLAN and egress door release testing.",
 "cv-ncr-refuse": "I stay factual: clause, evidence and photos. I offer a joint review, ask for a written response, and escalate if it is still disputed. I do not close it until it is resolved.",
 "cv-wir-rejected": "I get the reason in writing, fix the issue, pre-inspect again and resubmit under a new number, or ask for a joint review if I believe it complies.",
 "cv-gap": "[[gap]]",
 "cv-safety": "No permit, no work. I check the PTW and JSA before entering a controlled area, wear full PPE, and I stop work if it is unsafe.",
 "cv-systems": "[[systems]]",
 "cv-sce": "[[sce]]",
 "cv-strength-weak": "My strength is hands-on ELV experience with documentation discipline. My area to improve is keeping formal certifications current, and I am working on that."
};
})();
