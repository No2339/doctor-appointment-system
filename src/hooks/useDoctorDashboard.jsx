import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://doctor-appointment-api.test/api";

function readStoredUser() {
  try {
    // "user" is the canonical key; "users" was used by older builds.
    return JSON.parse(
      localStorage.getItem("user") || localStorage.getItem("users")
    );
  } catch {
    return null;
  }
}

export default function useDoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const role = localStorage.getItem("role");

  const fetchDoctorData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const storedUser = readStoredUser();
      if (!storedUser) {
        setError(localStorage.getItem("lang") === "en" ? "You are not logged in" : "لم يتم تسجيل الدخول");
        return;
      }
      setDoctor(storedUser);

      const { data } = await axios.get(`${API_BASE}/appointments`, { headers });
      const all = data.data ?? data ?? [];

      // Prefer matching by doctor id; fall back to name for older API shapes.
      const doctorId =
        storedUser.doctor_id ?? storedUser.doctor?.id ?? storedUser.id;
      const doctorName = storedUser.doctor?.name ?? storedUser.name;
      const filtered = all.filter((apt) => {
        const aptDoctorId = apt.doctor_id ?? apt.doctor?.id;
        if (doctorId != null && aptDoctorId != null)
          return String(aptDoctorId) === String(doctorId);
        return apt.doctor?.name === doctorName;
      });

      setAppointments(filtered);
    } catch (err) {
      console.error(err);
      setError(localStorage.getItem("lang") === "en" ? "An error occurred while loading data" : "حدث خطأ أثناء تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const completeAppointment = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      await axios.post(`${API_BASE}/appointments/${id}/complete`, {}, { headers });

      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "completed" } : a))
      );
    } catch (err) {
      alert(localStorage.getItem("lang") === "en" ? "An error occurred while updating the appointment" : "حدث خطأ أثناء تحديث الموعد");
    }
  };

  return { doctor, appointments, loading, error, completeAppointment, role };
}
