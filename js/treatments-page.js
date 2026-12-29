document.addEventListener("DOMContentLoaded", () => {
  const items = [
    [
      "Robotic Cancer Surgery",
      "robotic-cancer-surgery.jpg",
      "Robot-assisted surgery may offer magnified visualisation and articulated instrument movement for selected cancer operations.",
      "robotic-cancer-surgery",
    ],
    [
      "Laparoscopic Cancer Surgery",
      "laparoscopic-cancer-surgery.jpg",
      "Minimally invasive cancer surgery performed through small incisions using a camera and specialised instruments.",
      "laparoscopic-cancer-surgery",
    ],
    [
      "Cytoreductive Surgery & HIPEC",
      "hipec-crs-treatment.jpg",
      "A specialised approach for carefully selected cancers involving the peritoneal surface of the abdomen.",
      "hipec-and-crs",
    ],
    [
      "PIPAC",
      "pipac-treatment.jpg",
      "Pressurised intraperitoneal aerosol chemotherapy delivered during a minimally invasive procedure in selected cases.",
      "pipac",
    ],
    [
      "Breast Conservation & Oncoplasty",
      "breast-conservation-oncoplasty.jpg",
      "Surgical approaches that aim to remove the cancer while preserving breast shape when clinically appropriate.",
      "breast-conservation-and-oncoplasty",
    ],
    [
      "Video-Assisted Thoracic Surgery (VATS)",
      "vats-thoracic-surgery.jpg",
      "A minimally invasive chest surgery approach used for selected thoracic and oesophageal cancer procedures.",
      "vats",
    ],
    [
      "Whipple's Procedure",
      "whipples-procedure.jpg",
      "A complex operation considered for selected tumours involving the head of the pancreas and nearby structures.",
      "whipples-procedure",
    ],
    [
      "Liver Resection",
      "liver-resection.jpg",
      "Surgical removal of a portion of the liver for selected primary or secondary liver tumours.",
      "liver-resection",
    ],
  ];
  const grid = document.getElementById("treatmentsGrid");
  if (!grid) return;
  grid.innerHTML = items
    .map(
      ([title, img, desc, slug]) =>
        `<article class="treatments-card reveal"><a class="treatments-card-image" href="treatment-details.html?treatment=${slug}"><img loading="lazy" src="assets/images/treatments/${img}" alt="${title}"></a><div class="treatments-card-body"><h3>${title}</h3><p>${desc}</p><a class="treatment-read-more" href="treatment-details.html?treatment=${slug}">Read More <i class="fa-solid fa-arrow-right"></i></a></div></article>`,
    )
    .join("");
});
