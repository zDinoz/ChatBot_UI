import { useState, useEffect } from 'react';
import { roomApi } from '../services/api';
import { Button, Input, Modal, Table, Header, toast } from '../components';
import './CRUDPage.css';

export function Rooms({ onMenuClick }) {
  const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Room Name' },
  { key: 'capacity', label: 'Capacity' },
  { key: 'location', label: 'Location' },
  { key: 'isActive', label: 'Status', render: (val) => (
    <span className={`status-badge ${val ? 'status-active' : 'status-inactive'}`}>
      {val ? 'Active' : 'Inactive'}
    </span>
  )},
];
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    capacity: 1,
    location: '',
    isActive: true,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await roomApi.getAll();
      setData(res.data);
    } catch (err) {
      toast('Failed to fetch rooms', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selected) {
        await roomApi.update(selected.id, formData);
        toast('Room updated successfully');
      } else {
        await roomApi.create(formData);
        toast('Room created successfully');
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      toast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await roomApi.delete(selected.id);
      toast('Room deleted successfully');
      setDeleteModalOpen(false);
      fetchData();
    } catch (err) {
      toast('Delete failed', 'error');
    }
  };

  const openModal = (item = null) => {
    if (item) {
      setSelected(item);
      setFormData({
        name: item.name || '',
        capacity: item.capacity || 1,
        location: item.location || '',
        isActive: item.isActive ?? true,
      });
    } else {
      setSelected(null);
      setFormData({
        name: '',
        capacity: 1,
        location: '',
        isActive: true,
      });
    }
    setModalOpen(true);
  };

  const openDeleteModal = (item) => {
    setSelected(item);
    setDeleteModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  return (
    <div className="crud-page">
      <Header title="Rooms" onMenuClick={onMenuClick} />
      <div className="crud-content">
        <div className="crud-actions">
          <Button onClick={() => openModal()}>+ Add Room</Button>
        </div>
        <Table
          columns={columns}
          data={data}
          loading={loading}
          onEdit={openModal}
          onDelete={openDeleteModal}
        />
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selected ? 'Edit Room' : 'Add Room'}
      >
        <form onSubmit={handleSubmit} className="crud-form">
          <Input
            label="Room Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Capacity"
            name="capacity"
            type="number"
            value={formData.capacity}
            onChange={handleChange}
            required
          />
          <Input
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Floor 1"
          />
          <div className="input-wrapper">
            <label className="input-label">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />
              Active
            </label>
          </div>
          <div className="form-actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {selected ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Delete"
        size="small"
      >
        <p className="delete-confirm">
          Are you sure you want to delete room <strong>{selected?.name}</strong>?
        </p>
        <div className="form-actions">
          <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}