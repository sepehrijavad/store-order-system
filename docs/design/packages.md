<div dir="rtl">

# بسته‌ها و جهت وابستگی — جلسه ۶

![package-diagram](package-diagram.png)

<table dir="rtl">
  <tr><th>بسته</th><th>مسئولیت</th><th>وابسته به</th></tr>
  <tr><td>ui</td><td>گرفتن ورودی و نمایش پیام</td><td>application</td></tr>
  <tr><td>application</td><td>هماهنگی موارد کاربرد و تراکنش</td><td>domain، data_access</td></tr>
  <tr><td>domain</td><td>قواعد سفارش و موجودی</td><td>هیچ‌کدام</td></tr>
  <tr><td>data_access</td><td>ذخیره و بازیابی</td><td>domain</td></tr>
</table>

چرخه‌ای وجود ندارد. مخزن هرگز صفحه را صدا نمی‌زند و نتیجه را برمی‌گرداند؛ بازگشت پاسخ وابستگی معکوس نیست. نام بسته‌ها به معنی تعهد به نوشتن کد نیست.

</div>
