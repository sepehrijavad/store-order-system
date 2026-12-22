<div dir="rtl">

# نمودار ترتیب بازنگری‌شده — جلسه ۷

گیرنده هر پیام همان کلاسی است که عملیات را در `class-diagram` دارد. UI فقط `placeOrder` / `cancelOrder` را به `OrderService` می‌فرستد. `addItem` قیمت فعلی محصول را داخل قلم کپی می‌کند (BR-07).

![UC-01](sequence-revised-uc-01.png)

![UC-02](sequence-revised-uc-02.png)

## تغییر نسبت به جلسه ۶

- بررسی موجودی و تغییر آن به `Product` رفت.
- وضعیت را `Order.cancel` بررسی می‌کند.
- مبلغ را `Order.total` حساب می‌کند، نه فرم.

</div>
