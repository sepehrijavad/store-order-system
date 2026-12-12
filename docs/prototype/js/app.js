/* نمونه اولیه رابط — فقط رفتار رابط (بدون منطق کسب‌وکار و بدون اتصال به پایگاه داده) */
(function () {
  "use strict";

  // علامت‌گذاری صفحه فعلی در منو
  var page = document.body.getAttribute("data-page");
  document.querySelectorAll("[data-nav]").forEach(function (a) {
    if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
  });

  // ---------- صفحه ۱: محصولات ----------
  var productForm = document.getElementById("product-form");
  if (productForm) {
    productForm.addEventListener("submit", function (e) {
      e.preventDefault();
      document.getElementById("product-note").textContent =
        "در نمونه اولیه محصول ذخیره نمی‌شود؛ فقط ظاهر فرم نمایش داده شده است.";
    });
  }

  // ---------- صفحه ۲: ثبت سفارش ----------
  var itemsBody = document.getElementById("items-body");
  if (itemsBody) {
    var tpl = document.getElementById("row-tpl");
    var addBtn = document.getElementById("add-row");

    var refreshRemoveButtons = function () {
      var buttons = itemsBody.querySelectorAll(".remove-row");
      buttons.forEach(function (b) { b.disabled = buttons.length === 1; });
    };

    addBtn.addEventListener("click", function () {
      itemsBody.appendChild(tpl.content.cloneNode(true));
      refreshRemoveButtons();
    });

    itemsBody.addEventListener("click", function (e) {
      var btn = e.target.closest(".remove-row");
      if (!btn || btn.disabled) return;
      btn.closest("tr").remove();
      refreshRemoveButtons();
    });

    // نمایش قیمت و موجودی محصول انتخاب‌شده (فقط جست‌وجوی داده نمایشی)
    itemsBody.addEventListener("change", function (e) {
      var sel = e.target.closest("select.pick");
      if (!sel) return;
      var opt = sel.options[sel.selectedIndex];
      var row = sel.closest("tr");
      row.querySelector(".cell-price").textContent = opt.getAttribute("data-price") || "—";
      row.querySelector(".cell-stock").textContent = opt.getAttribute("data-stock") || "—";
    });
    refreshRemoveButtons();
  }

  // ---------- صفحه ۳: نتیجه سفارش و لغو ----------
  if (page === "order-result") {
    var allowed = ["success", "insufficient", "cancelled", "duplicate"];
    var state = new URLSearchParams(window.location.search).get("state");
    if (allowed.indexOf(state) === -1) state = "success";
    document.body.setAttribute("data-state", state);

    document.querySelectorAll("[data-show]").forEach(function (el) {
      var states = el.getAttribute("data-show").split(" ");
      el.hidden = states.indexOf(state) === -1;
    });
    document.querySelectorAll(".demo-bar a").forEach(function (a) {
      if (a.getAttribute("data-state") === state) a.setAttribute("aria-current", "true");
    });

    // تأیید لغو (گام «درخواست تأیید لغو» در نمودار فعالیت)
    var dlg = document.getElementById("cancel-dialog");
    var openBtn = document.getElementById("cancel-open");
    if (dlg && openBtn && typeof dlg.showModal === "function") {
      openBtn.addEventListener("click", function () { dlg.showModal(); });
      document.getElementById("cancel-no").addEventListener("click", function () { dlg.close(); });
    }
  }
})();
