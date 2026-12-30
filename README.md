# arian-bakhshi
فعالیت مباحث ویژه
پروژه مدیریت وظایف تیمی

معرفی پروژه

این پروژه برای مدیریت وظایف اعضای یک تیم طراحی شده است. کاربران می‌توانند وظایف جدید ایجاد کنند، آن‌ها را به اعضای تیم اختصاص دهند و وضعیت انجام کارها را پیگیری کنند.

قابلیت‌های اصلی

- ایجاد وظایف جدید
- اختصاص وظایف به اعضای تیم
- تعیین مهلت انجام کارها
- تغییر وضعیت وظایف
- مشاهده و پیگیری کارها

اجزای اصلی سیستم

- فرانت‌اند (Front-End): بخشی که کاربر با آن ارتباط برقرار می‌کند.
- بک‌اند (Back-End): بخش پردازش اطلاعات و اجرای منطق برنامه.
- رابط برنامه‌نویسی (API): ارتباط بین فرانت‌اند و بک‌اند.
- پایگاه داده (Database): محل ذخیره اطلاعات کاربران و وظایف.

نمودار ساده معماری

فرانت‌اند ← رابط برنامه‌نویسی (API) ← بک‌اند ← پایگاه داده
feature/task-management
## مدیریت وظایف

هر وظیفه شامل عنوان، توضیحات، مسئول انجام کار و وضعیت انجام است.
## وضعیت وظایف

وضعیت هر وظیفه می‌تواند شامل انجام‌نشده، در حال انجام و تکمیل‌شده باشد.

## اعضای تیم
## Docker Setup

### Build the Docker image
```bash
docker build -t smart-team-task-manager .
```

### Run the container
```bash
docker run -d --name task-manager -p 3000:3000 smart-team-task-manager
```

### Test the API

Open: http://localhost:3000

Expected response:
```json
{
  "message": "Smart Team Task Manager API",
  "status": "running"
}
```

### Stop the container
```bash
docker stop task-manager
docker rm task-manager
```

### Automated testing

GitHub Actions builds the Docker image, runs the container, and checks the server response.

هر وظیفه می‌تواند به یکی از اعضای تیم اختصاص داده شود تا مسئولیت انجام آن مشخص باشد.

## وضعیت پروژه
فعالیت اول: معرفی پروژه و طراحی معماری اولیه انجام شد.
 main
