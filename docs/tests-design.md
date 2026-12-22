<div dir="rtl">

# آزمون‌های تکمیلی جلسه‌های ۵ تا ۷

ادامه `tests.md`. همه «اجرا نشده» هستند و پس از اجرا نتیجه ثبت می‌شود.

<table dir="rtl">
  <tr><th>شناسه</th><th>قاعده</th><th>ورودی</th><th>خروجی مورد انتظار</th><th>نتیجه</th></tr>
  <tr><td>T-21</td><td>BR-03 (داده)</td><td>دو قلم P-101 در سفارش ۱</td><td>کلید مرکب رد می‌کند</td><td>اجرا نشده</td></tr>
  <tr><td>T-22</td><td>BR-02 (داده)</td><td>موجودی ۱−</td><td>CHECK رد می‌کند</td><td>اجرا نشده</td></tr>
  <tr><td>T-23</td><td>کلید خارجی</td><td>قلم با P-999</td><td>رد می‌شود</td><td>اجرا نشده</td></tr>
  <tr><td>T-24</td><td>BR-06</td><td>Order.total بدون فرم: ۳×۴۰٬۰۰۰ + ۱۰×۱۰٬۰۰۰</td><td>۲۲۰٬۰۰۰</td><td>اجرا نشده</td></tr>
  <tr><td>T-25</td><td>BR-04</td><td>کمبود در ردیف دوم</td><td>هیچ save فراخوانی نمی‌شود</td><td>اجرا نشده</td></tr>
  <tr><td>T-26</td><td>BR-09</td><td>Order.cancel دوبار</td><td>بار دوم false</td><td>اجرا نشده</td></tr>
</table>

T-21 تا T-23 با اجرای `schema.sql` و `sample-data.sql` در SQLite قابل انجام‌اند؛ T-24 تا T-26 در صورت نوشتن کد.

</div>
