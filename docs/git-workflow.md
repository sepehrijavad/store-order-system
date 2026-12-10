# روال کار با Git

## شاخه‌ها
- `main` همیشه سالم و قابل تحویل است؛ مستقیم روی آن Commit نمی‌زنیم.
- هر کار در شاخه خودش: `feature/<نام>-<موضوع>` (مثلاً `feature/mahdi-requirements`).

## پیام Commit
پیام باید معنادار باشد؛ نه «changes» و نه «update». نمونه‌ها:
- `Add stakeholders and concerns table`
- `Write functional requirements FR-01 to FR-14`
- `Add acceptance criteria for all-or-nothing stock check`

## چرخه کار
```
git switch main
git pull
git switch -c feature/<نام>-<موضوع>
# تغییر فایل ← بررسی ← ثبت
git status
git add <فایل‌ها>
git commit -m "پیام معنادار"
git push -u origin feature/<نام>-<موضوع>
```
سپس در گیت‌هاب Pull Request بسازید.

## بازبینی و ادغام
1. یک عضو دیگر Pull Request را می‌خواند و حداقل دو کامنت معنادار می‌گذارد.
2. پس از تأیید، روش **Create a merge commit** را انتخاب کنید (نه Squash) تا Commitهای فردی در تاریخچه بمانند.
3. شاخه را بعد از ادغام حذف کنید.
4. هر عضو بعد از ادغام `git switch main && git pull` را اجرا کند.

## قواعد
- هر فایل را یک نفر مسئول است؛ دو نفر هم‌زمان یک فایل را ویرایش نکنند تا تعارض پیش نیاید.
- تعارض (Conflict) پیش آمد: فایل را باز کنید، دو نسخه را با هم ادغام کنید، سپس `git add` و `git commit`.
- فایل‌های حجیم و غیرضروری (محیط مجازی، فایل‌های موقت) در `.gitignore` هستند و Commit نمی‌شوند.
