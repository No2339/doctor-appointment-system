import emailjs from "@emailjs/browser";

/**
 * يرسل رسالة للدكتور عند إنشاء موعد جديد عبر EmailJS.
 * المفاتيح تأتي من متغيرات البيئة (انظر .env.example)؛
 * لو غير موجودة، الدالة تتخطى الإرسال بهدوء بدل ما تقع.
 */
export default function sendAppointmentEmail(appointment, doctor) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.log("📭 EmailJS غير مهيأ (متغيرات البيئة ناقصة) — تخطي إرسال الإيميل");
    return Promise.resolve();
  }
  if (!doctor?.email) {
    console.log("📭 لا يوجد إيميل للدكتور — تخطي إرسال الإيميل");
    return Promise.resolve();
  }

  const templateParams = {
    user_email: doctor.email.trim(),
    doctor_name: doctor.name,
    date: appointment.date,
    time: appointment.time,
  };

  return emailjs
    .send(serviceId, templateId, templateParams, publicKey)
    .then((response) => {
      console.log("✅ تم إرسال الإيميل بنجاح!", response.status);
    })
    .catch((error) => {
      console.error("❌ فشل إرسال الإيميل:", error);
    });
}
