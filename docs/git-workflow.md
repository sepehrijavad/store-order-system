# روال کار با Git

## شاخه‌ها

- شاخه `main` همیشه باید سالم و قابل تحویل باشد؛ روی آن مستقیماً Commit نزنید.
- هر کار را در شاخه مستقل انجام دهید: `feature/<نام>-<موضوع>`.
- نمونه: `feature/mahdi-requirements`.

## پیام Commit

پیام Commit باید معنادار و مشخص باشد. از پیام‌های کلی مانند `changes` یا `update` استفاده نکنید.

نمونه‌های مناسب:

- `Add stakeholders and concerns table`
- `Write functional requirements FR-01 to FR-14`
- `Add acceptance criteria for all-or-nothing stock check`

## چرخه کار

```bash
git switch main
git pull
git switch -c feature/<نام>-<موضوع>

# تغییر فایل، بررسی و ثبت
git status
git add <فایل‌ها>
git commit -m "پیام معنادار"
git push -u origin feature/<نام>-<موضوع>
```

پس از Push، در GitHub یک Pull Request ایجاد کنید.

## بازبینی و ادغام

1. یکی از اعضای دیگر، Pull Request را بررسی کند و حداقل دو کامنت معنادار بگذارد.
2. پس از تأیید، روش **Create a merge commit** را انتخاب کنید؛ از **Squash** استفاده نکنید تا Commitهای فردی در تاریخچه باقی بمانند.
3. پس از ادغام، شاخه را حذف کنید.
4. هر عضو پس از ادغام، دستورهای زیر را اجرا کند:

```bash
git switch main
git pull
```

## قواعد همکاری

- برای هر فایل یک نفر مسئول باشد. دو نفر به‌صورت هم‌زمان یک فایل را ویرایش نکنند تا احتمال تعارض کاهش یابد.
- در صورت بروز تعارض (Conflict)، فایل را باز کنید، تغییرات دو نسخه را با هم ادغام کنید و سپس `git add` و `git commit` را اجرا کنید.
- فایل‌های حجیم و غیرضروری، مانند محیط مجازی و فایل‌های موقت، باید در `.gitignore` قرار بگیرند و Commit نشوند.
