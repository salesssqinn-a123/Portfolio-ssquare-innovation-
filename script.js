/* SquaRe Innovation — portfolio site behaviour
   Galleries are data-driven: to add a photo, drop the cropped JPG into
   assets/photos/ and add one line to PHOTOS below. */

const PHOTOS = [
  // 01 FabLab (portfolio p.2)
  { group: "fablab", file: "fablab-01.jpg", caption: "Palghar: Govardhan Skill Centre, Maharashtra" },
  { group: "fablab", file: "fablab-02.jpg", caption: "Narmadalaya: Vivekananda Inst. of Rural Technology, Madhya Pradesh" },
  { group: "fablab", file: "fablab-03.jpg", caption: "BareFoot–Bindi International, Kishangarh, Ajmer, Rajasthan" },
  { group: "fablab", file: "fablab-04.jpg", caption: "BareFoot–Bindi International, inside the lab" },

  // 02 ATL Labs (portfolio p.3)
  { group: "atl", file: "atl-01.jpg", caption: "State ATL Lab, ZPHS Penamaluru, Andhra Pradesh" },
  { group: "atl", file: "atl-02.jpg", caption: "State ATL, ZPHS Nasrapur, Karnataka" },
  { group: "atl", file: "atl-03.jpg", caption: "State ATL, ZPHS Karmanghat, Hyderabad, Telangana" },
  { group: "atl", file: "atl-04.jpg", caption: "Cricketer Pat Cummins at Hyderabad ATL Lab" },

  // 03 IBT Labs (portfolio pp.4–5)
  { group: "ibt", file: "ibt-01.jpg", caption: "Shiram Vidyalay, Navlakumbre, Maharashtra" },
  { group: "ibt", file: "ibt-02.jpg", caption: "Pratik Vidyaniketan, Nigade, Maharashtra" },
  { group: "ibt", file: "ibt-03.jpg", caption: "Sant Dnyaneshwar Vidyalaya Chas, Maharashtra" },
  { group: "ibt", file: "ibt-04.jpg", caption: "Pratibha Niketan Highschool, Nanded, Maharashtra" },
  { group: "ibt", file: "ibt-05.jpg", caption: "Sumati Balwan, Katraj, Maharashtra" },
  { group: "ibt", file: "ibt-06.jpg", caption: "Suhrud Mandal’s, Nigdi, Maharashtra" },
  { group: "ibt", file: "ibt-07.jpg", caption: "G.A.G. Prashala, Bori Kh., Maharashtra" },
  { group: "ibt", file: "ibt-08.jpg", caption: "Dnyanda Vidyalaya, Narayangaon, Maharashtra" },
  { group: "ibt", file: "ibt-09.jpg", caption: "Sant Tukaram Vidyalaya, Maharashtra" },
  { group: "ibt", file: "ibt-10.jpg", caption: "K.B.G. Pingale Patil Prashala, Gulani, Maharashtra" },

  // 04 STEAM Labs (portfolio pp.6–10) — state drives the filter above the gallery
  { group: "steam", file: "steam-01.jpg", caption: "TSWRS, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-02.jpg", caption: "KGBV, Ranasthalam, AP", state: "Andhra Pradesh" },
  { group: "steam", file: "steam-03.jpg", caption: "KGBV, Laveru, Andhra Pradesh", state: "Andhra Pradesh" },
  { group: "steam", file: "steam-04.jpg", caption: "TTWRS, Isnapur, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-05.jpg", caption: "KGBV Ghattu, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-06.jpg", caption: "TSWRS, Yellareddy, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-07.jpg", caption: "KGBV, Jam, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-08.jpg", caption: "TSWRJC Girls, Luxettipet, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-09.jpg", caption: "TSWRS/JC G Isnapur, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-10.jpg", caption: "TTWURJC Devarakonda, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-11.jpg", caption: "TSWRS, Peddamandadi, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-12.jpg", caption: "TSWRJC Girls Mancherial, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-13.jpg", caption: "KGBV, Lakkundi, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-14.jpg", caption: "KGBV, Mandya, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-15.jpg", caption: "GGHS, Tarikere, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-16.jpg", caption: "KGBV, Mysore, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-17.jpg", caption: "GGHS, Gundlupete, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-18.jpg", caption: "KGBV, Madepalli, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-19.jpg", caption: "GGHS, Shivmoga, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-20.jpg", caption: "GGHS, Gadag, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-21.jpg", caption: "KGBV, Gandeed, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-22.jpg", caption: "GGHS, Kalburagi, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-23.jpg", caption: "GGHS, Kodangal, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-24.jpg", caption: "GGHS, Yadgiri, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-25.jpg", caption: "KGBV, Vijayapura, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-26.jpg", caption: "GGHS, Yadgiri, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-27.jpg", caption: "KGBV, Danavaijigudem, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-28.jpg", caption: "KGBV, Ugragol, Karnataka", state: "Karnataka" },
  { group: "steam", file: "steam-29.jpg", caption: "KGBV, Alipur, Telangana", state: "Telangana" },
  { group: "steam", file: "steam-30.jpg", caption: "KGBV, Kulkacherla, Telangana", state: "Telangana" },

  // 05 Lab Layouts (portfolio p.11)
  { group: "layout", file: "layout-01.jpg", caption: "Plan the space" },
  { group: "layout", file: "layout-02.jpg", caption: "Brand the walls" },
  { group: "layout", file: "layout-03.jpg", caption: "Arrange storage" },
  { group: "layout", file: "layout-04.jpg", caption: "Place workstations" },
  { group: "layout", file: "layout-05.jpg", caption: "See it before you build it" },

  // 06 Our Network (portfolio pp.12–13)
  { group: "network", file: "network-01.jpg", caption: "Vigyan Ashram, Pabal, Maharashtra" },
  { group: "network", file: "network-02.jpg", caption: "BVB’s Muktangan Sci. Exploratory, Pune" },
  { group: "network", file: "network-03.jpg", caption: "DIY Lab of Vigyan Ashram, Kothrud, Pune" },
  { group: "network", file: "network-04.jpg", caption: "Indiraji Madhyamik Vidyalaya, Chakan, Pune" },
  { group: "network", file: "network-05.jpg", caption: "Gramin Prashala, Mahadaj, Maharashtra" },
  { group: "network", file: "network-06.jpg", caption: "Moolji Jaitha College of Science, Jalgaon" },
  { group: "network", file: "network-07.jpg", caption: "Rachna Vidyalaya (English Med.), Nashik" },
  { group: "network", file: "network-08.jpg", caption: "Rachna Vidyalaya (Semi), Nashik" },
  { group: "network", file: "network-09.jpg", caption: "Rachna Madhyamik Vidyalaya, Nashik" },
  { group: "network", file: "network-10.jpg", caption: "Tata Centre for Technology and Design, IIT Bombay", fit: "contain" },
  { group: "network", file: "network-11.jpg", caption: "Dharmaveer Ch. Sambhaji Raje Madhyamik Vidyalaya, Tulapur" },

  // 08 Lab Setups 2026 (Drive folder, generated by _tools/generate_lab2026_entries.py)
  { group: "lab2026", file: "lab2026-01.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-02.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-03.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-04.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-05.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-06.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-07.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-08.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-09.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-10.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-11.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-12.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-13.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-14.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-15.jpg", caption: "Computer lab session — Nashik, Maharashtra · 16 Jul 2026", state: "Nashik · Jul 2026" },
  { group: "lab2026", file: "lab2026-16.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-17.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-18.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-19.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-20.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-21.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-22.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-23.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-24.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-25.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-26.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-27.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-28.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-29.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-30.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-31.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-32.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-33.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-34.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-35.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-36.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-37.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-38.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-39.jpg", caption: "Lab setup — 2 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-40.jpg", caption: "Lab setup — 3 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-41.jpg", caption: "Lab setup — 3 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-42.jpg", caption: "Lab setup — 3 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-43.jpg", caption: "Lab setup — 3 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-44.jpg", caption: "Lab setup — 3 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-45.jpg", caption: "Lab setup — 3 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-46.jpg", caption: "Festive decor at our lab — 17 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-47.jpg", caption: "Lab setup — 18 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-48.jpg", caption: "Lab setup — 18 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-49.jpg", caption: "Lab setup — 18 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-50.jpg", caption: "Lab setup — 18 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-51.jpg", caption: "Lab setup — 18 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-52.jpg", caption: "Lab setup — 18 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-53.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-54.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-55.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-56.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-57.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-58.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-59.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-60.jpg", caption: "Lab setup — 30 Sep 2026", state: "Sep 2026" },
  { group: "lab2026", file: "lab2026-61.jpg", caption: "Lab setup — 7 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-62.jpg", caption: "Lab setup — 7 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-63.jpg", caption: "Lab setup — 24 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-64.jpg", caption: "Lab setup — 24 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-65.jpg", caption: "Lab setup — 24 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-66.jpg", caption: "Lab setup — 24 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-67.jpg", caption: "Lab setup — 24 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-68.jpg", caption: "Lab setup — 24 Oct 2026", state: "Oct 2026" },
  { group: "lab2026", file: "lab2026-69.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-70.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-71.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-72.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-73.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-74.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-75.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-76.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-77.jpg", caption: "Lab setup — 18 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-78.jpg", caption: "Lab setup — 19 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-79.jpg", caption: "Lab setup — 19 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-80.jpg", caption: "Lab setup — 19 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-81.jpg", caption: "Lab setup — 19 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-82.jpg", caption: "Lab setup — 19 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-83.jpg", caption: "Lab setup — 20 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-84.jpg", caption: "Lab setup — 21 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-85.jpg", caption: "Lab setup — 21 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-86.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-87.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-88.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-89.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-90.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-91.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-92.jpg", caption: "Lab setup — 27 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-93.jpg", caption: "Lab setup — 27 Nov 2026", state: "Nov 2026" },
  { group: "lab2026", file: "lab2026-94.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-95.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-96.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-97.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-98.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-99.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-100.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-101.jpg", caption: "Training session — Pune, Maharashtra · 27 Nov 2026", state: "Pune · Nov 2026" },
  { group: "lab2026", file: "lab2026-102.jpg", caption: "Lab setup — 27 Nov 2026", state: "Nov 2026" },
];

const GROUP_LABELS = {
  fablab: "FabLab",
  atl: "ATL Lab",
  ibt: "IBT Lab",
  steam: "STEAM Lab",
  layout: "Lab layout",
  network: "Our network",
  lab2026: "Lab Setups 2026",
};

/* ---------- render galleries ---------- */
document.querySelectorAll("[data-gallery]").forEach((container) => {
  const group = container.dataset.gallery;
  PHOTOS.filter((p) => p.group === group).forEach((photo) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid reveal";
    fig.dataset.caption = photo.caption.toLowerCase();
    fig.dataset.state = photo.state || "";
    fig.dataset.group = group;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "open-btn";
    btn.setAttribute("aria-label", `Enlarge photo: ${photo.caption}`);

    const img = document.createElement("img");
    img.src = `assets/photos/${photo.file}`;
    img.alt = photo.caption;
    img.loading = "lazy";
    img.decoding = "async";
    if (photo.fit === "contain") img.classList.add("fit-contain");
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(fig));
    fig.appendChild(btn);

    if (photo.state) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = photo.state;
      fig.appendChild(tag);
    }

    const cap = document.createElement("figcaption");
    cap.textContent = photo.caption;
    fig.appendChild(cap);
    container.appendChild(fig);
  });
});

/* ---------- reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- hero counters ---------- */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    counterObserver.unobserve(el);
    const target = Number(el.dataset.count);
    const started = performance.now();
    const tick = (now) => {
      const p = Math.min((now - started) / 900, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

/* ---------- mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- scroll-spy ---------- */
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });
["fablab", "atl", "ibt", "steam", "layouts", "network", "models", "lab2026"].forEach((id) => {
  const sec = document.getElementById(id);
  if (sec) spyObserver.observe(sec);
});

/* ---------- STEAM filter + search ---------- */
const steamGallery = document.querySelector('[data-gallery="steam"]');
const steamCount = document.getElementById("steamCount");
const steamEmpty = document.getElementById("steamEmpty");
const steamSearch = document.getElementById("steamSearch");
let activeState = "all";

function applySteamFilter() {
  const q = steamSearch.value.trim().toLowerCase();
  let shown = 0;
  steamGallery.querySelectorAll(".polaroid").forEach((fig) => {
    const matchesState = activeState === "all" || fig.dataset.state === activeState;
    const matchesText = !q || fig.dataset.caption.includes(q);
    const show = matchesState && matchesText;
    fig.classList.toggle("is-hidden", !show);
    if (show) {
      shown += 1;
      fig.classList.add("is-visible"); // filtered-in photos must not stay faded out
    }
  });
  const total = steamGallery.querySelectorAll(".polaroid").length;
  steamCount.textContent = `Showing ${shown} of ${total} STEAM labs`;
  steamEmpty.hidden = shown !== 0;
}
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");
    activeState = btn.dataset.filter;
    applySteamFilter();
  });
});
steamSearch.addEventListener("input", applySteamFilter);
applySteamFilter();

/* ---------- Lab Setups 2026: show-more paging ---------- */
const lab2026Gallery = document.querySelector('[data-gallery="lab2026"]');
const lab2026Count = document.getElementById("lab2026Count");
const lab2026More = document.getElementById("lab2026More");
const LAB2026_BATCH = 18;

function updateLab2026Count() {
  if (!lab2026Gallery) return;
  const all = lab2026Gallery.querySelectorAll(".polaroid");
  const shown = lab2026Gallery.querySelectorAll(".polaroid:not(.is-hidden)").length;
  if (lab2026Count) lab2026Count.textContent = `Showing ${shown} of ${all.length} lab setup photos`;
  if (lab2026More) lab2026More.style.display = shown >= all.length ? "none" : "";
}

if (lab2026Gallery) {
  lab2026Gallery.querySelectorAll(".polaroid").forEach((fig, i) => {
    if (i >= LAB2026_BATCH) fig.classList.add("is-hidden");
  });
  updateLab2026Count();
  lab2026More?.addEventListener("click", () => {
    let revealed = 0;
    lab2026Gallery.querySelectorAll(".polaroid.is-hidden").forEach((fig) => {
      if (revealed >= LAB2026_BATCH) return;
      fig.classList.remove("is-hidden");
      fig.classList.add("is-visible");
      revealed += 1;
    });
    updateLab2026Count();
  });
}

/* ---------- lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbCaption = document.getElementById("lightboxCaption");
const lbMeta = document.getElementById("lightboxMeta");
const lbCounter = document.getElementById("lbCounter");
let lbList = [];
let lbIndex = 0;
let lastFocused = null;

function visibleFigures(container) {
  return [...container.querySelectorAll(".polaroid:not(.is-hidden)")];
}

function openLightboxItems(items, index, trigger) {
  lbList = items;
  lbIndex = index;
  lastFocused = trigger || document.activeElement;
  showLbPhoto();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbPrev").focus();
}

function openLightbox(fig) {
  const container = fig.closest("[data-gallery]");
  const figs = visibleFigures(container);
  const items = figs.map((f) => {
    const img = f.querySelector("img");
    return {
      src: img.src,
      alt: img.alt,
      caption: f.querySelector("figcaption").textContent,
      meta: [GROUP_LABELS[f.dataset.group] || "", f.dataset.state].filter(Boolean).join(" • "),
    };
  });
  openLightboxItems(items, figs.indexOf(fig), document.activeElement);
}

function showLbPhoto() {
  const item = lbList[lbIndex];
  lbImg.src = item.src;
  lbImg.alt = item.alt;
  lbCaption.textContent = item.caption;
  lbMeta.textContent = item.meta || "";
  lbCounter.textContent = `${lbIndex + 1} / ${lbList.length}`;
}

/* reference-lab institution photos: lightbox steps within the same card */
document.querySelectorAll(".ref-photo").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".ref-card");
    const btns = [...card.querySelectorAll(".ref-photo")];
    const items = btns.map((b) => {
      const img = b.querySelector("img");
      return { src: img.src, alt: img.alt, caption: b.dataset.caption || img.alt, meta: b.dataset.meta || "" };
    });
    openLightboxItems(items, btns.indexOf(btn), btn);
  });
});

function stepLb(delta) {
  lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
  showLbPhoto();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.getElementById("lbPrev").addEventListener("click", () => stepLb(-1));
document.getElementById("lbNext").addEventListener("click", () => stepLb(1));
lightbox.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

/* ---------- lab model -> enquiry form ---------- */
const labSelect = document.getElementById("labSelect");
const enquiryForm = document.getElementById("enquiryForm");
document.querySelectorAll(".btn-model").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lab = btn.dataset.lab;
    [...labSelect.options].forEach((opt) => {
      if (opt.text === lab) labSelect.value = opt.value || opt.text;
    });
    labSelect.value = lab;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    enquiryForm.classList.remove("is-highlighted");
    void enquiryForm.offsetWidth; // restart animation
    enquiryForm.classList.add("is-highlighted");
    setTimeout(() => enquiryForm.querySelector('input[name="name"]').focus({ preventScroll: true }), 700);
  });
});

/* ---------- enquiry form (WhatsApp / email, no backend needed) ---------- */
const formError = document.getElementById("formError");

function enquiryText() {
  const d = new FormData(enquiryForm);
  const line = (label, key) => (d.get(key) ? `${label}: ${String(d.get(key)).trim()}` : null);
  return [
    "Hello SquaRe Innovation! I'd like to enquire about a lab.",
    line("Name", "name"),
    line("Phone", "phone"),
    line("Email", "email"),
    line("Lab interest", "lab"),
    line("School / organisation", "org"),
    line("City & state", "place"),
    line("Details", "message"),
  ].filter(Boolean).join("\n");
}

function validate() {
  const d = new FormData(enquiryForm);
  const ok = String(d.get("name") || "").trim() &&
    (String(d.get("phone") || "").trim() || String(d.get("email") || "").trim());
  formError.hidden = Boolean(ok);
  if (!ok) enquiryForm.querySelector('input[name="name"]').focus();
  return Boolean(ok);
}

enquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;
  const url = `https://wa.me/917057121398?text=${encodeURIComponent(enquiryText())}`;
  window.open(url, "_blank", "noopener");
});

document.getElementById("sendEmail").addEventListener("click", () => {
  if (!validate()) return;
  const d = new FormData(enquiryForm);
  const subject = `Lab enquiry — ${d.get("lab") || "SquaRe Innovation"}`;
  window.location.href = `mailto:info.ssquareinnovation@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText())}`;
});

/* ---------- footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
