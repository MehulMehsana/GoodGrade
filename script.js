/* =========================================================================
   GOOD GRADE — Editorial Showcase & Inquiry Logic (Price-Free Edition)
   ========================================================================= */

const PRODUCTS = [
  {
    id: "almonds",
    name: "Mamra Almonds",
    category: ["nuts", "reserve"],
    grade: "Grade A++",
    origin: "High-Altitude Orchards · Raw",
    image: "assets/almonds.jpg",
    alt: "Whole golden-brown raw Mamra almonds with split ivory interiors resting directly on pale warm limestone",
    notes: "Rich natural oil, crisp snap, sweet marzipan finish",
    description:
      "Unpasteurized, high-oil Mamra almonds harvested once a year and sun-dried in the shell before gentle cracking. Noticeably sweeter and denser than conventional almonds with an unmistakably crisp bite.",
    harvest: "Autumn 2026",
    roast: "Raw Unroasted",
    meters: { Richness: 94, Crunch: 96, Sweetness: 62, Aroma: 82 },
  },
  {
    id: "cashews",
    name: "W180 Jumbo Cashews",
    category: ["nuts", "reserve"],
    grade: "W180 King",
    origin: "Coastal Estate · Lightly Toasted",
    image: "assets/cashews.jpg",
    alt: "Jumbo whole creamy ivory W180 cashews resting on smooth travertine marble",
    notes: "Velvety butter texture, clean ivory curve, soft toast",
    description:
      "Known as the king of cashews, W180 denotes the largest whole-kernel calibration available. Gently dry-toasted without palm oil so the natural creamy sweetness shines through.",
    harvest: "Late Spring 2026",
    roast: "Dry-Toasted",
    meters: { Richness: 92, Crunch: 78, Sweetness: 70, Aroma: 80 },
  },
  {
    id: "pistachios",
    name: "Emerald Pistachios",
    category: ["nuts", "reserve"],
    grade: "Extra Fancy",
    origin: "Arid Plateau · Sea-Salted",
    image: "assets/pistachios.jpg",
    alt: "Vibrant emerald-green cracked and shelled pistachios scattered on unbleached linen",
    notes: "Vibrant green kernel, resinous floral aroma, delicate salt",
    description:
      "Naturally split in the sun and dry-roasted in small drums with a whisper of flaky sea salt. Deep emerald kernels packed with savory complexity and crisp snap.",
    harvest: "Autumn 2026",
    roast: "Small-Batch Drum",
    meters: { Richness: 88, Crunch: 94, Sweetness: 54, Aroma: 96 },
  },
  {
    id: "walnuts",
    name: "Kashmiri Walnut Halves",
    category: ["nuts"],
    grade: "Snow-White Halves",
    origin: "Kashmir Valley · Raw",
    image: "assets/walnuts.jpg",
    alt: "Whole golden Kashmiri walnut halves aligned across a matte weathered walnut wood plank",
    notes: "Delicate papery skin, buttery finish, zero bitterness",
    description:
      "Intact butterfly halves cracked cleanly by hand from thin-shelled mountain walnuts. Exceptionally mild, golden-ivory, and rich in natural plant omega oils.",
    harvest: "Early Autumn 2026",
    roast: "Raw Unroasted",
    meters: { Richness: 90, Crunch: 80, Sweetness: 46, Aroma: 76 },
  },
  {
    id: "dates",
    name: "Royal Medjool Dates",
    category: ["fruits", "reserve"],
    grade: "Jumbo Select",
    origin: "Desert Oasis · Sun-Cured",
    image: "assets/dates.jpg",
    alt: "Glossy dark-amber royal Medjool dates arranged on pale sun-warmed sandstone",
    notes: "Dark amber skin, toffee & brown butter melt",
    description:
      "Jumbo soft-skinned dates ripened completely on the palm until translucent honey creases appear. Hand-picked for pillowy moisture with deep notes of caramel and roasted sugar.",
    harvest: "Late Summer 2026",
    roast: "Sun-Cured Natural",
    meters: { Richness: 96, Crunch: 18, Sweetness: 98, Aroma: 88 },
  },
  {
    id: "figs",
    name: "Golden Orchard Figs",
    category: ["fruits"],
    grade: "Crown Garland",
    origin: "Highland Terraces · Sun-Dried",
    image: "assets/figs.jpg",
    alt: "Whole sun-dried golden figs on warm cream travertine stone, one torn open showing seeds",
    notes: "Wild honey core, subtle crunch of amber seeds",
    description:
      "Soft, naturally sweet golden figs dried slowly under mountain light—never sulphured or syrup-glazed. Tear one open to reveal jewel-like honeyed seeds.",
    harvest: "Summer 2026",
    roast: "Air & Sun Dried",
    meters: { Richness: 78, Crunch: 34, Sweetness: 90, Aroma: 86 },
  },
];

const PILLAR_SPECS = [
  {
    l1: "Whole Ratio", v1: "98.5%", w1: "98.5%",
    l2: "Additives", v2: "0.0%", w2: "2%",
    l3: "Harvest Age", v3: "Current", w3: "94%",
  },
  {
    l1: "Refined Sugar", v1: "0g", w1: "2%",
    l2: "Oil Glaze", v2: "None", w2: "2%",
    l3: "Natural Brix", v3: "Peak", w3: "96%",
  },
  {
    l1: "Origins / Lot", v1: "1", w1: "100%",
    l2: "Blended Lots", v2: "Zero", w2: "2%",
    l3: "Traceable", v3: "100%", w3: "100%",
  },
  {
    l1: "Oxygen Level", v1: "< 1.0%", w1: "92%",
    l2: "UV Block", v2: "Matte", w2: "100%",
    l3: "Shelf Aroma", v3: "12 Mo", w3: "90%",
  },
];

const state = {
  filter: "all",
  selection: JSON.parse(localStorage.getItem("good_grade_selection") || "[]"),
  customBox: [],
  activeQuickView: null,
  qvWeight: "250g",
  qvQty: 1,
};

function saveSelection() {
  localStorage.setItem("good_grade_selection", JSON.stringify(state.selection));
}

let toastTimer;
function showToast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2900);
}

/* =========================================================================
   Header, Scroll Reveal & Hero Parallax
   ========================================================================= */

function initChrome() {
  const header = document.getElementById("siteHeader");
  const heroImg = document.getElementById("heroImg");

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    if (heroImg && y < window.innerHeight * 1.3) {
      heroImg.style.transform = `scale(${1.04 + y * 0.00012}) translateY(${y * 0.14}px)`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const mobileNav = document.getElementById("mobileNav");
  const openMobile = () => {
    mobileNav.classList.add("open");
    mobileNav.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };
  const closeMobile = () => {
    mobileNav.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };
  document.getElementById("mobileMenuBtn").addEventListener("click", openMobile);
  document.getElementById("mobileNavClose").addEventListener("click", closeMobile);
  mobileNav.addEventListener("click", (e) => {
    if (e.target === mobileNav || e.target.closest("a")) closeMobile();
  });
}

/* =========================================================================
   Product Grid & Filters (Zero Prices)
   ========================================================================= */

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered =
    state.filter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category.includes(state.filter));

  grid.innerHTML = filtered
    .map(
      (p, idx) => `
      <article class="product-card" style="animation-delay:${idx * 0.05}s">
        <div class="card-media">
          <img src="${p.image}" alt="${p.alt}" style="object-position:${p.imgPos || "center"}" loading="lazy" />
          <span class="grade-tag">${p.grade}</span>
          <div class="card-overlay-actions">
            <button type="button" class="card-quick-add" data-add-id="${p.id}">Add to Selection</button>
            <button type="button" class="card-inspect-btn" data-inspect="${p.id}">Inspect</button>
          </div>
        </div>
        <div class="card-top-row">
          <h3 class="card-title" data-inspect="${p.id}">${p.name}</h3>
          <span class="card-harvest">${p.harvest}</span>
        </div>
        <div class="card-origin">${p.origin}</div>
        <p class="card-notes">${p.notes}</p>
      </article>
    `
    )
    .join("");
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      state.filter = btn.dataset.filter;
      renderProducts();
    });
  });

  document.querySelectorAll("[data-footer-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const f = link.dataset.footerFilter;
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${f}"]`);
      if (targetBtn) targetBtn.click();
    });
  });
}

/* =========================================================================
   Interactive Grading Standard Pillars
   ========================================================================= */

function initPillars() {
  const items = document.querySelectorAll(".pillar-item");
  items.forEach((item) => {
    item.addEventListener("click", () => {
      items.forEach((i) => i.classList.remove("is-active"));
      item.classList.add("is-active");
      const spec = PILLAR_SPECS[Number(item.dataset.pillar)];
      if (!spec) return;
      document.getElementById("specVal1").textContent = spec.v1;
      document.getElementById("specBar1").style.width = spec.w1;
      document.getElementById("specVal2").textContent = spec.v2;
      document.getElementById("specBar2").style.width = spec.w2;
      document.getElementById("specVal3").textContent = spec.v3;
      document.getElementById("specBar3").style.width = spec.w3;
      const labels = document.querySelectorAll(".spec-label");
      labels[0].textContent = spec.l1;
      labels[1].textContent = spec.l2;
      labels[2].textContent = spec.l3;
    });
  });
}

/* =========================================================================
   Custom 4-Lot Tasting Box Builder (Price-Free)
   ========================================================================= */

function renderCustomBox() {
  const slotsEl = document.getElementById("boxSlots");
  const pickerEl = document.getElementById("boxPickerGrid");
  const count = state.customBox.length;

  slotsEl.innerHTML = Array.from({ length: 4 })
    .map((_, idx) => {
      const itemId = state.customBox[idx];
      if (!itemId) {
        return `<div class="box-slot"><span class="box-slot-empty">Slot 0${idx + 1}</span></div>`;
      }
      const p = PRODUCTS.find((x) => x.id === itemId);
      return `
        <div class="box-slot filled">
          <img src="${p.image}" alt="${p.alt}" />
          <div class="box-slot-info">
            <strong>${p.name}</strong>
            <span>250g · ${p.grade}</span>
          </div>
          <button type="button" class="box-slot-remove" data-remove-slot="${idx}" aria-label="Remove ${p.name}">&times;</button>
        </div>
      `;
    })
    .join("");

  pickerEl.innerHTML = PRODUCTS.map(
    (p) => `
    <button type="button" class="picker-item" data-pick-box="${p.id}">
      <img src="${p.image}" alt="${p.alt}" />
      <div class="picker-item-meta">
        <span class="picker-item-name">${p.name}</span>
        <span class="picker-item-price">250g · ${p.grade}</span>
      </div>
      <span class="picker-plus">+</span>
    </button>
  `
  ).join("");

  const totalGrams = count * 250;
  const weightLabel = totalGrams >= 1000 ? "1kg total" : `${totalGrams}g total`;

  document.getElementById("boxProgressText").textContent = `${count} / 4 selected`;
  document.getElementById("boxWeightText").textContent = weightLabel;
  document.getElementById("boxAddBtn").disabled = count < 4;

  const note = document.getElementById("boxSavingsNote");
  if (count === 4) {
    note.innerHTML = `<strong>Assortment complete</strong> — Four 250g single-origin lots (1kg total) ready to add to your selection.`;
  } else {
    note.textContent = `Choose ${4 - count} more lot${4 - count === 1 ? "" : "s"} to complete your custom 1kg Tasting Box.`;
  }
}

function initCustomBox() {
  renderCustomBox();

  document.getElementById("tasting-box").addEventListener("click", (e) => {
    const pick = e.target.closest("[data-pick-box]");
    if (pick) {
      if (state.customBox.length >= 4) {
        showToast("Your Tasting Box is full. Remove a slot to swap.");
        return;
      }
      state.customBox.push(pick.dataset.pickBox);
      renderCustomBox();
      return;
    }

    const rem = e.target.closest("[data-remove-slot]");
    if (rem) {
      state.customBox.splice(Number(rem.dataset.removeSlot), 1);
      renderCustomBox();
    }
  });

  document.getElementById("boxClearBtn").addEventListener("click", () => {
    state.customBox = [];
    renderCustomBox();
  });

  document.getElementById("boxAddBtn").addEventListener("click", () => {
    if (state.customBox.length !== 4) return;
    const names = state.customBox.map((id) => PRODUCTS.find((p) => p.id === id).name);
    const firstImg = PRODUCTS.find((p) => p.id === state.customBox[0]).image;

    addSelectionEntry({
      key: `box-${state.customBox.slice().sort().join("-")}`,
      name: "Custom 4-Lot Tasting Box",
      weight: "1kg · 4 × 250g",
      sub: names.join(", "),
      qty: 1,
      image: firstImg,
    });

    state.customBox = [];
    renderCustomBox();
    openDrawer();
  });
}

/* =========================================================================
   Quick-View Modal (Price-Free)
   ========================================================================= */

function openQuickView(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  state.activeQuickView = p;
  state.qvWeight = "250g";
  state.qvQty = 1;

  document.getElementById("qvImg").src = p.image;
  document.getElementById("qvImg").alt = p.alt;
  document.getElementById("qvImg").style.objectPosition = p.imgPos || "center";
  document.getElementById("qvGrade").textContent = p.grade;
  document.getElementById("qvOrigin").textContent = p.origin;
  document.getElementById("qvTitle").textContent = p.name;
  document.getElementById("qvNotes").textContent = p.notes;
  document.getElementById("qvDesc").textContent = p.description;
  document.getElementById("qvQtyVal").textContent = "1";

  document.getElementById("qvMeters").innerHTML = Object.entries(p.meters)
    .map(
      ([label, val]) => `
      <div class="meter-row">
        <span><b>${label}</b><em>${val}/100</em></span>
        <div class="meter-track"><i style="width:${val}%"></i></div>
      </div>
    `
    )
    .join("");

  document.getElementById("qvMetaRow").innerHTML = `
    <span>Harvest: <strong>${p.harvest}</strong></span>
    <span>Prep: <strong>${p.roast}</strong></span>
  `;

  document.querySelectorAll("#qvWeights .weight-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.weight === "250g");
  });

  updateQuickViewButton();
  const modal = document.getElementById("quickViewModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function updateQuickViewButton() {
  if (!state.activeQuickView) return;
  document.getElementById("qvAddBtn").textContent = `Add ${state.qvQty} × ${state.qvWeight} to Selection`;
}

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function initQuickView() {
  const modal = document.getElementById("quickViewModal");
  document.getElementById("qvCloseBtn").addEventListener("click", closeQuickView);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeQuickView();
  });

  document.querySelectorAll("#qvWeights .weight-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#qvWeights .weight-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      state.qvWeight = pill.dataset.weight;
      updateQuickViewButton();
    });
  });

  document.getElementById("qvQtyMinus").addEventListener("click", () => {
    if (state.qvQty > 1) {
      state.qvQty -= 1;
      document.getElementById("qvQtyVal").textContent = String(state.qvQty);
      updateQuickViewButton();
    }
  });

  document.getElementById("qvQtyPlus").addEventListener("click", () => {
    if (state.qvQty < 24) {
      state.qvQty += 1;
      document.getElementById("qvQtyVal").textContent = String(state.qvQty);
      updateQuickViewButton();
    }
  });

  document.getElementById("qvAddBtn").addEventListener("click", () => {
    const p = state.activeQuickView;
    if (!p) return;
    addSelectionEntry({
      key: `${p.id}-${state.qvWeight}`,
      name: p.name,
      weight: state.qvWeight,
      sub: p.grade,
      qty: state.qvQty,
      image: p.image,
    });
    closeQuickView();
    openDrawer();
  });
}

/* =========================================================================
   Slide-Out Selection / Inquiry Drawer
   ========================================================================= */

function addSelectionEntry(entry) {
  const existing = state.selection.find((item) => item.key === entry.key);
  if (existing) {
    existing.qty += entry.qty;
  } else {
    state.selection.push(entry);
  }
  saveSelection();
  renderDrawer();
  showToast(`Added ${entry.name} (${entry.weight}) to your selection`);
}

function renderDrawer() {
  const totalQty = state.selection.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById("bagCount").textContent = String(totalQty);
  document.getElementById("bagSubCount").textContent = `${totalQty} pack${totalQty === 1 ? "" : "s"} selected`;
  document.getElementById("bagTotalPacks").textContent = String(totalQty);
  document.getElementById("checkoutBtn").disabled = totalQty === 0;

  document.getElementById("shippingText").textContent =
    totalQty > 0
      ? "Ready to share with GOOD GRADE for availability and dispatch."
      : "Add lots below to prepare a tasting or wholesale inquiry.";

  const container = document.getElementById("bagItems");
  if (state.selection.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <p>Your selection is empty.</p>
        <span>Explore our single-origin lots to curate your inquiry.</span>
      </div>
    `;
    return;
  }

  container.innerHTML = state.selection
    .map(
      (item, idx) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="bag-item-info">
          <div class="bag-item-title">${item.name}</div>
          <div class="bag-item-sub">${item.weight} · ${item.sub}</div>
          <div class="bag-item-bottom">
            <div class="bag-qty-ctrl">
              <button type="button" data-bag-dec="${idx}" aria-label="Decrease">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-bag-inc="${idx}" aria-label="Increase">+</button>
            </div>
            <button type="button" class="bag-remove" data-bag-rem="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openDrawer() {
  const backdrop = document.getElementById("bagBackdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeDrawer() {
  const backdrop = document.getElementById("bagBackdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function initDrawer() {
  renderDrawer();
  document.getElementById("bagToggleBtn").addEventListener("click", openDrawer);
  document.getElementById("bagCloseBtn").addEventListener("click", closeDrawer);
  const backdrop = document.getElementById("bagBackdrop");
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDrawer();
  });

  document.getElementById("bagItems").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-bag-inc]");
    const dec = e.target.closest("[data-bag-dec]");
    const rem = e.target.closest("[data-bag-rem]");
    if (inc) {
      state.selection[Number(inc.dataset.bagInc)].qty += 1;
    } else if (dec) {
      const i = Number(dec.dataset.bagDec);
      state.selection[i].qty -= 1;
      if (state.selection[i].qty <= 0) state.selection.splice(i, 1);
    } else if (rem) {
      state.selection.splice(Number(rem.dataset.bagRem), 1);
    } else {
      return;
    }
    saveSelection();
    renderDrawer();
  });

  // Inquiry Modal
  const coModal = document.getElementById("checkoutModal");
  const formWrap = document.getElementById("inquiryFormWrap");
  const doneWrap = document.getElementById("inquiryDoneWrap");

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    const totalQty = state.selection.reduce((s, i) => s + i.qty, 0);
    document.getElementById("checkoutSummaryText").textContent =
      `You have selected ${totalQty} pack${totalQty === 1 ? "" : "s"}. Leave your details to request availability and dispatch information.`;
    formWrap.style.display = "block";
    doneWrap.style.display = "none";
    closeDrawer();
    coModal.classList.add("open");
    coModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  });

  document.getElementById("inquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName").value.trim();
    const email = document.getElementById("inqEmail").value.trim();
    const phone = document.getElementById("inqPhone").value.trim();
    const summaryLines = state.selection.map((i) => `- ${i.name} (${i.weight}) × ${i.qty}`).join("\n");
    const mailBody = `Hello GOOD GRADE,\n\nI would like to inquire about the following selection:\n\n${summaryLines}\n\nName: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ""}`;
    document.getElementById("inquiryMailtoLink").href =
      `mailto:hello@goodgrade.com?subject=${encodeURIComponent("GOOD GRADE — Selection Inquiry")}&body=${encodeURIComponent(mailBody)}`;
    document.getElementById("inquiryDoneText").textContent =
      `Your inquiry for ${name} is ready. Click below to send it directly through your email app to hello@goodgrade.com.`;
    formWrap.style.display = "none";
    doneWrap.style.display = "block";
    document.getElementById("inquiryForm").reset();
  });

  const closeCo = () => {
    coModal.classList.remove("open");
    coModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };
  document.getElementById("checkoutCloseBtn").addEventListener("click", closeCo);
  document.getElementById("checkoutDoneBtn").addEventListener("click", closeCo);
  coModal.addEventListener("click", (e) => {
    if (e.target === coModal) closeCo();
  });
}

/* =========================================================================
   Search Overlay & Newsletter
   ========================================================================= */

function initSearch() {
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");

  const renderHits = (q) => {
    const query = q.trim().toLowerCase();
    const list = query
      ? PRODUCTS.filter((p) =>
          `${p.name} ${p.grade} ${p.origin} ${p.notes} ${p.description}`.toLowerCase().includes(query)
        )
      : PRODUCTS.slice(0, 6);

    if (list.length === 0) {
      results.innerHTML = `<p style="color:#65584b;grid-column:1/-1;">No lots matched “${q}”.</p>`;
      return;
    }

    results.innerHTML = list
      .map(
        (p) => `
        <button type="button" class="search-hit" data-search-inspect="${p.id}">
          <img src="${p.image}" alt="${p.alt}" />
          <div>
            <div class="search-hit-title">${p.name}</div>
            <div class="search-hit-meta">${p.grade} · ${p.harvest}</div>
          </div>
        </button>
      `
      )
      .join("");
  };

  const openSearch = () => {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    renderHits("");
    setTimeout(() => input.focus(), 120);
  };

  const closeSearch = () => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  };

  document.getElementById("searchToggleBtn").addEventListener("click", openSearch);
  document.getElementById("searchCloseBtn").addEventListener("click", closeSearch);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeSearch();
  });
  input.addEventListener("input", () => renderHits(input.value));
  results.addEventListener("click", (e) => {
    const hit = e.target.closest("[data-search-inspect]");
    if (!hit) return;
    closeSearch();
    openQuickView(hit.dataset.searchInspect);
  });
}

function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const email = document.getElementById("newsletterEmail");
  const fb = document.getElementById("newsletterFeedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    fb.textContent = `Welcome to GOOD GRADE — ${email.value.trim()} is on the first-harvest list.`;
    email.value = "";
  });
}

/* =========================================================================
   Global Click Delegation & Keyboard Handling
   ========================================================================= */

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-id]");
  if (addBtn) {
    const p = PRODUCTS.find((x) => x.id === addBtn.dataset.addId);
    if (p) {
      addSelectionEntry({
        key: `${p.id}-250g`,
        name: p.name,
        weight: "250g",
        sub: p.grade,
        qty: 1,
        image: p.image,
      });
    }
    return;
  }

  const inspect = e.target.closest("[data-inspect]");
  if (inspect) {
    openQuickView(inspect.dataset.inspect);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeQuickView();
    closeDrawer();
    document.getElementById("searchOverlay").classList.remove("open");
    document.getElementById("checkoutModal").classList.remove("open");
    document.getElementById("mobileNav").classList.remove("open");
    document.body.classList.remove("no-scroll");
  }
});

/* Boot */
initChrome();
renderProducts();
initFilters();
initPillars();
initCustomBox();
initQuickView();
initDrawer();
initSearch();
initNewsletter();
