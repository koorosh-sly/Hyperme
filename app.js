<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XQC6T5L1RC"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XQC6T5L1RC');
  </script>

  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
  <meta http-equiv="Pragma" content="no-cache">
  <meta http-equiv="Expires" content="0">

  <title>جشنواره یلدای هایپرمی - شعبه مهران</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
  <link rel="stylesheet" href="style.css?v=10">
</head>
<body>

  <!-- هدر صفحه شعبه مهران -->
  <header class="site-header">
    <div class="brand-logo-container">
      <img src="logo.png" alt="لوگوی هایپرمی شعبه مهران" class="site-logo">
    </div>

    <div class="festival-title">
      <span class="festival-branch">شعبه مهران (کرج)</span>
      <span class="festival-slogan">اینجا به جای همه جا</span>
      <span class="festival-main blinking-text">جشنواره یلدای هایپرمی</span>
      <span style="font-size: 1.15rem; font-weight: 800; color: #fff; margin-top: 4px;">۴۰ شب، ۴۰۰ برنده</span>
      <span style="font-size: 0.95rem; font-weight: 700; color: #ffe4e6;">۸ آذر تا ۱۸ دی</span>
    </div>

    <!-- ساعت‌شمار پایان جشنواره -->
    <div class="countdown-container">
      <span class="countdown-title">⏳ فرصت باقی‌مانده تا پایان جشنواره یلدا:</span>

      <div class="countdown">
        <div class="time-box">
          <span class="time-value" id="days">۰۰</span>
          <span class="time-label">روز</span>
        </div>

        <span class="time-separator">:</span>

        <div class="time-box">
          <span class="time-value" id="hours">۰۰</span>
          <span class="time-label">ساعت</span>
        </div>

        <span class="time-separator">:</span>

        <div class="time-box">
          <span class="time-value" id="minutes">۰۰</span>
          <span class="time-label">دقیقه</span>
        </div>

        <span class="time-separator">:</span>

        <div class="time-box">
          <span class="time-value" id="seconds">۰۰</span>
          <span class="time-label">ثانیه</span>
        </div>
      </div>
    </div>
  </header>

  <!-- دکمه بازگشت به شعبه اکباتان -->
  <div class="branch-back-bar">
    <a href="index.html" class="branch-back-btn">← بازگشت به شعبه اکباتان</a>
  </div>

  <!-- لیست ۱۰ کالای منتخب شعبه مهران -->
  <main id="mehran-products-grid" class="products-grid">

    <!-- ۱ -->
    <article class="product-card" onclick="openMehranModal(1)">
      <div class="discount-badge discount--mega">🔥 ٪۴۰ تخفیف ویژه</div>
      <p class="product-name">پنیر پیتزا موزارلا ۱ کیلوگرمی جلفا</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۲ -->
    <article class="product-card" onclick="openMehranModal(2)">
      <div class="discount-badge discount--hot">🔥 ٪۳۲ تخفیف ویژه</div>
      <p class="product-name">کوردن بلو ۴۰۰ گرمی ۲۰۲</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۳ -->
    <article class="product-card" onclick="openMehranModal(3)">
      <div class="discount-badge">٪۲۲ تخفیف ویژه</div>
      <p class="product-name">ماست دبه سبو پرچرب ۱۸۰۰ گرمی هراز</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۴ -->
    <article class="product-card" onclick="openMehranModal(4)">
      <div class="discount-badge discount--hot">🔥 ٪۳۵ تخفیف ویژه</div>
      <p class="product-name">مایع دستشویی ۳۶۰۰ گرمی لطیفه</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۵ -->
    <article class="product-card" onclick="openMehranModal(5)">
      <div class="discount-badge discount--hot">🔥 ٪۳۰ تخفیف ویژه</div>
      <p class="product-name">شامپو آرگان ۲۰۰ گرمی ایروکس</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۶ -->
    <article class="product-card" onclick="openMehranModal(6)">
      <div class="discount-badge discount--hot">🔥 ٪۳۰ تخفیف ویژه</div>
      <p class="product-name">مربای توت‌فرنگی ۵۷۰ گرمی شانا</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۷ -->
    <article class="product-card" onclick="openMehranModal(7)">
      <div class="discount-badge discount--mega">🔥 ٪۵۲ تخفیف ویژه</div>
      <p class="product-name">چای ایرانی ساده و عطری ۴۵۰ گرمی گروس</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۸ -->
    <article class="product-card" onclick="openMehranModal(8)">
      <div class="discount-badge">٪۲۵ تخفیف ویژه</div>
      <p class="product-name">پودر قهوه فوری گلد ۱۰۰ گرمی مولتی‌کافه</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۹ -->
    <article class="product-card" onclick="openMehranModal(9)">
      <div class="discount-badge discount--mega">🔥 ٪۵۰ تخفیف ویژه</div>
      <p class="product-name">روغن مخصوص سرخ‌کردنی آفتابگردان، زیتون و ذرت ۱۵۰۰ میلی‌لیتری وجین سبز</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

    <!-- ۱۰ -->
    <article class="product-card" onclick="openMehranModal(10)">
      <div class="discount-badge discount--mega">🔥 ٪۵۰ تخفیف ویژه</div>
      <p class="product-name">روغن سرخ‌کردنی آماج</p>
      <span class="product-detail">کالای جشنواره یلدای هایپرمی - شعبه مهران</span>
      <span class="card-hint">🔍 برای مشاهده قیمت و سود لمس کنید</span>
    </article>

  </main>

  <!-- فوتر -->
  <footer class="site-footer">
    <div class="blinking-text-2" style="font-size: 1.15rem; line-height: 1.8; font-weight: 800; background: rgba(255,255,255,0.85); padding: 14px 20px; border-radius: 16px; display: inline-block; box-shadow: 0 4px 15px rgba(0,0,0,0.06); border: 2px dashed #e6123d;">
      🎁 هر ۱ میلیون تومان خرید کالای منتخب = یک امتیاز قرعه‌کشی
    </div>
  </footer>

  <!-- پنجره پاپ‌آپ قیمت و سود -->
  <div id="priceModal" class="price-modal-backdrop" onclick="handleBackdropClick(event)">
    <div class="price-modal-card">
      <button class="modal-close-btn" onclick="closePriceModal()" aria-label="بستن">✕</button>

      <div style="margin-bottom: 16px; padding-left: 20px;">
        <h3 id="modalProductTitle" style="color: #1e293b; font-size: 1.05rem; line-height: 1.4; font-weight: 800;">-</h3>
      </div>

      <div id="priceModalBody"></div>

      <button class="modal-btn-confirm" onclick="closePriceModal()">متوجه شدم</button>
    </div>
  </div>

  <script src="app.js?v=11"></script>
</body>
</html>
