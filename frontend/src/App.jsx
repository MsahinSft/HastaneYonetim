import React, { useEffect, useState } from 'react';
import api from './api';
import AppointmentList from './components/AppointmentList';
import AppointmentForm from './components/AppointmentForm';
import './index.css';

function App() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const response = await api.get('/appointments');
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">🏥 Hastane Yönetim Sistemi</div>
      </header>
      <main className="main-content">
        <div className="grid-container">
          <div className="form-section">
            <AppointmentForm onAppointmentAdded={fetchAppointments} />
          </div>
          <div className="list-section">
            <AppointmentList appointments={appointments} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
