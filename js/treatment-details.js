const TREATMENT_DATA = {
  "robotic-cancer-surgery": {
    title: "Robotic Cancer Surgery",
    image: "robotic-cancer-surgery.jpg",
    intro:
      "Robotic-assisted surgery is a minimally invasive approach in which the surgeon controls specialised instruments from a console. It may provide magnified three-dimensional visualisation and articulated instrument movement for selected operations.",
    why: "It may be considered when a minimally invasive operation is appropriate and the anatomy or procedure may benefit from precise instrument control. It is not automatically better than open or laparoscopic surgery for every cancer.",
    how: [
      "Pre-operative review of scans, biopsy and fitness for surgery",
      "General anaesthesia and placement of small access ports",
      "The surgeon controls the robotic instruments throughout the operation",
      "The specimen is removed and the planned reconstruction or closure is completed",
      "Post-operative monitoring, mobilisation and pathology review",
    ],
    benefits: [
      "Smaller incisions may be possible in selected procedures",
      "Magnified view and instrument articulation",
      "Potentially less blood loss or shorter recovery in some settings",
    ],
    risks: [
      "Bleeding, infection, injury to nearby structures and anaesthesia-related risks",
      "Conversion to open surgery may be necessary",
      "Cancer-specific risks and recovery vary by operation",
    ],
    faq: [
      [
        "Is robotic surgery suitable for every cancer?",
        "No. Suitability depends on cancer type, stage, anatomy, prior treatment, patient fitness and the surgeon’s assessment.",
      ],
      [
        "Does a robot perform the operation by itself?",
        "No. The surgeon controls the instruments throughout the procedure.",
      ],
      [
        "Is recovery always faster?",
        "Not always. Recovery depends on the operation and the individual patient.",
      ],
    ],
  },
  "laparoscopic-cancer-surgery": {
    title: "Laparoscopic Cancer Surgery",
    image: "laparoscopic-cancer-surgery.jpg",
    intro:
      "Laparoscopic or keyhole surgery uses a camera and specialised instruments inserted through small incisions. It is used for selected cancer operations when it can achieve the required oncological result safely.",
    why: "For suitable patients, a minimally invasive approach may reduce incision size and support recovery. The priority remains complete and safe cancer surgery, not the size of the incision.",
    how: [
      "Review of diagnosis, staging scans and previous treatment",
      "Small incisions are made for the camera and instruments",
      "The surgeon performs the planned procedure while viewing a monitor",
      "The specimen is removed safely and the incisions are closed",
      "Recovery, pathology review and follow-up are planned",
    ],
    benefits: [
      "Smaller incisions in selected cases",
      "Potentially less wound discomfort",
      "Earlier mobilisation may be possible",
    ],
    risks: [
      "Bleeding, infection, injury to organs or blood vessels",
      "Possibility of conversion to open surgery",
      "Recovery and complications vary by procedure",
    ],
    faq: [
      [
        "Can all abdominal cancers be operated laparoscopically?",
        "No. Tumour size, spread, anatomy and safety determine whether this approach is suitable.",
      ],
      [
        "What happens if keyhole surgery is not safe?",
        "The surgeon may recommend or convert to an open operation if that is safer or more appropriate.",
      ],
      [
        "Will I still need other cancer treatment?",
        "Possibly. Additional treatment depends on pathology and the multidisciplinary plan.",
      ],
    ],
  },
  "hipec-and-crs": {
    title: "Cytoreductive Surgery (CRS) & HIPEC",
    image: "hipec-crs-treatment.jpg",
    intro:
      "Cytoreductive surgery aims to remove visible tumour deposits from the peritoneal surfaces. In selected patients, this may be followed by heated intraperitoneal chemotherapy (HIPEC) delivered within the abdominal cavity during the operation.",
    why: "The combined approach may be considered for carefully selected peritoneal surface malignancies. It is a major treatment and requires detailed assessment at a specialist centre.",
    how: [
      "Confirm the primary cancer type and review pathology",
      "Assess disease distribution using imaging and specialist evaluation",
      "Evaluate fitness, nutrition and the likelihood of complete cytoreduction",
      "Remove visible tumour deposits when surgery is appropriate",
      "Deliver heated chemotherapy within the abdominal cavity when indicated",
      "Monitor recovery and plan further treatment or surveillance",
    ],
    benefits: [
      "A combined local surgical and chemotherapy approach for selected cases",
      "Treatment decisions made after specialist staging",
    ],
    risks: [
      "Major surgery with risks of bleeding, infection, bowel complications and prolonged recovery",
      "Potential effects on kidney function, blood counts and other organs",
      "Not appropriate when disease extent or patient fitness makes risks outweigh likely benefit",
    ],
    faq: [
      [
        "Who may be considered for CRS and HIPEC?",
        "Only selected patients after review of cancer type, disease extent, fitness and expected benefit.",
      ],
      [
        "Does HIPEC replace systemic chemotherapy?",
        "No. It does not automatically replace systemic treatment; the overall plan depends on the diagnosis.",
      ],
      [
        "How long is recovery?",
        "Recovery can be substantial and varies with the extent of surgery and individual health.",
      ],
    ],
  },
  pipac: {
    title: "PIPAC",
    image: "pipac-treatment.jpg",
    intro:
      "Pressurised intraperitoneal aerosol chemotherapy (PIPAC) is a laparoscopic procedure in which chemotherapy is delivered as a pressurised aerosol into the abdominal cavity. It is used in selected settings and availability or eligibility depends on specialist protocols.",
    why: "PIPAC may be discussed for selected patients with peritoneal disease, often in a specialist or protocol-based context. It is not a standard option for every abdominal cancer.",
    how: [
      "Review the primary diagnosis, pathology and previous treatments",
      "Assess peritoneal disease and the patient’s fitness",
      "Perform laparoscopy under anaesthesia",
      "Deliver chemotherapy as a pressurised aerosol using specialised equipment",
      "Monitor recovery and reassess response according to the treatment plan",
    ],
    benefits: [
      "Minimally invasive access for selected patients",
      "Allows direct visual assessment and tissue sampling in some cases",
    ],
    risks: [
      "Anaesthesia and laparoscopic procedure risks",
      "Possible abdominal, bowel or treatment-related complications",
      "Evidence and suitability vary by cancer type and clinical context",
    ],
    faq: [
      [
        "Is PIPAC a cure for peritoneal cancer?",
        "It should not be described as a guaranteed cure. Its role depends on the cancer type, treatment setting and evidence.",
      ],
      [
        "Is it the same as HIPEC?",
        "No. HIPEC is heated liquid chemotherapy delivered during cytoreductive surgery; PIPAC uses pressurised aerosol delivered laparoscopically.",
      ],
      [
        "Can I request PIPAC directly?",
        "A specialist must first review your diagnosis, previous treatment and whether it is appropriate.",
      ],
    ],
  },
  "breast-conservation-and-oncoplasty": {
    title: "Breast Conservation & Oncoplasty",
    image: "breast-conservation-oncoplasty.jpg",
    intro:
      "Breast-conserving surgery removes the cancer with a margin of surrounding tissue while preserving the remaining breast. Oncoplastic techniques combine cancer surgery with approaches intended to maintain or improve breast shape when appropriate.",
    why: "For selected patients, breast conservation can be an alternative to mastectomy. The decision depends on tumour size and location, breast size, imaging, pathology, genetic risk and the overall treatment plan.",
    how: [
      "Review mammography, ultrasound or MRI and biopsy findings",
      "Discuss breast-conserving surgery versus mastectomy where relevant",
      "Plan the excision and any oncoplastic reshaping",
      "Assess lymph nodes when indicated",
      "Review final pathology and discuss radiation or systemic treatment",
    ],
    benefits: [
      "Preserves much of the breast in suitable cases",
      "Oncoplastic methods may help manage shape after tissue removal",
      "Treatment is planned around cancer control and individual goals",
    ],
    risks: [
      "Further surgery may be needed if margins contain cancer",
      "Changes in breast shape, sensation or symmetry",
      "Radiation or other treatments may still be required",
    ],
    faq: [
      [
        "Does breast conservation mean the cancer is less serious?",
        "Not necessarily. It is a surgical option for selected diagnoses and does not by itself define cancer severity.",
      ],
      [
        "Will I need radiation after breast-conserving surgery?",
        "Radiation is commonly recommended after breast-conserving surgery, but the plan is individualised.",
      ],
      [
        "Is oncoplasty suitable for everyone?",
        "No. Tumour features, breast anatomy and the required amount of tissue removal determine suitability.",
      ],
    ],
  },
  vats: {
    title: "Video-Assisted Thoracoscopic Surgery (VATS)",
    image: "vats-thoracic-surgery.jpg",
    intro:
      "VATS is a minimally invasive approach to selected operations in the chest. A camera and instruments are introduced through small incisions to access structures within the thorax.",
    why: "For selected thoracic and oesophageal procedures, VATS may be an alternative to an open chest operation. Suitability depends on the tumour, anatomy, prior treatment and surgical goals.",
    how: [
      "Review imaging, biopsy and lung or cardiac fitness",
      "Plan anaesthesia and lung isolation when required",
      "Use a camera and instruments through small chest incisions",
      "Perform the planned resection and remove the specimen",
      "Monitor breathing, pain control and recovery after surgery",
    ],
    benefits: [
      "Smaller incisions in suitable cases",
      "Potentially less chest wall trauma",
      "May support earlier mobilisation in selected patients",
    ],
    risks: [
      "Bleeding, air leak, infection and breathing complications",
      "Conversion to open surgery may be required",
      "Risks depend on the exact operation and health status",
    ],
    faq: [
      [
        "Is VATS used for every lung or oesophageal cancer?",
        "No. It is considered only when the cancer and patient factors make it appropriate.",
      ],
      [
        "Will I need a chest drain?",
        "A chest drain is commonly used after many chest operations; the team explains the expected plan.",
      ],
      [
        "How long is recovery?",
        "It varies by the operation, lung function and other health conditions.",
      ],
    ],
  },
  "whipples-procedure": {
    title: "Whipple’s Procedure",
    image: "whipples-procedure.jpg",
    intro:
      "Whipple’s procedure, also called pancreaticoduodenectomy, is a major operation used for selected tumours involving the head of the pancreas, distal bile duct, ampulla or nearby structures.",
    why: "It may be recommended when a tumour is considered resectable and the patient is fit enough for a complex operation. Detailed imaging and multidisciplinary review are essential.",
    how: [
      "Review CT or MRI, biopsy and staging results",
      "Assess blood vessels, bile duct, nutrition and fitness",
      "Remove the pancreatic head and adjacent structures as planned",
      "Reconnect the digestive tract so food and digestive juices can pass",
      "Monitor closely for complications and support nutrition during recovery",
    ],
    benefits: [
      "Offers a chance of complete surgical removal for selected localised tumours",
      "Provides detailed pathology to guide further treatment",
    ],
    risks: [
      "Major surgery with risks including delayed gastric emptying, pancreatic leak, bleeding and infection",
      "Changes in digestion, nutrition or blood sugar",
      "Longer recovery and possible need for additional treatment",
    ],
    faq: [
      [
        "Is Whipple’s surgery a small procedure?",
        "No. It is a complex major operation performed only in carefully selected patients.",
      ],
      [
        "Will I need chemotherapy afterwards?",
        "Some patients are advised to have additional systemic treatment depending on pathology and overall plan.",
      ],
      [
        "Can every pancreatic tumour be removed?",
        "No. Tumour location, spread, blood vessel involvement and patient fitness determine resectability.",
      ],
    ],
  },
  "liver-resection": {
    title: "Liver Resection",
    image: "liver-resection.jpg",
    intro:
      "Liver resection is an operation to remove part of the liver. It may be considered for selected primary liver cancers or cancers that have spread to the liver, depending on tumour distribution and liver function.",
    why: "Surgery may be an option when the tumour can be removed while leaving enough healthy, functioning liver. Imaging and liver reserve assessment are central to planning.",
    how: [
      "Review contrast CT or MRI and relevant blood tests",
      "Assess tumour number, location and relationship to vessels or bile ducts",
      "Estimate the volume and function of the remaining liver",
      "Remove the planned liver segment or section",
      "Monitor liver function, recovery and pathology",
    ],
    benefits: [
      "Can remove localised tumours in selected patients",
      "Provides tissue for definitive pathology",
    ],
    risks: [
      "Bleeding, bile leak, infection and liver dysfunction",
      "Risk depends on liver health, extent of resection and other conditions",
      "Some patients may need other treatment instead of or alongside surgery",
    ],
    faq: [
      [
        "Can the liver grow back after surgery?",
        "The liver can regenerate to some extent, but safe surgery depends on leaving adequate functioning liver.",
      ],
      [
        "Can multiple liver lesions be removed?",
        "Sometimes, but number, location, cancer type and remaining liver volume determine whether it is feasible.",
      ],
      [
        "Will surgery always be recommended?",
        "No. Other local or systemic treatments may be more appropriate for some patients.",
      ],
    ],
  },
};
const key =
  new URLSearchParams(location.search).get("treatment") ||
  "robotic-cancer-surgery";
const item = TREATMENT_DATA[key] || TREATMENT_DATA["robotic-cancer-surgery"];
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
const FOLDER = "treatments/";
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
const stem = item.image.replace(/(-[23])?\.jpg$/, "");
if (detail)
  detail.innerHTML = `<div class="ux-h"><h2>${esc(item.title)}</h2><p>${esc(item.intro)}</p></div>
<section class="dt-sec dt-split"><div><h3>What is ${esc(item.title)}?</h3><p>${esc(item.intro)}</p><p>${esc(item.why)}</p><h4>What the planning includes</h4><ul class="checks">${list(item.how)}</ul></div>${pic("treatments/" + item.image)}</section>
<section class="dt-sec dt-split dt-band">${pic("treatments/" + stem + "-3.jpg")}<div><h3>${esc(item.title)} Procedure</h3><p>Before surgery, scans, pathology, earlier records and general health are reviewed to choose the approach.</p><p>${esc(item.how.join(". "))}.</p><p>Duration and technique vary with the organ, tumour location and your condition.</p></div></section>
<section class="dt-sec dt-two"><div class="dt-box"><i class="fa-solid fa-heart-pulse"></i><h3>Potential benefits</h3><ul class="checks">${list(item.benefits)}</ul></div><div class="dt-box"><i class="fa-solid fa-triangle-exclamation"></i><h3>Risks and limitations</h3><ul class="checks">${list(item.risks)}</ul></div></section>
<section class="dt-sec dt-faq"><h3>Frequently Asked Questions</h3><div class="detail-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div><div class="dt-help"><h4>Have reports to discuss?</h4><p>We are here to help you understand your options.</p><div class="btns"><a class="btn" href="appointment.html">Book Appointment</a><a class="btn line" href="treatments.html">All Treatments</a></div></div><p class="dt-note">General education only. Treatment decisions need a consultation.</p></section>`;

document.querySelector(".ux-banner p").textContent =
  item.intro.split(". ")[0].replace(/\.$/, "") + ".";
