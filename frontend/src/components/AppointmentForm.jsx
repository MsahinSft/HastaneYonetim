import React, { useState } from 'react';
import api from '../api';

const AppointmentForm = ({ onAppointmentAdded }) => {
    const [formData, setFormData] = useState({
        patient_name: '',
        doctor_name: '',
        appointment_date: '',
        status: 'Pending'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/appointments', formData);
            onAppointmentAdded();
            setFormData({
                patient_name: '',
                doctor_name: '',
                appointment_date: '',
                status: 'Pending'
            });
            alert('Randevu başarıyla eklendi!');
        } catch (error) {
            console.error('Randevu eklenirken hata oluştu:', error);
            alert('Randevu eklenemedi.');
        }
    };

    return (
        <div className="card form-card">
            <h2 className="card-title">Randevu Oluştur</h2>
            <form onSubmit={handleSubmit} className="appointment-form">
                <div className="form-group">
                    <label>Hasta Adı</label>
                    <input
                        type="text"
                        name="patient_name"
                        value={formData.patient_name}
                        onChange={handleChange}
                        required
                        placeholder="Ad Soyad giriniz"
                    />
                </div>
                <div className="form-group">
                    <label>Doktor</label>
                    <input
                        type="text"
                        name="doctor_name"
                        value={formData.doctor_name}
                        onChange={handleChange}
                        required
                        placeholder="Doktor adı giriniz"
                    />
                </div>
                <div className="form-group">
                    <label>Randevu Tarihi</label>
                    <input
                        type="datetime-local"
                        name="appointment_date"
                        value={formData.appointment_date}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Durum</label>
                    <select name="status" value={formData.status} onChange={handleChange}>
                        <option value="Pending">Bekliyor</option>
                        <option value="Confirmed">Onaylandı</option>
                        <option value="Cancelled">İptal Edildi</option>
                    </select>
                </div>
                <button type="submit" className="btn-primary">Kaydet</button>
            </form>
        </div>
    );
};

export default AppointmentForm;
