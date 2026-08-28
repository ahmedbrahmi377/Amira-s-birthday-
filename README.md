# A Little Surprise For You 🎀

موقع عيد ميلاد تفاعلي Mobile First، يعمل مباشرة كصفحة HTML/CSS/JS.

## الملفات
- `index.html` — هيكل الموقع والمحتوى.
- `style.css` — التصميم والحركات.
- `script.js` — كل التفاعلات.
- `assets/` — ضعي هنا الصور والموسيقى.

## تعديل اسم البنت
ابحثي/ابحث عن النصوص داخل `index.html` وبدّلها مباشرة. يمكن أيضًا إضافة الاسم في العنوان أو الرسالة النهائية.

## إضافة الصور
استبدل عناصر `.photo-placeholder` داخل `index.html` مثلًا:
`<div class="photo-placeholder">صورتك هنا</div>`
بـ:
`<img src="assets/photo1.jpg" alt="ذكرى جميلة">`

ثم يمكن إضافة هذا إلى `style.css`:
`.polaroid img{width:100%;aspect-ratio:1/1;object-fit:cover}`

## إضافة الموسيقى
ضع ملفًا اسمه:
`assets/music.mp3`

الموسيقى لا تعمل تلقائيًا؛ يجب الضغط على زر 🎵 احترامًا لقيود المتصفح.

## GitHub Pages
ارفع محتويات المجلد إلى مستودع GitHub، ثم من:
Settings → Pages
اختر النشر من branch الرئيسي والمجلد `/root`.

لا يحتاج الموقع إلى Backend أو Build.
