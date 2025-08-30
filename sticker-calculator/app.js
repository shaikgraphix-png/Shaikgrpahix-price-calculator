(function () {
  "use strict";

  const el = (id) => document.getElementById(id);
  const lengthInput = el("length");
  const widthInput = el("width");
  const spacingInput = el("spacing");
  const quantityInput = el("quantity");
  const dimUnitMmBtn = el("dimUnitMm");
  const dimUnitInBtn = el("dimUnitIn");
  const labelLenUnit = el("labelLenUnit");
  const labelWidUnit = el("labelWidUnit");
  const paperFormatSelect = el("paperFormat");
  const rPerSheet = el("rPerSheet");
  const rPerRow = el("rPerRow");
  const rRows = el("rRows");
  const rSheets = el("rSheets");
  const rCost = el("rCost");
  const rDesign = el("rDesign");
  const rGrand = el("rGrand");
  const cSheets = el("cSheets");
  const cPricePerSheet = el("cPricePerSheet");
  const cPerSticker = el("cPerSticker");
  const calculateBtn = el("calculate");
  const designYes = el("designYes");
  const designNo = el("designNo");
  const designYesBtn = document.getElementById("designYesBtn");
  const designNoBtn = document.getElementById("designNoBtn");
  const pricingFirst = el("pricingFirst");
  const pricingAdditional = el("pricingAdditional");
  const productDesc = el("productDesc");
  const productHighlights = el("productHighlights");
  const layoutPreview = null;
  const orderSection = el("orderSection");
  const placeOrderBtn = el("placeOrderBtn");

  // state
  let dimUnit = "mm"; // mm | in

  function mmToIn(mm) { return mm / 25.4; }
  function inToMm(inches) { return inches * 25.4; }

  function round2(n) { return Math.round(n * 100) / 100; }

  function syncUnitLabels() {
    labelLenUnit.textContent = dimUnit;
    labelWidUnit.textContent = dimUnit;
  }

  function convertFieldUnit(input, fromUnit, toUnit) {
    if (input.value === "") return;
    const val = parseFloat(input.value);
    if (Number.isNaN(val)) return;
    let converted = val;
    if (toUnit === "in" && fromUnit === "mm") converted = mmToIn(val);
    if (toUnit === "mm" && fromUnit === "in") converted = inToMm(val);
    input.value = String(round2(converted));
  }

  dimUnitMmBtn.addEventListener("click", () => {
    if (dimUnit === "mm") return;
    convertFieldUnit(lengthInput, dimUnit, "mm");
    convertFieldUnit(widthInput, dimUnit, "mm");
    dimUnit = "mm";
    dimUnitMmBtn.classList.add("active");
    dimUnitInBtn.classList.remove("active");
    syncUnitLabels();
  });
  dimUnitInBtn.addEventListener("click", () => {
    if (dimUnit === "in") return;
    convertFieldUnit(lengthInput, dimUnit, "in");
    convertFieldUnit(widthInput, dimUnit, "in");
    dimUnit = "in";
    dimUnitInBtn.classList.add("active");
    dimUnitMmBtn.classList.remove("active");
    syncUnitLabels();
  });


  function parseFormat() {
    try { return JSON.parse(paperFormatSelect.value); } catch { return null; }
  }

  function ensureMm(value, u) { return u === "mm" ? value : inToMm(value); }

  function compute() {
    const lengthVal = parseFloat(lengthInput.value);
    const widthVal = parseFloat(widthInput.value);
    const spacingVal = 2; // Fixed 2mm spacing
    const qtyVal = parseInt(quantityInput.value, 10);
    const format = parseFormat();

    if (!format || Number.isNaN(lengthVal) || Number.isNaN(widthVal) || Number.isNaN(qtyVal) || qtyVal <= 0) {
      rPerSheet.textContent = "-";
      rSheets.textContent = "-";
      rCost.textContent = "-";
      return;
    }

    // Normalize to mm for calculations
    const stickerLenMm = ensureMm(lengthVal, dimUnit);
    const stickerWidMm = ensureMm(widthVal, dimUnit);
    const spacingMm = 2; // Fixed 2mm spacing

    const sheetW = format.sheetWmm; // width in mm
    const sheetH = format.sheetHmm; // height in mm

    // Effective footprint per sticker including spacing (between stickers)
    const pitchX = Math.max(0, stickerWidMm + spacingMm);
    const pitchY = Math.max(0, stickerLenMm + spacingMm);

    // Try both orientations and pick max fit
    const fit1x = Math.floor(sheetW / pitchX);
    const fit1y = Math.floor(sheetH / pitchY);
    const count1 = Math.max(0, fit1x) * Math.max(0, fit1y);

    const fit2x = Math.floor(sheetW / pitchY);
    const fit2y = Math.floor(sheetH / pitchX);
    const count2 = Math.max(0, fit2x) * Math.max(0, fit2y);

    const usingAlt = count2 > count1;
    const perRow = usingAlt ? fit2x : fit1x;
    const numRows = usingAlt ? fit2y : fit1y;
    const perSheet = Math.max(count1, count2);

    if (perSheet <= 0) {
      rPerSheet.textContent = "0";
      rSheets.textContent = "0";
      rCost.textContent = "Rs 0";
      return;
    }

    const totalSheets = Math.ceil(qtyVal / perSheet);

    const firstPrice = format.first;
    const additionalPrice = format.additional;
    const totalCost = totalSheets <= 0 ? 0 : firstPrice + Math.max(0, totalSheets - 1) * additionalPrice;

    rPerSheet.textContent = String(perSheet);
    if (rPerRow) rPerRow.textContent = String(perRow);
    if (rRows) rRows.textContent = String(numRows);
    rSheets.textContent = String(totalSheets);
    rCost.textContent = `Rs ${totalCost}`;

    // Grand total (no design fee)
    rGrand.textContent = `Rs ${totalCost}`;

    // Update pricing labels
    pricingFirst.textContent = `Rs ${firstPrice}`;
    pricingAdditional.textContent = `Rs ${additionalPrice}`;

    // Cost breakdown
    if (cSheets) cSheets.textContent = String(totalSheets);
    if (cPricePerSheet) {
      const avgPrice = totalSheets > 0 ? (firstPrice + Math.max(0, totalSheets - 1) * additionalPrice) / totalSheets : 0;
      cPricePerSheet.textContent = `Rs ${avgPrice.toFixed(2)} (avg)`;
    }
    if (cPerSticker) {
      const producedStickers = perSheet * totalSheets;
      const costPerSticker = producedStickers > 0 ? totalCost / producedStickers : 0;
      cPerSticker.textContent = `Rs ${costPerSticker.toFixed(4)}`;
    }

    // Show order button if calculation is valid
    if (totalCost > 0 && orderSection && placeOrderBtn) {
      orderSection.style.display = 'block';
    } else if (orderSection) {
      orderSection.style.display = 'none';
    }

    // preview removed
  }

  calculateBtn.addEventListener("click", compute);
  designYes.addEventListener("change", compute);
  designNo.addEventListener("change", compute);
  if (designYesBtn && designNoBtn) {
    designYesBtn.addEventListener("click", () => { designYes.checked = true; designNo.checked = false; designYesBtn.classList.add("active"); designNoBtn.classList.remove("active"); compute(); });
    designNoBtn.addEventListener("click", () => { designNo.checked = true; designYes.checked = false; designNoBtn.classList.add("active"); designYesBtn.classList.remove("active"); compute(); });
  }
  paperFormatSelect.addEventListener("change", () => {
    // Update pricing labels & product details on selection change
    const valueText = paperFormatSelect.options[paperFormatSelect.selectedIndex].text.toLowerCase();
    const fmt = parseFormat();
    if (fmt) {
      pricingFirst.textContent = `Rs ${fmt.first}`;
      pricingAdditional.textContent = `Rs ${fmt.additional}`;
    }

    const content = getProductContent(valueText);
    productDesc.textContent = content.description;
    productHighlights.innerHTML = content.highlights.map(h => `<li>${h}</li>`).join("");

    compute();
  });

  function getProductContent(valueText) {
    if (valueText.includes("artsticker")) {
      return {
        description: "Our 13 x 19 inch matte lamination sticker sheets with digital print are made for those who want a sleek, non-glossy look. Print anything from logos and illustrations to text and icons in any size, shape, or style. We precision-cut each design so it’s ready to peel and stick whenever you like.",
        highlights: [
          "Smooth Matte Finish – No glare, just style",
          "High-Quality Digital Print – Crisp, vibrant, and detailed",
          "Any Design. Any Shape. Any Size.",
          "Durable & Scratch-Resistant",
          "Peel & Stick Anywhere – Bottles, boxes, laptops, packaging, and more",
          "Professional Look – Perfect for branding, product labels, and creatives",
          "Just peel, stick, and stand out."
        ]
      };
    }
    if (valueText.includes("transparent")) {
      return {
        description: "Our 13 x 19 inch transparent sticker sheets with digital print are made for those who want a clean, crystal-clear look. Print anything from logos and illustrations to text and icons in any size, shape, or style. We precision-cut each design so it’s ready to peel and stick whenever you like.",
        highlights: [
          "Crystal-Clear Finish – Seamless, modern, and professional",
          "High-Quality Digital Print – Sharp, vibrant, and detailed",
          "Any Design. Any Shape. Any Size.",
          "Water-Resistant & Durable",
          "Peel & Stick Anywhere – Bottles, glass, envelopes, gadgets, packaging, and more",
          "Professional Look – Perfect for branding, events, gifts, and creatives",
          "Just peel, stick, and shine."
        ]
      };
    }
    // synthetic
    return {
      description: "Our 13 x 19 inch synthetic sticker sheets with matte lamination and digital print are built for strength and durability. With a strong adhesive and tear-resistant material, they’re perfect for both indoor and outdoor use. Whether it’s caution signs, product labels, or bold branding, these sheets are designed to handle it all. Each design is precision-cut, ready to peel and stick wherever you need.",
      highlights: [
        "Smooth Matte Finish – No glare, just grip",
        "High-Quality Digital Print – Crisp, bold, and detailed",
        "Any Design. Any Shape. Any Size.",
        "Tear-Resistant & Waterproof – Made to last indoors and outdoors",
        "Peel & Stick Anywhere – Machines, tools, packaging, glass, and more",
        "Professional Look – Ideal for industrial use, caution labels, or business branding",
        "Just peel, stick, and stay strong."
      ]
    };
  }

  // Initialize
  syncUnitLabels();
  // initialize product card with default selection
  (function initProduct() {
    const valueText = paperFormatSelect.options[paperFormatSelect.selectedIndex].text.toLowerCase();
    const fmt = parseFormat();
    if (fmt) {
      pricingFirst.textContent = `Rs ${fmt.first}`;
      pricingAdditional.textContent = `Rs ${fmt.additional}`;
    }
    const content = getProductContent(valueText);
    productDesc.textContent = content.description;
    productHighlights.innerHTML = content.highlights.map(h => `<li>${h}</li>`).join("");
  })();

  // Order button functionality
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', function() {
      const quantity = quantityInput.value;
      const totalCost = rCost.textContent;
      const grandTotal = rGrand.textContent;
      
      // Get sticker details for order
      const length = lengthInput.value;
      const width = widthInput.value;
      const spacing = '2mm'; // Fixed 2mm spacing
      const dimUnitText = dimUnit === 'mm' ? 'mm' : 'inches';
      
      // Build order details
      const orderDetails = {
        productType: 'Stickers',
        quantity: quantity,
        dimensions: `${length} × ${width} ${dimUnitText}`,
        spacing: spacing,
        totalCost: totalCost,
        grandTotal: grandTotal
      };
      
      // Redirect to order form
      const params = new URLSearchParams({
        productType: orderDetails.productType,
        quantity: orderDetails.quantity,
        dimensions: orderDetails.dimensions,
        spacing: orderDetails.spacing,
        totalCost: orderDetails.totalCost,
        grandTotal: orderDetails.grandTotal
      });
      
      window.location.href = `order-form.html?${params.toString()}`;
    });
  }

  // preview removed
})();


