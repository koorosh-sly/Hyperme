// کالاهای جشنواره یلدا - شعبه اکباتان (مبالغ به تومان)
const productsData = {
    1: {
        title: "پنیر موزارلا ۱۰۰۰ گرمی جلفا",
        oldPrice: 1614000,
        festPrice: 968400,
        profit: 645600
    },
    2: {
        title: "توپک پنیری ۱۰۰۰ گرمی ۲۰۲",
        oldPrice: 916600,
        festPrice: 531628,
        profit: 384972
    },
    3: {
        title: "دوغ لار گازدار ۱ لیتری هراز",
        oldPrice: 110000,
        festPrice: 85800,
        profit: 24200
    },
    4: {
        title: "شکر پنیر هل‌دار ۵۰۰ گرمی گلیران",
        oldPrice: 380000,
        festPrice: 220400,
        profit: 159600
    },
    5: {
        title: "چای ارل‌گری معطری ۵۰۰ گرمی شهرزاد",
        oldPrice: 1449900,
        festPrice: 1159920,
        profit: 289980
    },
    6: {
        title: "چای ایرانی عطری ۴۵۰ گرمی گروس",
        oldPrice: 790000,
        festPrice: 379200,
        profit: 410800
    },
    7: {
        title: "روغن مخصوص سرخ‌کردنی آفتابگردان، زیتون و ذرت ۱۵۰۰ میلی‌لیتری وجین سبز",
        oldPrice: 1698000,
        festPrice: 849000,
        profit: 849000
    },
    8: {
        title: "مایع لباسشویی حاوی سرکه، ۲۵۰۰ گرمی دوسی",
        oldPrice: 749500,
        festPrice: 509660,
        profit: 239840
    },
    9: {
        title: "مایع غلیظ سفیدکننده رایحه کاج، ۵۰۰ گرمی دامستوس",
        oldPrice: 179400,
        festPrice: 129168,
        profit: 50232
    },
    10: {
        title: "شامپو حجم‌دهنده حاوی کراتین، ۳۰۰ گرمی هرباسنس",
        oldPrice: 299000,
        festPrice: 203320,
        profit: 95680
    }
};


// داده‌های نهایی ۱۰ کالای جشنواره یلدا - شعبه مهران (بر مبنای واحد تومان)
const mehranProductsData = {
    1: {
        title: "پنیر پیتزا موزارلا ۱ کیلوگرمی جلفا",
        oldPrice: 1611400,
        festPrice: 968400,
        profit: 643000
    },
    2: {
        title: "کوردن بلو ۴۰۰ گرمی ۲۰۲",
        oldPrice: 497400,
        festPrice: 338232,
        profit: 159168
    },
    3: {
        title: "ماست دبه سبو پرچرب ۱۸۰۰ گرمی هراز",
        oldPrice: 438000,
        festPrice: 341640,
        profit: 96360
    },
    4: {
        title: "مایع دستشویی ۳۶۰۰ گرمی لطیفه",
        oldPrice: 955500,
        festPrice: 621075,
        profit: 334425
    },
    5: {
        title: "شامپو آرگان ۲۰۰ گرمی ایروکس",
        oldPrice: 419300,
        festPrice: 293510,
        profit: 125790
    },
    6: {
        title: "مربای توت‌فرنگی ۵۷۰ گرمی شانا",
        oldPrice: 450000,
        festPrice: 315000,
        profit: 135000
    },
    7: {
        title: "چای ایرانی ساده و عطری ۴۵۰ گرمی گروس",
        oldPrice: 790000,
        festPrice: 379200,
        profit: 410800
    },
    8: {
        title: "پودر قهوه فوری گلد ۱۰۰ گرمی مولتی‌کافه",
        oldPrice: 1390000,
        festPrice: 1042500,
        profit: 347500
    },
    9: {
        title: "روغن مخصوص سرخ‌کردنی آفتابگردان، زیتون و ذرت ۱۵۰۰ میلی‌لیتری وجین سبز",
        oldPrice: 1698000,
        festPrice: 849000,
        profit: 849000
    },
    10: {
        title: "روغن سرخ‌کردنی آماج",
        oldPrice: 2158800,
        festPrice: 1079400,
        profit: 1079400
    }
};

// تبدیل ارقام به فارسی
function toPersianDigits(num) {
    const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.toString().replace(/\d/g, x => farsiDigits[x]);
}

// فرمت سه‌رقمی قیمت‌ها
function formatPriceFa(num) {
    return toPersianDigits(num.toLocaleString('en-US'));
}

// رندر مشترک مودال قیمت و سود
function renderModalData(data) {
    if (!data) return;

    const modalTitle = document.getElementById('modalProductTitle');
    const modalBody = document.getElementById('priceModalBody');
    const modal = document.getElementById('priceModal');

    if (modalTitle && modalBody && modal) {
        modalTitle.innerText = data.title;
        modalBody.innerHTML = `
            <div style="text-align: right; line-height: 2; font-size: 1.05rem;">
                <p class="modal-price-row">
                    <span class="label"><strong>قیمت مصرف‌کننده:</strong></span>
                    <span class="old-price-val">${formatPriceFa(data.oldPrice)} تومان</span>
                </p>
                <p class="modal-price-row">
                    <span class="label"><strong>قیمت هایپرمی:</strong></span>
                    <span class="fest-price-val">${formatPriceFa(data.festPrice)} تومان</span>
                </p>
                <div class="modal-profit-box">
                    <span class="profit-label">🎉 سود شما:</span>
                    <span class="profit-val">${formatPriceFa(data.profit)} تومان</span>
                </div>
            </div>
        `;
        modal.classList.add('active');
    }
}

// باز کردن مودال شعبه اکباتان
window.openPriceModal = function(id) {
    renderModalData(productsData[id]);
};

// باز کردن مودال شعبه مهران
window.openMehranModal = function(id) {
    renderModalData(mehranProductsData[id]);
};

// بستن مودال
window.closePriceModal = function() {
    const modal = document.getElementById('priceModal');
    if (modal) {
        modal.classList.remove('active');
    }
};

// بستن مودال با کلیک روی پس‌زمینه
window.handleBackdropClick = function(event) {
    const modal = document.getElementById('priceModal');
    if (event.target === modal) {
        window.closePriceModal();
    }
};

// منطق ساعت‌شمار معکوس تا پایان ۱۸ دی ۱۴۰۵
const festivalEndDate = new Date("2027-01-08T23:59:59").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = festivalEndDate - now;

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (distance <= 0) {
        const countdownBox = document.querySelector(".countdown-container");
        if (countdownBox) {
            countdownBox.innerHTML = "<div class='expired-msg'>جشنواره یلدا به پایان رسید</div>";
        }
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.innerText = toPersianDigits(String(days).padStart(2, '0'));
    if (hoursEl) hoursEl.innerText = toPersianDigits(String(hours).padStart(2, '0'));
    if (minutesEl) minutesEl.innerText = toPersianDigits(String(minutes).padStart(2, '0'));
    if (secondsEl) secondsEl.innerText = toPersianDigits(String(seconds).padStart(2, '0'));
}

setInterval(updateCountdown, 1000);
updateCountdown();
