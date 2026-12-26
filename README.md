# عيادتنا الرقمية — Doctor Appointment System

نظام حجز مواعيد أطباء بواجهة ثنائية اللغة عربي/English (RTL/LTR) مع زر تبديل لغة في الهيدر يحفظ اختيارك: المريض يتصفح الأطباء ويحجز موعدًا ويتابع مواعيده،
الطبيب يشاهد مواعيده القادمة ويؤكد إتمامها، والأدمن يدير الأطباء والمرضى والمواعيد من لوحة تحكم بإحصائيات.

> **ملحوظة صادقة:** هذا المشروع هو الواجهة الأمامية (Frontend) فقط. الباك إند Laravel API منفصل
> (`doctor-appointment-api`)، والنسخة التجريبية هنا تعمل ببيانات وهمية (Mock) مدمجة حتى تعمل الواجهة
> بدون الباك إند. للتشغيل على الـAPI الحقيقي انظر قسم الإعدادات بالأسفل.

## المميزات

- **المريض:** قائمة الأطباء بالتخصص وسعر الكشف، حجز موعد، جدول مواعيده بحالاتها (قيد الانتظار / مكتمل / ملغي).
- **الطبيب:** لوحة بمواعيده، عدّ تنازلي للموعد القادم، تأكيد إتمام الموعد.
- **الأدمن:** إحصائيات (الأطباء / المرضى / إجمالي المواعيد / مواعيد اليوم)، إضافة وتعديل وعرض الأطباء، جدول كل المواعيد.
- **ثنائي اللغة:** زر عربي/English في الهيدر يبدّل كل الواجهة واتجاهها (RTL/LTR) ويحفظ الاختيار في `localStorage`.
- تسجيل دخول وتسجيل حساب جديد، وإرسال إيميل للطبيب عند حجز موعد (EmailJS، اختياري).

## Tech Stack

- **Frontend:** React 19, React Router, Tailwind CSS v4, Framer Motion, Axios, React Icons
- **Backend (separate):** Laravel REST API (auth, doctors, patients, appointments, stats)
- **Email:** EmailJS (optional, env-configured)

## الأدوار (Roles)

| الدور | الصفحة | الوصف |
|---|---|---|
| Admin | `/dashboard` | إدارة الأطباء والمرضى والمواعيد + إحصائيات |
| Doctor | `/doctor/dashboard` | مواعيد الطبيب وتأكيد إتمامها |
| Patient | `/patients/dashboard` | تصفح الأطباء، الحجز، متابعة المواعيد |

## التشغيل

```bash
npm install
npm run dev      # http://127.0.0.1:5173 — يعمل بالبيانات التجريبية افتراضيًا
npm run build    # بناء نسخة الإنتاج في dist/
```

## الإعدادات (`.env`)

انسخ `.env.example` إلى `.env` وعدّل القيم:

| المتغير | الوصف |
|---|---|
| `VITE_USE_MOCK` | `true` (افتراضي) لبيانات تجريبية مدمجة، `false` لاستخدام الـAPI الحقيقي |
| `VITE_API_BASE_URL` | عنوان Laravel API، مثال: `http://doctor-appointment-api.test/api` |
| `VITE_EMAILJS_SERVICE_ID` / `VITE_EMAILJS_TEMPLATE_ID` / `VITE_EMAILJS_PUBLIC_KEY` | مفاتيح EmailJS (اختيارية؛ بدونها يتم تخطي إرسال الإيميل) |

عند `VITE_USE_MOCK=false` تذهب الطلبات إلى `VITE_API_BASE_URL` مباشرة،
وتحتاج أن يكون مشروع Laravel شغالًا (مثلًا عبر Laragon/Valet على `doctor-appointment-api.test`).

## لقطات الشاشة

| الرئيسية | لوحة الأدمن |
|---|---|
| ![Home](screenshots/01-home.png) | ![Admin](screenshots/04-admin-dashboard.png) |

| لوحة الطبيب | لوحة المريض |
|---|---|
| ![Doctor](screenshots/05-doctor-dashboard.png) | ![Patient](screenshots/06-patient-dashboard.png) |

| حجز موعد | تسجيل الدخول |
|---|---|
| ![Book](screenshots/08-book-appointment.png) | ![Login](screenshots/02-login.png) |

## ملحوظات تطوير

- ملف `src/assets/pages/auth/BookingAppointments.jsx` نسخة قديمة مكررة من صفحة حجز الموعد
  (AddAppointment) وفيه خطأ صياغي، لذلك غير مربوط بأي Route حاليًا.
- بيانات الدخول التجريبية في وضع Mock: أي إيميل وكلمة مرور يقبلان، والدور الافتراضي «مريض».
