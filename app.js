// داده‌های نهایی ۱۰ کالای جشنواره یلدا - شعبه اکباتان (بر مبنای واحد تومان)
const productsData = {
    1: { title: "پنیر تاپینگ ۱۰۰۰ گرمی جلفا", oldPrice: 1415000, festPrice: 849000, profit: 566000 },
    2: { title: "پنیر پیتزا رنده شده ۲۰۰۰ گرمی تانیس", oldPrice: 2134690, festPrice: 1280814, profit: 853876 },
    3: { title: "ناگت مرغ پاکت ۱۰۰۰ گرمی ۲۰۲", oldPrice: 859200, festPrice: 498336, profit: 360864 },
    4: { title: "آب گازدار لیمویی ال زاگو", oldPrice: 89000, festPrice: 57850, profit: 31150 },
    5: { title: "روغن مایع ذرت ۱۳۵۰ گرمی توسکا لایت", oldPrice: 2175000, festPrice: 1087500, profit: 1087500 },
    6: { title: "روغن ترکیبی ذرت ۱.۵ لیتر سایلنترو", oldPrice: 2095000, festPrice: 1257000, profit: 838000 },
    7: { title: "چای ایرانی ۴۵۰ گرمی عطری گروس", oldPrice: 790000, festPrice: 379200, profit: 410800 },
    8: { title: "مایع لباسشویی ژل رنگ ۲۷۰۰ گرمی پرسیل", oldPrice: 1053727, festPrice: 842982, profit: 210745 },
    9: { title: "جرم‌گیر رقیق سرکج ۷۵۰ گرمی دوسی", oldPrice: 159500, festPrice: 108460, profit: 51040 },
    10: { title: "خمیر دندان آنتی کویتی ۱۰۰ میلی کرند", oldPrice: 213460, festPrice: 138749, profit: 74711 }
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
