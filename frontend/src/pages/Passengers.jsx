import React, { useState, useEffect } from 'react';
import API from '../api/axiosConfig';

const INITIAL_FORM = {
  passengerId: '', firstName: '', lastName: '', idNumber: '', telephone: '', gender: 'Male'
};

const Passengers = () => {
  const [passengers, setPassengers] = useState([]);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);

  const fetchPassengers = async () => {
    try {
      const res = await API.get('/passengers');
      setPassengers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchPassengers(); }, []);

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/passengers/${editingId}`, formData);
      } else {
        await API.post('/passengers', formData);
      }
      resetForm();
      fetchPassengers();
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      alert(`Error ${editingId ? 'updating' : 'adding'} passenger: ${message}`);
    }
  };

  const handleEdit = (passenger) => {
    setEditingId(passenger.id);
    setFormData({
      passengerId: passenger.passengerId,
      firstName: passenger.firstName,
      lastName: passenger.lastName,
      idNumber: passenger.idNumber,
      telephone: passenger.telephone,
      gender: passenger.gender || 'Male'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this passenger?')) return;
    try {
      await API.delete(`/passengers/${id}`);
      if (editingId === id) resetForm();
      fetchPassengers();
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      alert('Error deleting passenger: ' + message);
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-blue-600">
          {editingId ? 'Edit Passenger' : 'Add New Passenger'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Passenger ID"
            className="border p-2 rounded"
            required
            value={formData.passengerId}
            onChange={(e) => setFormData({ ...formData, passengerId: e.target.value })}
          />
          <input
            type="text"
            placeholder="First Name"
            className="border p-2 rounded"
            required
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          />
          <input
            type="text"
            placeholder="Last Name"
            className="border p-2 rounded"
            required
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          />
          <input
            type="text"
            placeholder="ID Number"
            className="border p-2 rounded"
            required
            value={formData.idNumber}
            onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
          />
          <input
            type="text"
            placeholder="Telephone"
            className="border p-2 rounded"
            required
            value={formData.telephone}
            onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
          />
          <select
            className="border p-2 rounded"
            required
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="btn-primary font-bold">
              {editingId ? 'Save Changes' : 'Register Passenger'}
            </button>
            {editingId && (
              <button type="button" className="btn-secondary font-bold" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-blue-600">Passenger List</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="table-header">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">ID Number</th>
                <th className="p-2 border">Phone</th>
                <th className="p-2 border">Gender</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((p) => (
                <tr key={p.id} className="table-row-striped">
                  <td className="p-2 border">{p.passengerId}</td>
                  <td className="p-2 border">{p.firstName} {p.lastName}</td>
                  <td className="p-2 border">{p.idNumber}</td>
                  <td className="p-2 border">{p.telephone}</td>
                  <td className="p-2 border">{p.gender}</td>
                  <td className="p-2 border space-x-2">
                    <button
                      type="button"
                      className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Passengers;
