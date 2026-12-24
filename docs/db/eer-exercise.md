<div dir="rtl">

# تمرین مشترک EER: منبع، اتاق، دستگاه

این تمرین مشترک کلاس است و بخشی از مدل فروشگاه نیست.

![eer-diagram](eer-diagram.png)

خط دوتایی = مشارکت کل («هر منبع»)، حرف d = جدایی زیرنوع‌ها («دقیقاً یکی»).

```sql
CREATE TABLE Resource (resource_id INTEGER PRIMARY KEY, label TEXT NOT NULL);
CREATE TABLE Room (resource_id INTEGER PRIMARY KEY REFERENCES Resource(resource_id), seats INTEGER NOT NULL);
CREATE TABLE Device (resource_id INTEGER PRIMARY KEY REFERENCES Resource(resource_id), serial_no TEXT NOT NULL);
```

## یک حالت مجاز و دو نقض

<table dir="rtl">
  <tr><th>حالت</th><th>Resource</th><th>Room</th><th>Device</th><th>نتیجه</th></tr>
  <tr><td>مجاز</td><td>7</td><td>7</td><td>—</td><td>دقیقاً یک زیرنوع</td></tr>
  <tr><td>نقض جدایی</td><td>7</td><td>7</td><td>7</td><td>منبع هم اتاق و هم دستگاه است</td></tr>
  <tr><td>نقض پوشش کل</td><td>7</td><td>—</td><td>—</td><td>منبع هیچ زیرنوعی ندارد</td></tr>
</table>

**چرا کلید خارجی کافی نیست؟** کلید خارجی فقط وجود سطر Resource را تضمین می‌کند، نه بودن در یک و فقط یک جدول زیرنوع. برای آن بررسی چند جدول (تراکنش یا Trigger) لازم است.

</div>
