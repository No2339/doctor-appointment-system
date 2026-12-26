import { useLang } from "../i18n.jsx";

export default function DoctorProfile({ doctor, totalCompleted, totalCancelled, totalPending }) {
  const { t, ts } = useLang();
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-2">{t("doctorProfile")}</h2>
      <p><strong>{t("profileName")}</strong> {doctor?.name}</p>
      <p><strong>{t("profileEmail")}</strong> {doctor?.email}</p>
      <p><strong>{t("profileSpecialty")}</strong> {ts(doctor?.doctor?.specialty)}</p>
      <p><strong>{t("seenCount")}</strong> {totalCompleted}</p>
      <p><strong>{t("cancelledCount")}</strong> {totalCancelled}</p>
      <p><strong>{t("pendingCount")}</strong> {totalPending}</p>
    </div>
  );
}
