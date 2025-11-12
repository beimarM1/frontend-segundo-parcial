export const AdminPageBase = ({ title, description }) => {
  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">{title}</h1>
      <p className="text-gray-400 mb-6">{description}</p>
      <div className="text-gray-400 italic">Contenido próximamente...</div>
    </section>
  );
};
