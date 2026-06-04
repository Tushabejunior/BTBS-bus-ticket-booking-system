import React, { useState, useEffect } from 'react';
import API from '../api/axiosConfig';

const INITIAL_FORM = {
  routeId: '', origin: '', destination: '', distance: '', estimatedDuration: ''
};

const Routes = () => {
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);

  const fetchRoutes = async () => {
    try {
      const res = await API.get('/routes');
      setRoutes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchRoutes(); }, []);

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/routes/${editingId}`, formData);
      } else {
        await API.post('/routes', formData);
      }
      resetForm();
      fetchRoutes();
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      alert(`Error ${editingId ? 'updating' : 'adding'} route: ${message}`);
    }
  };

  const handleEdit = (route) => {
    setEditingId(route.id);
    setFormData({
      routeId: route.routeId,
      origin: route.origin,
      destination: route.destination,
      distance: route.distance,
      estimatedDuration: route.estimatedDuration
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this route?')) return;
    try {
      await API.delete(`/routes/${id}`);
      if (editingId === id) resetForm();
      fetchRoutes();
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      alert('Error deleting route: ' + message);
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-blue-600">
          {editingId ? 'Edit Route' : 'Add New Route'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Route ID" className="border p-2 rounded" required
            value={formData.routeId} onChange={(e) => setFormData({ ...formData, routeId: e.target.value })} />
          <input type="text" placeholder="Origin" className="border p-2 rounded" required
            value={formData.origin} onChange={(e) => setFormData({ ...formData, origin: e.target.value })} />
          <input type="text" placeholder="Destination" className="border p-2 rounded" required
            value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} />
          <input type="text" placeholder="Distance (e.g. 135 km)" className="border p-2 rounded" required
            value={formData.distance} onChange={(e) => setFormData({ ...formData, distance: e.target.value })} />
          <input type="text" placeholder="Duration (e.g. 2h 30m)" className="border p-2 rounded md:col-span-2" required
            value={formData.estimatedDuration} onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })} />
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="btn-primary font-bold">
              {editingId ? 'Save Changes' : 'Add Route'}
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
        <h2 className="text-xl font-bold mb-4 text-blue-600">Route List</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="table-header">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Origin</th>
                <th className="p-2 border">Destination</th>
                <th className="p-2 border">Distance</th>
                <th className="p-2 border">Duration</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.id} className="table-row-striped">
                  <td className="p-2 border">{r.routeId}</td>
                  <td className="p-2 border">{r.origin}</td>
                  <td className="p-2 border">{r.destination}</td>
                  <td className="p-2 border">{r.distance}</td>
                  <td className="p-2 border">{r.estimatedDuration}</td>
                  <td className="p-2 border space-x-2">
                    <button type="button" className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      onClick={() => handleEdit(r)}>
                      Edit
                    </button>
                    <button type="button" className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => handleDelete(r.id)}>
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

export default Routes;
