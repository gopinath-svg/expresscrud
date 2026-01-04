import { useEffect, useState } from "react";
import { Pencil, Trash2, Save, UserPlus, X } from "lucide-react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // READ
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3001/users");
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CREATE
  const createUser = async () => {
    if (!name.trim() || !email.trim() || !age.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, age: parseInt(age) })
      });

      resetForm();
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  // SET DATA FOR UPDATE
  const setUpdateData = (user) => {
    if (!user) return;

    setEditId(user._id);
    setName(user.name);
    setEmail(user.email);
    setAge(user.age.toString());
  };

  // UPDATE
  const updateUser = async () => {
    if (!editId) return;

    if (!name.trim() || !email.trim() || !age.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await fetch(`http://localhost:3001/users/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, age: parseInt(age) })
      });

      resetForm();
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE
  const deleteUser = async (id) => {
    if (!id || !window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await fetch(`http://localhost:3001/users/${id}`, {
        method: "DELETE"
      });

      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  // RESET FORM
  const resetForm = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setAge("");
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    resetForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">User Management</h1>
          <p className="text-gray-600">React CRUD Application with REST API</p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-center font-medium">Error: {error}</p>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {editId ? "Edit User" : "Add New User"}
            </h2>
            {editId && (
              <button
                onClick={cancelEdit}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
                Cancel Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age
              </label>
              <input
                type="number"
                value={age}
                onChange={e => setAge(e.target.value)}
                placeholder="25"
                min="1"
                max="120"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex justify-center">
            {editId ? (
              <button
                onClick={updateUser}
                className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 active:bg-green-800 transition-colors shadow-md hover:shadow-lg"
              >
                <Save size={20} />
                Update User
              </button>
            ) : (
              <button
                onClick={createUser}
                className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-md hover:shadow-lg"
              >
                <UserPlus size={20} />
                Create User
              </button>
            )}
          </div>
        </div>

        {/* Users List Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Users List</h2>
            <p className="text-gray-600 mt-1">Total: {users.length} users</p>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-4 text-gray-600">Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <UserPlus size={64} className="mx-auto" />
              </div>
              <p className="text-gray-600 text-lg">No users found. Add your first user!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Name</th>
                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Email</th>
                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Age</th>
                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr 
                      key={user._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="font-medium text-gray-900">{user.name}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-gray-600">{user.email}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                          {user.age} years
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setUpdateData(user)}
                            className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors"
                          >
                            <Pencil size={16} />
                            Edit
                          </button>
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Stats Footer */}
          {users.length > 0 && !loading && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  Showing {users.length} user{users.length !== 1 ? 's' : ''}
                </div>
                <button
                  onClick={fetchUsers}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline"
                >
                  Refresh List
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>React CRUD App • Built with Tailwind CSS • REST API Integration</p>
        </div>
      </div>
    </div>
  );
}

export default App;