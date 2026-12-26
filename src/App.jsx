import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useNavigate  , useParams} from "react-router-dom";
import Login from "./assets/pages/auth/Login";
import Register from "./assets/pages/auth/Register";
import Dashboard from "./assets/pages/Dashboard";
import AddDoctor from "./assets/pages/auth/AddDoctor";
import EditDoctor from "./assets/pages/auth/editDoctor";
import DoctorDetails from "./assets/pages/auth/DoctorDetails";
import AddAppointment from "./assets/pages/auth/AddAppointment";
import EditAppointment from "./assets/pages/auth/EditAppointment";
import DoctorList from "./assets/pages/doctor/Dashboard";
import AdminLogin from "./assets/pages/auth/AdminLogin";
import Patientapp from "./assets/pages/auth/patientapp"
import { FaHeartbeat } from "react-icons/fa";
 import Patient from "./assets/pages/patients/dashboard";
import { useLang, LangToggle } from "./i18n.jsx";
  
const Header = () => {
  const { t } = useLang();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("users");
    localStorage.removeItem("role");
    window.location.href = "/login"; // توجيه المستخدم لصفحة تسجيل الدخول
  };

  return (
    <header className="bg-gradient-to-tr from-purple-700 via-indigo-600 to-blue-500 text-white py-8 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-5">
        <div className="flex items-center gap-3">
          <FaHeartbeat className="text-4xl text-pink-300 animate-pulse" />
          <h1 className="text-5xl font-black tracking-tight">{t('appName')}</h1>
        </div>
        <nav>
          <ul className="flex flex-wrap justify-center gap-6 text-lg">
            {!token ? (
              <>
                <li><a href="/" className="hover:underline transition">{t('home')}</a></li>
                <li><a href="/login" className="hover:underline transition">{t('login')}</a></li>
                <li><a href="/register" className="hover:underline transition">{t('register')}</a></li>
              </>
            ) : (
              <>
                <li><a href="/" className="hover:underline transition">{t('home')}</a></li>
                {localStorage.getItem("role") === "doctor" ? (
                  <li><a href="/doctor/dashboard" className="hover:underline transition">{t('doctorPanel')}</a></li>
                ) : localStorage.getItem("role") === "admin" ? (
                  <li><a href="/dashboard" className="hover:underline transition">{t('adminPanel')}</a></li>
                ) : (
                  <li><a href="/patients/dashboard" className="hover:underline transition">{t('patientPanel')}</a></li>
                )}
                <li><button onClick={handleLogout} className="text-red-300 hover:underline">{t('logout')}</button></li>
              </>
            )}
          </ul>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
};




const Welcome = () => {
  const { t } = useLang();
  const navigate = useNavigate();
    const { id } = useParams();
// جايبه من تسجيل المريض

  

  return (
    <section className="relative h-[500px] bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1603398938378-b56d8eefa5b4?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-30"></div>
      <div className="relative z-10 bg-white bg-opacity-80 p-10 rounded-xl text-center shadow-2xl max-w-2xl">
        <h2 className="text-4xl font-bold text-indigo-800">{t('welcomeTitle')}</h2>
        <p className="mt-4 text-gray-700">{t('welcomeText')}</p>
      <button
  onClick={() => {
    
  
    navigate(`/doctors/${id}/add`);
  }}
  className="mt-6 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-8 rounded-full transition shadow-md"
>
  {t('bookNow')}
</button>

      </div>
    </section>
  );
};


const Services = () => {
  const { t } = useLang();
  const servicesData = [
    { title: t("svc1t"), description: t("svc1d"), icon: "🩺" },
    { title: t("svc2t"), description: t("svc2d"), icon: "🧪" },
    { title: t("svc3t"), description: t("svc3d"), icon: "💪" },
    { title: t("svc4t"), description: t("svc4d"), icon: "🥗" },
    { title: t("svc5t"), description: t("svc5d"), icon: "🧠" },
    { title: t("svc6t"), description: t("svc6d"), icon: "🏋️‍♂️" }
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-center text-4xl font-bold text-indigo-700 mb-12">{t('servicesTitle')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
        {servicesData.map((s, idx) => (
          <div key={idx} className="bg-gradient-to-b from-white to-indigo-50 p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition">
            <div className="text-6xl mb-4">{s.icon}</div>
            <h3 className="text-2xl font-semibold text-indigo-700">{s.title}</h3>
            <p className="mt-3 text-gray-600">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="bg-indigo-700 text-white text-center py-6 mt-10">
      <p className="text-sm">📞 123-456-7890 | 📧 info@healthcenter.com</p>
      <p className="mt-2 text-xs">{t('rights')}</p>
    </footer>
  );
};

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<><Welcome /><Services /></>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/AddDoctor" element={<AddDoctor />} />
        <Route path="/doctors/:id/edit" element={<EditDoctor />} />
        <Route path="/doctors/:id/show" element={<DoctorDetails />} />
        <Route path="/doctors/:id/add" element={<AddAppointment />} />
       
        <Route path="/doctors/:id/editapp" element={<EditAppointment />} />
        <Route path="/doctor/dashboard" element={<DoctorList />} />
        <Route path="/AdminLogin" element={<AdminLogin />} />
        <Route path="/assets/pages/auth/patientapp" element={<Patientapp />} />
        <Route path="/patients/dashboard" element={<Patient />} />

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
