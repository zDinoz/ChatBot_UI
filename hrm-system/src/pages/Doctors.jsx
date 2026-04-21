import { useState, useEffect } from 'react';
import { doctorApi } from '../services/api';
import { Button, Input, Modal, Table, Header, toast } from '../components';
import './CRUDPage.css';

export function Doctors({ onMenuClick }) {
  const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'specialty', label: 'Specialty' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
];
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await doctorApi.getAll();
      setData(res.data);
    } catch (err) {
      toast('Failed to fetch doctors', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selected) {
        await doctorApi.update(selected.id, formData);
        toast('Doctor updated successfully');
      } else {
        await doctorApi.create(formData);
        toast('Doctor created successfully');
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      toast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await doctorApi.delete(selected.id);
      toast('Doctor deleted successfully');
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
        specialty: item.specialty || '',
        email: item.email || '',
        phone: item.phone || '',
      });
    } else {
      setSelected(null);
      setFormData({
        name: '',
        specialty: '',
        email: '',
        phone: '',
      });
    }
    setModalOpen(true);
  };

  const openDeleteModal = (item) => {
    setSelected(item);
    setDeleteModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="crud-page">
      <Header title="Doctors" onMenuClick={onMenuClick} />
      <div className="crud-content">
        <div className="crud-actions">
          <Button onClick={() => openModal()}>+ Add Doctor</Button>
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
        title={selected ? 'Edit Doctor' : 'Add Doctor'}
      >
        <form onSubmit={handleSubmit} className="crud-form">
          <Input
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Specialty"
            name="specialty"
            value={formData.specialty}
            onChange={handleChange}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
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
          Are you sure you want to delete <strong>{selected?.name}</strong>?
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