import { useState, useEffect } from 'react';
import { patientApi } from '../services/api';
import { Button, Input, Modal, Table, Header, toast } from '../components';
import './CRUDPage.css';

export function Patients({ onMenuClick }) {
  const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'dateOfBirth', label: 'Date of Birth', render: (val) => val ? val.split('T')[0] : '' },
  { key: 'address', label: 'Address' },
];
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await patientApi.getAll();
      setData(res.data);
    } catch (err) {
      toast('Failed to fetch patients', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selected) {
        await patientApi.update(selected.id, formData);
        toast('Patient updated successfully');
      } else {
        await patientApi.create(formData);
        toast('Patient created successfully');
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      toast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await patientApi.delete(selected.id);
      toast('Patient deleted successfully');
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
        email: item.email || '',
        phone: item.phone || '',
        dateOfBirth: item.dateOfBirth ? item.dateOfBirth.split('T')[0] : '',
        address: item.address || '',
      });
    } else {
      setSelected(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: '',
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
      <Header title="Patients" onMenuClick={onMenuClick} />
      <div className="crud-content">
        <div className="crud-actions">
          <Button onClick={() => openModal()}>+ Add Patient</Button>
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
        title={selected ? 'Edit Patient' : 'Add Patient'}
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
          <Input
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
          />
          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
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