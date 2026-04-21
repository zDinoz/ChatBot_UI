import { useState, useEffect } from 'react';
import { appointmentApi, doctorApi, patientApi, roomApi } from '../services/api';
import { Button, Input, Select, Modal, Table, Header, toast } from '../components';
import './CRUDPage.css';

export function Appointments({ onMenuClick }) {
  const statusLabels = {
    scheduled: 'Scheduled',
    completed: 'Completed',
    cancelled: 'Cancelled',
    pending: 'Pending',
  };

  const [data, setData] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns = [
  { key: 'id', label: 'ID' },
  { key: 'patientId', label: 'Patient Name', render: (val) => patients.find(p => p.id === val)?.name || val },
  { key: 'doctorId', label: 'Doctor Name', render: (val) => doctors.find(d => d.id === val)?.name || val },
  { key: 'roomId', label: 'Room', render: (val) => rooms.find(r => r.id === val)?.name || val },
  { key: 'appointmentDate', label: 'Appointment Date', render: (val) => val ? val.replace('T', ' ').split('.')[0] : '' },
  { 
    key: 'status', 
    label: 'Status',
    render: (val) => (
      <span className={`status-badge status-${val}`}>{statusLabels[val] || val}</span>
    )
  },
  { key: 'notes', label: 'Notes' },
  ];
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    roomId: '',
    appointmentDate: '',
    status: 'scheduled',
    notes: '',
  });

  useEffect(() => {
    fetchData();
    fetchDoctors();
    fetchPatients();
    fetchRooms();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await appointmentApi.getAll();
      setData(res.data);
    } catch (err) {
      toast('Failed to fetch appointments', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await doctorApi.getAll();
      setDoctors(res.data);
    } catch (err) {
      console.error('Failed to fetch doctors', err);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await patientApi.getAll();
      setPatients(res.data);
    } catch (err) {
      console.error('Failed to fetch patients', err);
    }
  };

  const fetchRooms = async () => {
    try {
      const res = await roomApi.getAll();
      setRooms(res.data);
    } catch (err) {
      console.error('Failed to fetch rooms', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selected) {
        await appointmentApi.update(selected.id, formData);
        toast('Appointment updated successfully');
      } else {
        await appointmentApi.create(formData);
        toast('Appointment created successfully');
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      toast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await appointmentApi.delete(selected.id);
      toast('Appointment deleted successfully');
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
        patientId: item.patientId || '',
        doctorId: item.doctorId || '',
        roomId: item.roomId || '',
        appointmentDate: item.appointmentDate ? item.appointmentDate.replace(' ', 'T').split('.')[0] : '',
        status: item.status || 'scheduled',
        notes: item.notes || '',
      });
    } else {
      setSelected(null);
      setFormData({
        patientId: '',
        doctorId: '',
        roomId: '',
        appointmentDate: '',
        status: 'scheduled',
        notes: '',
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
      <Header title="Appointments" onMenuClick={onMenuClick} />
      <div className="crud-content">
        <div className="crud-actions">
          <Button onClick={() => openModal()}>+ Add Appointment</Button>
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
        title={selected ? 'Edit Appointment' : 'Add Appointment'}
      >
        <form onSubmit={handleSubmit} className="crud-form">
          <Select
            label="Patient"
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            options={[
              { value: '', label: 'Select Patient' },
              ...patients.map((p) => ({ value: p.id, label: p.name })),
            ]}
            required
          />
          <Select
            label="Doctor"
            name="doctorId"
            value={formData.doctorId}
            onChange={handleChange}
            options={[
              { value: '', label: 'Select Doctor' },
              ...doctors.map((d) => ({ value: d.id, label: d.name })),
            ]}
            required
          />
          <Select
            label="Room"
            name="roomId"
            value={formData.roomId}
            onChange={handleChange}
            options={[
              { value: '', label: 'Select Room' },
              ...rooms.map((r) => ({ value: r.id, label: r.name })),
            ]}
          />
          <Input
            label="Appointment Date"
            name="appointmentDate"
            type="datetime-local"
            value={formData.appointmentDate}
            onChange={handleChange}
            required
          />
          <Select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={[
              { value: 'scheduled', label: 'Scheduled' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
              { value: 'pending', label: 'Pending' },
            ]}
          />
          <Input
            label="Notes"
            name="notes"
            value={formData.notes}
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
          Are you sure you want to delete this appointment?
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