// src/presentation/views/client/ProfilePage.jsx
export const ProfilePage = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h2>

      <form className="bg-white shadow rounded-xl p-6 max-w-lg">
        <label className="block text-gray-700 mb-1 font-medium">Name</label>
        <input className="border rounded-lg w-full px-4 py-2 mb-4" type="text" defaultValue="Jorge Choque" />

        <label className="block text-gray-700 mb-1 font-medium">Email</label>
        <input className="border rounded-lg w-full px-4 py-2 mb-4" type="email" defaultValue="jorge@email.com" />

        <label className="block text-gray-700 mb-1 font-medium">Phone</label>
        <input className="border rounded-lg w-full px-4 py-2 mb-4" type="text" defaultValue="+591 70000000" />

        <button className="w-full bg-blue-600 text-white py-3 mt-2 rounded-lg hover:bg-blue-700">
          Save Changes
        </button>
      </form>
    </section>
  );
};
