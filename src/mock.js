// Mock layer: intercepts calls to his local Laravel API
// (http://doctor-appointment-api.test/api/...) and returns sample data,
// so the frontend can run without the backend. No component code changed.
import axios from "axios";

const doctors = [
  { id: 1, name: "أحمد الشاذلي", email: "ahmed.shazly@clinic.test", specialty: "قلب وأوعية دموية", fee: 400, phone: "01001234567" },
  { id: 2, name: "سارة محمود", email: "sara.mahmoud@clinic.test", specialty: "جلدية وتجميل", fee: 350, phone: "01112345678" },
  { id: 3, name: "محمد عبد الرحمن", email: "m.abdelrahman@clinic.test", specialty: "عظام ومفاصل", fee: 300, phone: "01223456789" },
  { id: 4, name: "نورهان علي", email: "nourhan.ali@clinic.test", specialty: "أطفال وحديثي الولادة", fee: 250, phone: "01534567890" },
  { id: 5, name: "كريم حسن", email: "karim.hassan@clinic.test", specialty: "أسنان", fee: 500, phone: "01098765432" },
  { id: 6, name: "هبة سامي", email: "heba.samy@clinic.test", specialty: "نساء وتوليد", fee: 450, phone: "01187654321" },
];

const patients = [
  { id: 1, name: "عمر خالد", email: "omar@mail.test", phone: "01011112222" },
  { id: 2, name: "منى إبراهيم", email: "mona@mail.test", phone: "01122223333" },
  { id: 3, name: "يوسف طارق", email: "youssef@mail.test", phone: "01233334444" },
  { id: 4, name: "ريم وليد", email: "reem@mail.test", phone: "01544445555" },
  { id: 5, name: "حسن مصطفى", email: "hassan@mail.test", phone: "01055556666" },
];

const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
};

const appointments = [
  { id: 1, doctor_id: 1, patient_id: 1, date: day(0), time: "10:00", status: "pending" },
  { id: 2, doctor_id: 1, patient_id: 2, date: day(0), time: "11:30", status: "completed" },
  { id: 3, doctor_id: 2, patient_id: 3, date: day(1), time: "12:00", status: "pending" },
  { id: 4, doctor_id: 3, patient_id: 4, date: day(1), time: "13:00", status: "cancelled" },
  { id: 5, doctor_id: 4, patient_id: 5, date: day(2), time: "09:30", status: "pending" },
  { id: 6, doctor_id: 1, patient_id: 3, date: day(3), time: "14:00", status: "pending" },
  { id: 7, doctor_id: 5, patient_id: 1, date: day(-1), time: "16:00", status: "completed" },
  { id: 8, doctor_id: 6, patient_id: 2, date: day(4), time: "17:30", status: "pending" },
].map((a) => ({
  ...a,
  doctor: doctors.find((d) => d.id === a.doctor_id),
  patient: patients.find((p) => p.id === a.patient_id),
}));

const demoUser = {
  id: 1,
  name: "نور مصطفى",
  email: "demo@mail.test",
  role: "patient",
  patient: { id: 1, name: "نور مصطفى" },
  doctor: { id: doctors[0].id, name: doctors[0].name, specialty: doctors[0].specialty },
  doctor_id: 1,
};

function route(method, path) {
  const p = path.replace(/^.*\/api\//, "").replace(/\/$/, "");
  if (method === "get" && p === "doctors")
    return { data: doctors, countdoctors: doctors.length };
  if (method === "get" && /^doctors\/\d+$/.test(p))
    return doctors.find((d) => d.id === +p.split("/")[1]) || doctors[0];
  if (method === "get" && p === "patients")
    return { data: patients, countPatient: patients.length };
  if (method === "get" && p === "appointments")
    return { data: appointments, countappointments: appointments.length };
  if (method === "get" && /^appointments\/\d+$/.test(p))
    return appointments.find((a) => a.id === +p.split("/")[1]) || appointments[0];
  if (method === "get" && p === "stats") return { countstats: 3 };
  if (method === "get" && p === "users") return { data: patients };
  if (method === "post" && (p === "login" || p === "register" || p === "admin/login"))
    return { token: "demo-token", user: demoUser, role: demoUser.role };
  // writes (create/update/complete/delete) just succeed
  return { message: "تم بنجاح (بيانات تجريبية)", data: {} };
}

const originalAdapter = axios.defaults.adapter;
axios.defaults.adapter = async (config) => {
  const apiBase = import.meta.env.VITE_API_BASE_URL || "";
  const url = String(config.url);
  if (!url.includes("doctor-appointment-api.test") && !(apiBase && url.startsWith(apiBase))) {
    return originalAdapter(config);
  }
  await new Promise((r) => setTimeout(r, 250));
  return {
    data: route((config.method || "get").toLowerCase(), config.url),
    status: 200,
    statusText: "OK",
    headers: {},
    config,
  };
};
