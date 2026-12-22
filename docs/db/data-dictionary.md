<div dir="rtl">

# فرهنگ داده و کنترل تمامیت

مطابق `schema.sql`.

<table dir="rtl">
  <tr><th>فیلد</th><th>دامنه و تهی‌پذیری</th><th>قاعده و شاهد</th><th>نوع کنترل</th></tr>
  <tr><td>Product.product_code</td><td>متن، الزامی</td><td>یکتا (BR-01)؛ درج دوباره P-101 رد می‌شود</td><td>کلید</td></tr>
  <tr><td>Product.name</td><td>متن، الزامی</td><td>—</td><td>NOT NULL</td></tr>
  <tr><td>Product.unit_price</td><td>صحیح، الزامی</td><td>بزرگ‌تر از صفر (BR-02)</td><td>درون‌سطر</td></tr>
  <tr><td>Product.stock</td><td>صحیح، الزامی</td><td>صفر یا بیشتر (BR-02، BR-05)</td><td>درون‌سطر</td></tr>
  <tr><td>CustomerOrder.order_id</td><td>صحیح، الزامی</td><td>یکتا</td><td>کلید</td></tr>
  <tr><td>CustomerOrder.seller_id</td><td>صحیح، الزامی</td><td>فروشنده موجود (فرض)</td><td>کلید خارجی</td></tr>
  <tr><td>CustomerOrder.customer_id</td><td>صحیح، تهی‌پذیر</td><td>در صورت وجود، مشتری موجود</td><td>کلید خارجی</td></tr>
  <tr><td>CustomerOrder.created_at</td><td>تاریخ YYYY-MM-DD، الزامی</td><td>مبنای گزارش (BR-11)</td><td>برنامه</td></tr>
  <tr><td>CustomerOrder.status</td><td>registered یا cancelled</td><td>فقط registered قابل لغو (BR-08)</td><td>درون‌سطر + برنامه</td></tr>
  <tr><td>OrderItem.(order_id, product_code)</td><td>الزامی</td><td>محصول تکراری در سفارش ممنوع (BR-03)</td><td>کلید مرکب</td></tr>
  <tr><td>OrderItem.quantity</td><td>صحیح، الزامی</td><td>بزرگ‌تر از صفر (BR-03)</td><td>درون‌سطر</td></tr>
  <tr><td>OrderItem.unit_price</td><td>صحیح، الزامی</td><td>قیمت زمان ثبت (BR-07)</td><td>درون‌سطر + برنامه</td></tr>
  <tr><td>OrderCancellation.order_id</td><td>صحیح، الزامی</td><td>حداکثر یک لغو (BR-09)</td><td>کلید</td></tr>
  <tr><td>StockMovement.kind</td><td>deduct، restore، receive</td><td>receive بدون سفارش، بقیه با سفارش</td><td>درون‌سطر</td></tr>
  <tr><td>StockMovement.quantity</td><td>صحیح، الزامی</td><td>بزرگ‌تر از صفر</td><td>درون‌سطر</td></tr>
</table>

## قاعده‌هایی که Schema به‌تنهایی اجرا نمی‌کند

<table dir="rtl">
  <tr><th>قاعده</th><th>مثال نقض</th><th>محل کنترل</th></tr>
  <tr><td>سفارش حداقل یک قلم (BR-03)</td><td>سطر سفارش بدون قلم</td><td>برنامه، در یک تراکنش</td></tr>
  <tr><td>همه یا هیچ (BR-04)</td><td>کسر دفتر و رد کلاسور</td><td>برنامه، در یک تراکنش</td></tr>
  <tr><td>وضعیت cancelled همراه رکورد لغو (BR-10)</td><td>وضعیت لغوشده بدون رکورد</td><td>برنامه</td></tr>
  <tr><td>بازگشت موجودی فقط یک‌بار (BR-09)</td><td>دو restore برای یک سفارش</td><td>برنامه</td></tr>
</table>

> در SQLite کلید خارجی فقط با `PRAGMA foreign_keys = ON` روی هر اتصال اعمال می‌شود.

## دو نمونه با نام مشابه و هویت متفاوت

دو محصول «کلاسور» با کدهای P-103 و P-104 (مثلاً دو اندازه) دو محصول جدا با موجودی جدا هستند.

</div>
