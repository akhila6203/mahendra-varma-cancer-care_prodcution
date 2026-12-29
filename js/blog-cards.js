
(() => {
  const g = document.getElementById("blogGrid");
  if (!g) return;
  g.innerHTML = `<article class="blog-card card pic"><a href="blog-details.html?post=breast-conservation"><img src="assets/images/blogs/breast-cancer.jpg" alt="Understanding Breast-Conserving Surgery" loading="lazy"><h3>Understanding Breast-Conserving Surgery</h3><p>An overview of breast conservation and when it may be discussed as a treatment option.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=robotic-cancer-surgery"><img src="assets/images/blogs/robotic-cancer-surgery.jpg" alt="What Is Robotic Cancer Surgery?" loading="lazy"><h3>What Is Robotic Cancer Surgery?</h3><p>Learn how robotic-assisted surgery works and why suitability is individual.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=understanding-hipec"><img src="assets/images/blogs/hipec-pipac.jpg" alt="Understanding HIPEC" loading="lazy"><h3>Understanding HIPEC</h3><p>A patient-friendly introduction to cytoreductive surgery and heated intraperitoneal chemotherapy.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=symptoms-medical-review"><img src="assets/images/blogs/head-neck-cancer.jpg" alt="Symptoms That Need Medical Review" loading="lazy"><h3>Symptoms That Need Medical Review</h3><p>Persistent or unexplained symptoms should be discussed with a qualified healthcare professional.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=colorectal-cancer-care"><img src="assets/images/blogs/colorectal-cancer.jpg" alt="Colorectal Cancer: Diagnosis and Care" loading="lazy"><h3>Colorectal Cancer: Diagnosis and Care</h3><p>Common investigations and the role of individualised treatment planning.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=laparoscopic-surgery"><img src="assets/images/blogs/laparoscopic-cancer-surgery.jpg" alt="Laparoscopic Cancer Surgery" loading="lazy"><h3>Laparoscopic Cancer Surgery</h3><p>How minimally invasive approaches may be considered for selected cancer procedures.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=ovarian-cancer"><img src="assets/images/blogs/gynecological-cancer.jpg" alt="Ovarian Cancer and Surgical Planning" loading="lazy"><h3>Ovarian Cancer and Surgical Planning</h3><p>Why staging, overall health and multidisciplinary review matter in ovarian cancer care.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=pipac"><img src="assets/images/blogs/hipec-pipac-2.jpg" alt="Understanding PIPAC" loading="lazy"><h3>Understanding PIPAC</h3><p>An overview of pressurised intraperitoneal aerosol chemotherapy for selected patients.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=consultation-checklist"><img src="assets/images/blogs/gallery-1.jpg" alt="What to Bring to an Oncology Consultation" loading="lazy"><h3>What to Bring to an Oncology Consultation</h3><p>A practical checklist of reports, scans and medication details for your appointment.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=liver-pancreas"><img src="assets/images/blogs/pancreatic-cancer.jpg" alt="Liver and Pancreatic Cancer Surgery" loading="lazy"><h3>Liver and Pancreatic Cancer Surgery</h3><p>Complex hepatopancreatobiliary procedures require careful assessment and planning.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=second-opinion"><img src="assets/images/blogs/gallery-2.jpg" alt="A Second Opinion Before Cancer Surgery" loading="lazy"><h3>A Second Opinion Before Cancer Surgery</h3><p>How a second opinion can help clarify diagnosis, options, risks and expected recovery.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article><article class="blog-card card pic"><a href="blog-details.html?post=questions-before-surgery"><img src="assets/images/blogs/gallery-3.jpg" alt="Questions to Ask Before Surgery" loading="lazy"><h3>Questions to Ask Before Surgery</h3><p>Useful questions about the procedure, alternatives, recovery and follow-up.</p><span>Read Article <i class="fa-solid fa-arrow-right"></i></span></a></article>`;

  const categoryMap = {
    "breast-conservation": "Breast Cancer",
    "robotic-cancer-surgery": "Surgical Oncology",
    "understanding-hipec": "Peritoneal Surface Cancer",
    "symptoms-medical-review": "Cancer Awareness",
    "colorectal-cancer-care": "Colorectal Cancer",
    "breast-cancer-awareness": "Breast Cancer",
    "consultation-checklist": "Patient Guide",
    "laparoscopic-surgery": "Surgical Oncology",
    "liver-pancreas": "HPB Oncology",
    "ovarian-cancer": "Gynaecological Cancer",
    pipac: "Peritoneal Surface Cancer",
    "questions-before-surgery": "Patient Guide",
    "second-opinion": "Patient Guide",
  };

  const cat = (title, href) => {
    const post = new URL(href, window.location.href).searchParams.get("post");
    return categoryMap[post] || "Cancer Awareness";
  };

  
  const cards = [...g.children];
  cards.forEach((c) => {
    const a = c.querySelector("a"),
      img = c.querySelector("img"),
      h = c.querySelector("h3"),
      p = c.querySelector("p");
    c.className = "bcard";
    c.innerHTML = `<a href="${a.getAttribute("href")}"><div class="bimg">${img.outerHTML}<span>${cat(h.textContent, a.getAttribute("href"))}</span></div><div class="bbody"><small><i class="fa-regular fa-clock"></i> 5 min read</small>${h.outerHTML}${p ? p.outerHTML : ""}<strong>Read More <i class="fa-solid fa-arrow-right"></i></strong></div></a>`;
  });
  if (!document.querySelector(".blog-page-banner,.blog-heading")) return;
  const nav = document.createElement("nav");
  nav.className = "pager";
  g.after(nav);
  const total = Math.ceil(cards.length / 8);
  const go = (n) => {
    cards.forEach((c, i) => (c.hidden = i < (n - 1) * 8 || i >= n * 8));
    nav.innerHTML = "";
    for (let i = 1; i <= total + 1; i++) {
      const b = document.createElement("button");
      const next = i > total;
      b.textContent = next ? "Next →" : i;
      b.disabled = next && n === total;
      b.className = i === n ? "on" : "";
      b.onclick = () => {
        go(next ? n + 1 : i);
        g.scrollIntoView();
      };
      nav.append(b);
    }
  };
  go(1);
})();
