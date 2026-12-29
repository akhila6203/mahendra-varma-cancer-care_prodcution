document.addEventListener("DOMContentLoaded", () => {
  const items = [
    [
      "Breast Cancer",
      "breast-cancer.jpg",
      "Assessment and surgical management of breast cancer, including breast-conserving and oncoplastic approaches when appropriate.",
      "breast-cancer",
    ],
    [
      "Gynaecological Cancers",
      "gynecological-cancer.jpg",
      "Surgical care for selected cancers of the ovary, uterus, cervix and related reproductive organs.",
      "gynaecological-cancers",
    ],
    [
      "Colorectal Cancer",
      "colorectal-cancer.jpg",
      "Evaluation and surgical treatment of cancers affecting the colon and rectum, including minimally invasive options.",
      "colorectal-cancer",
    ],
    [
      "Oesophageal & Stomach Cancer",
      "esophageal-cancer.jpg",
      "Surgical oncology care for selected cancers of the food pipe and stomach.",
      "oesophageal-and-stomach-cancer",
    ],
    [
      "Liver, Gallbladder & Pancreas",
      "pancreatic-cancer.jpg",
      "Complex hepatobiliary and pancreatic cancer procedures, based on detailed staging and multidisciplinary planning.",
      "liver-gallbladder-and-pancreas-cancer",
    ],
    [
      "Head & Neck Cancer",
      "head-neck-cancer.jpg",
      "Assessment and surgical management of selected cancers affecting the mouth, throat, voice box and related structures.",
      "head-neck-cancer",
    ],
    [
      "Thyroid Cancer",
      "thyroid-cancer.jpg",
      "Personalised evaluation and surgical treatment planning for thyroid malignancies.",
      "thyroid-cancer",
    ],
    [
      "Peritoneal Surface Cancers",
      "stomach-cancer.jpg",
      "Care for selected cancers involving the lining of the abdomen, including consideration of CRS and HIPEC.",
      "peritoneal-surface-cancers",
    ],
  ];
  const grid = document.getElementById("cancerSpecialtiesGrid");
  if (!grid) return;
  grid.innerHTML = items
    .map(
      ([title, img, desc, slug]) =>
        `<article class="specialty-card reveal"><a class="specialty-card-image" href="cancer-details.html?cancer=${slug}"><img loading="lazy" src="assets/images/cancer/${img}" alt="${title}"></a><div class="specialty-card-content"><h3>${title}</h3><p>${desc}</p><a class="specialty-card-link" href="cancer-details.html?cancer=${slug}">Read More <i class="fa-solid fa-arrow-right"></i></a></div></article>`,
    )
    .join("");
});
