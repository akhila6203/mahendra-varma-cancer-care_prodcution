const CANCER_DATA = {
  "breast-cancer": {
    title: "Breast Cancer",
    image: "breast-cancer.jpg",
    intro:
      "Breast cancer develops when cells in breast tissue grow abnormally. Assessment combines clinical examination, imaging and tissue diagnosis so that treatment can be planned around the cancer subtype, stage and the person’s health.",
    symptoms: [
      "A new lump in the breast or underarm",
      "Change in breast size, shape or skin texture",
      "Nipple discharge or a newly inverted nipple",
      "Persistent focal breast discomfort or a non-healing skin change",
    ],
    tests: [
      "Clinical breast examination",
      "Mammography and/or breast ultrasound; MRI in selected cases",
      "Core needle biopsy and pathology review",
      "Additional imaging and staging tests when indicated",
    ],
    care: [
      "Breast-conserving surgery when appropriate",
      "Mastectomy when clinically indicated",
      "Sentinel lymph node biopsy or other axillary assessment when appropriate",
      "Oncoplastic techniques and reconstruction discussion where suitable",
    ],
    faq: [
      [
        "Does every breast cancer need mastectomy?",
        "No. Some patients may be suitable for breast-conserving surgery, while others may need mastectomy. The decision depends on tumour features, breast anatomy, imaging, genetics where relevant and patient preference.",
      ],
      [
        "What is sentinel lymph node biopsy?",
        "It is a method of assessing the first lymph node or nodes that drain the breast area. It is used in selected cases to help guide further treatment.",
      ],
      [
        "Will I need chemotherapy or radiation after surgery?",
        "That depends on the pathology, stage, tumour biology and multidisciplinary treatment plan. Surgery alone is not appropriate for every case.",
      ],
    ],
  },
  "gynaecological-cancers": {
    title: "Gynaecological Cancers",
    image: "gynecological-cancer.jpg",
    intro:
      "Gynaecological cancers include cancers of the ovary, uterus, cervix and other reproductive organs. The right evaluation and treatment depend on the exact organ involved, pathology and stage.",
    symptoms: [
      "Unusual vaginal bleeding, including after menopause",
      "Persistent bloating, pelvic pressure or abdominal discomfort",
      "Changes in bowel or bladder habits",
      "Unexplained weight loss or persistent fatigue",
    ],
    tests: [
      "Gynaecological examination and relevant history",
      "Ultrasound, CT or MRI according to the suspected site",
      "Biopsy or surgical pathology where indicated",
      "Staging and fitness assessment before treatment planning",
    ],
    care: [
      "Surgery tailored to the organ and stage",
      "Minimally invasive or robotic approaches in selected cases",
      "Cytoreductive surgery for selected ovarian/peritoneal cancers",
      "Coordination with medical and radiation oncology when needed",
    ],
    faq: [
      [
        "Are all ovarian cancers treated with the same operation?",
        "No. The plan depends on the cancer type, stage, distribution, fitness and whether surgery is best before or after systemic treatment.",
      ],
      [
        "Can robotic surgery be used for uterine cancer?",
        "It may be considered in selected patients. Suitability depends on the stage, anatomy, prior surgery and the surgeon’s assessment.",
      ],
      [
        "Does abnormal bleeding always mean cancer?",
        "No, many non-cancer conditions can cause bleeding. Persistent or post-menopausal bleeding should be evaluated promptly.",
      ],
    ],
  },
  "colorectal-cancer": {
    title: "Colorectal Cancer",
    image: "colorectal-cancer.jpg",
    intro:
      "Colorectal cancer affects the colon or rectum. Treatment planning considers the tumour location, stage, pathology, bowel function and whether chemotherapy or radiation is needed before or after surgery.",
    symptoms: [
      "Blood in the stool or rectal bleeding",
      "A persistent change in bowel habits",
      "Unexplained anaemia, tiredness or weight loss",
      "Ongoing abdominal discomfort",
    ],
    tests: [
      "Colonoscopy and biopsy",
      "CT or MRI staging; pelvic MRI is commonly used for rectal cancer",
      "Review of pathology and relevant tumour markers",
      "Assessment of nutrition and general fitness",
    ],
    care: [
      "Colon or rectal resection where indicated",
      "Laparoscopic or robotic approaches in selected cases",
      "Stoma discussion if it may be required",
      "Multidisciplinary planning for combined treatment",
    ],
    faq: [
      [
        "Will I always need a permanent stoma?",
        "No. Whether a temporary or permanent stoma is needed depends on tumour location, operation type, healing and individual factors.",
      ],
      [
        "Can colorectal surgery be minimally invasive?",
        "Laparoscopic or robotic surgery may be possible for selected patients depending on tumour and patient factors.",
      ],
      [
        "Should I bring colonoscopy and biopsy reports?",
        "Yes. Bring the reports, pathology slides or blocks if available, scan images and previous treatment records.",
      ],
    ],
  },
  "oesophageal-and-stomach-cancer": {
    title: "Oesophageal & Stomach Cancer",
    image: "esophageal-cancer.jpg",
    intro:
      "Cancers of the oesophagus (food pipe) and stomach require careful staging and coordinated treatment. The operation, if needed, depends on tumour location, extent and response to any pre-operative therapy.",
    symptoms: [
      "Difficulty or pain while swallowing",
      "Persistent indigestion, early fullness or vomiting",
      "Unexplained weight loss or reduced appetite",
      "Anaemia or gastrointestinal bleeding",
    ],
    tests: [
      "Endoscopy with biopsy",
      "CT and, when indicated, PET-CT or endoscopic ultrasound",
      "Nutritional and fitness assessment",
      "Multidisciplinary review of staging",
    ],
    care: [
      "Oesophageal or gastric resection in selected cases",
      "Minimally invasive approaches where suitable",
      "Nutritional planning before and after surgery",
      "Coordination with medical oncology and radiation oncology",
    ],
    faq: [
      [
        "Does every patient require surgery?",
        "No. Treatment depends on stage, tumour biology, fitness and the role of systemic or radiation treatment.",
      ],
      [
        "Why is nutrition important?",
        "Swallowing difficulty and reduced intake can affect strength and recovery. A nutrition plan may be part of preparation and follow-up.",
      ],
      [
        "What is VATS?",
        "Video-assisted thoracoscopic surgery is a minimally invasive approach used for selected operations in the chest.",
      ],
    ],
  },
  "liver-gallbladder-and-pancreas-cancer": {
    title: "Liver, Gallbladder & Pancreas Cancer",
    image: "pancreatic-cancer.jpg",
    intro:
      "Hepatobiliary and pancreatic cancers involve organs with complex anatomy and nearby blood vessels and ducts. Detailed imaging, pathology and multidisciplinary review are essential before considering major surgery.",
    symptoms: [
      "Yellowing of the skin or eyes (jaundice)",
      "Persistent upper abdominal or back discomfort",
      "Unexplained weight loss or appetite changes",
      "Dark urine, pale stools or itching",
    ],
    tests: [
      "Contrast-enhanced CT or MRI tailored to the organ",
      "Blood tests and liver function assessment",
      "Biopsy when clinically indicated",
      "Review of vascular involvement and resectability",
    ],
    care: [
      "Liver resection for selected liver tumours",
      "Whipple’s procedure for selected pancreatic or periampullary tumours",
      "Radical gallbladder surgery in selected cases",
      "Coordination with medical oncology and other specialists",
    ],
    faq: [
      [
        "What is a Whipple’s procedure?",
        "It is a major operation that removes the head of the pancreas and nearby structures in selected conditions. It requires careful pre-operative assessment.",
      ],
      [
        "Can all liver tumours be removed surgically?",
        "No. Suitability depends on tumour number and location, spread, liver function and whether enough healthy liver will remain.",
      ],
      [
        "Is jaundice an emergency?",
        "New jaundice needs prompt medical assessment. Fever, severe pain, confusion or rapidly worsening symptoms need urgent care.",
      ],
    ],
  },
  "head-neck-cancer": {
    title: "Head & Neck Cancer",
    image: "head-neck-cancer.jpg",
    intro:
      "Head and neck cancers can affect the mouth, tongue, throat, voice box, salivary glands and related structures. Treatment planning aims to control disease while considering speech, swallowing, breathing and appearance.",
    symptoms: [
      "A mouth ulcer or lump that does not heal",
      "Persistent hoarseness or voice change",
      "Difficulty swallowing or persistent throat discomfort",
      "A neck lump or unexplained oral bleeding",
    ],
    tests: [
      "Examination of the mouth, throat and neck",
      "Endoscopy and biopsy of a suspicious area",
      "CT, MRI or PET imaging as appropriate",
      "Dental, speech and nutrition assessment when needed",
    ],
    care: [
      "Surgery based on site and extent",
      "Neck node assessment or dissection when indicated",
      "Reconstruction and rehabilitation planning",
      "Coordination with radiation and medical oncology",
    ],
    faq: [
      [
        "Does every mouth ulcer indicate cancer?",
        "No. Most ulcers are not cancer, but an ulcer or lump that persists should be examined by a clinician.",
      ],
      [
        "Will surgery affect speech or swallowing?",
        "It can, depending on the site and extent. The team discusses expected effects and rehabilitation before treatment.",
      ],
      [
        "Are tobacco and alcohol risk factors?",
        "Yes, tobacco and alcohol are important risk factors for several head and neck cancers. Avoiding them lowers risk.",
      ],
    ],
  },
  "thyroid-cancer": {
    title: "Thyroid Cancer",
    image: "thyroid-cancer.jpg",
    intro:
      "Thyroid cancer begins in the thyroid gland at the front of the neck. Management varies by the cancer type, size, ultrasound findings, spread and individual risk profile.",
    symptoms: [
      "A new lump or swelling in the neck",
      "Persistent hoarseness or voice change",
      "Difficulty swallowing or breathing",
      "Enlarged neck lymph nodes",
    ],
    tests: [
      "Thyroid and neck ultrasound",
      "Fine needle aspiration when indicated",
      "Thyroid function tests and pathology review",
      "Additional imaging for selected cases",
    ],
    care: [
      "Thyroid lobectomy or total thyroidectomy in selected cases",
      "Neck node surgery when indicated",
      "Discussion of radioactive iodine for selected types",
      "Long-term surveillance tailored to risk",
    ],
    faq: [
      [
        "Does every thyroid nodule need surgery?",
        "No. Many nodules are benign and can be monitored. Ultrasound and biopsy findings guide the next step.",
      ],
      [
        "Will I need lifelong thyroid tablets?",
        "That depends on the extent of surgery and thyroid function after treatment.",
      ],
      [
        "Is thyroid cancer always aggressive?",
        "No. Many thyroid cancers have favourable outcomes, but management depends on the specific pathology and stage.",
      ],
    ],
  },
  "peritoneal-surface-cancers": {
    title: "Peritoneal Surface Cancers",
    image: "stomach-cancer.jpg",
    intro:
      "Peritoneal surface malignancies affect the lining of the abdominal cavity. In carefully selected patients, specialist teams may consider cytoreductive surgery with HIPEC or other approaches after detailed staging.",
    symptoms: [
      "Increasing abdominal swelling or fluid build-up",
      "Persistent abdominal discomfort",
      "Reduced appetite or early fullness",
      "Unexplained weight loss or bowel changes",
    ],
    tests: [
      "Review of primary cancer pathology",
      "Contrast CT or MRI and selected additional tests",
      "Assessment of disease distribution and peritoneal cancer index when appropriate",
      "Fitness and nutrition evaluation",
    ],
    care: [
      "Cytoreductive surgery to remove visible disease in selected cases",
      "HIPEC in selected patients as part of a specialist plan",
      "Systemic therapy before or after surgery when indicated",
      "Follow-up with a multidisciplinary team",
    ],
    faq: [
      [
        "Is CRS with HIPEC suitable for everyone?",
        "No. It is a complex treatment for selected patients. Cancer type, disease extent, fitness and expected benefit all matter.",
      ],
      [
        "What does HIPEC mean?",
        "Hyperthermic intraperitoneal chemotherapy is heated chemotherapy delivered into the abdominal cavity during an operation in selected cases.",
      ],
      [
        "How long is recovery?",
        "Recovery varies with the extent of surgery and individual health. The treating team explains likely hospital stay and rehabilitation.",
      ],
    ],
  },
};
const key =
  new URLSearchParams(location.search).get("cancer") || "breast-cancer";
const item = CANCER_DATA[key] || CANCER_DATA["breast-cancer"];
document.title = item.title + " | Mahendra Varma Cancer Care";
const h = document.querySelector(".ux-banner h1"),
  b = document.querySelector(".ux-banner span");
if (h) h.textContent = item.title;
if (b) b.textContent = item.title;
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const detail = document.getElementById("detail");
const FOLDER = "cancer/";
const faqs = [
  ...item.faq,
  [
    `What should I bring to discuss ${item.title}?`,
    "Biopsy and pathology reports, scans, earlier treatment notes and your medicine list.",
  ],
  [
    `How is the plan for ${item.title} decided?`,
    "It depends on diagnosis, stage, scans, general health and your preferences.",
  ],
  [
    `What follow-up is needed for ${item.title}?`,
    "Your team will schedule reviews, and tests where needed, based on your results.",
  ],
  [
    `Can I get a second opinion about ${item.title}?`,
    "Yes. Share all earlier records so the advice can be complete.",
  ],
  [
    "Who can help me during recovery?",
    "A family member can help with medicines, meals, walking and hospital visits.",
  ],
].slice(0, Math.max(5, item.faq.length));
const list = (a) => a.map((x) => `<li>${esc(x)}</li>`).join("");
const pic = (f) =>
  `<img src="assets/images/${f}" alt="${esc(item.title)}" loading="lazy" onerror="this.remove()">`;
const introBlock = () =>
  `<div class="dt-split dt-top">${pic(FOLDER + item.image)}<div><h2>${esc(item.title)}</h2><p>${esc(item.intro)}</p><div class="btns"><a class="btn" href="appointment.html">Book Appointment</a><a class="btn alt" href="contact.html">Contact</a></div></div></div>`;
const end = (
  back,
  text,
  note,
) => `<section class="dt-sec"><h3>Frequently asked questions</h3><div class="detail-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
<div class="dt-cta"><p>Have reports to discuss? We are here to help.</p><a class="btn alt" href="${back}">${text}</a></div><p class="dt-note">${note}</p>`;
const links = Object.entries(CANCER_DATA)
  .map(
    ([k, v]) =>
      `<a class="${v === item ? "on" : ""}" href="cancer-details.html?cancer=${k}">${esc(v.title)}</a>`,
  )
  .join("");
const boxes = [
  [
    "fa-scissors",
    "Surgical Treatment",
    "Tumour removal planned to protect function.",
  ],
  [
    "fa-magnifying-glass",
    "Laparoscopic Surgery",
    "Keyhole surgery for selected patients.",
  ],
  [
    "fa-robot",
    "Robotic Surgery",
    "Precise instrument control in suitable cases.",
  ],
  ["fa-people-group", "Combined Care", "Medicines or radiation when needed."],
];
if (detail)
  detail.innerHTML = `<div class="sp"><aside><div class="sp-list"><h3>Cancer Services</h3>${links}</div><img src="assets/images/cancer/${item.image}" alt="${esc(item.title)}"><div class="sp-cta"><h3>Book an Appointment</h3><p>Bring your reports for review.</p><a class="btn alt" href="appointment.html">Book Now</a></div></aside>
<article><h2>Diagnosis &amp; Surgical Care for ${esc(item.title)}</h2><p>${esc(item.intro)}</p><h3>Common Symptoms</h3><ul class="checks">${list(item.symptoms)}</ul><h3>Diagnosis &amp; Evaluation</h3><ul class="checks">${list(item.tests)}</ul><h3>Treatment Options</h3><div class="sp-boxes">${boxes.map(([i, t, d]) => `<div><i class="fa-solid ${i}"></i><h4>${t}</h4><p>${d}</p></div>`).join("")}</div><ul class="checks">${list(item.care)}</ul><h3>Why Choose Dr. B. Mahendra Varma</h3><ul class="checks">${list(["MCh training in Surgical Oncology", "Open, laparoscopic and robotic approaches", "Clear explanation of benefits and risks", "Plans suited to each patient"])}</ul><h3>Frequently Asked Questions</h3><div class="detail-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div><p class="dt-note">Educational information only. Please consult your clinical team.</p></article></div>`;

document.querySelector(".ux-banner p").textContent =
  item.intro.split(". ")[0].replace(/\.$/, "") + ".";
