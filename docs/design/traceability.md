<div dir="rtl">

# ردیابی نیازمندی به سناریو و پیام — جلسه ۶

**وضعیت اولیه:** دفتر ۲۵، خودکار ۱۲۰، کلاسور ۱.

<table dir="rtl">
  <tr><th>نیازمندی</th><th>مورد کاربرد و گام</th><th>پیام</th><th>شاهد پیمایش</th></tr>
  <tr><td>FR-03</td><td>UC-01 گام ۵</td><td>placeOrder</td><td>تعداد صفر: رد بدون هیچ خواندن</td></tr>
  <tr><td>FR-04</td><td>UC-01 خطای ۶ الف</td><td>findByCode سپس rejected</td><td>دفتر ×۳ و کلاسور ×۲: بدون کسر و ذخیره</td></tr>
  <tr><td>FR-05</td><td>UC-01 گام ۸</td><td>decreaseStock</td><td>دفتر ×۳: موجودی ۲۲</td></tr>
  <tr><td>FR-06، FR-07</td><td>UC-01 گام ۷ و ۹</td><td>save، confirmed</td><td>دفتر ×۳ و خودکار ×۱۰: مبلغ ۲۲۰٬۰۰۰</td></tr>
  <tr><td>FR-08</td><td>UC-02 گام ۶ تا ۸</td><td>findById، increaseStock، markCancelled</td><td>لغو سفارش بالا: ۲۵ و ۱۲۰</td></tr>
  <tr><td>FR-09</td><td>UC-02 خطای ۶ الف</td><td>findById سپس rejected</td><td>لغو دوم: موجودی ثابت</td></tr>
</table>

## پیمایش دو ورودی روی نمودار (روی کاغذ)

**موفق (دفتر ×۳، خودکار ×۱۰):** دو بار `findByCode`، یک بار `decreaseStock`، یک بار `save`، پاسخ `confirmed`.

**مردود (دفتر ×۳، کلاسور ×۲):** دو بار `findByCode`، سپس `rejected(کلاسور)`؛ هیچ پیام تغییردهنده‌ای نیست.

## پیامی که فقط در مسیر رد هست

`rejected(reason)`

</div>
