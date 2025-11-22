import React from 'react';

const AppointmentList = ({ appointments }) => {
    return (
        <div className="card">
            <h2 className="card-title">Randevu Listesi</h2>
            <div className="table-container">
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Hasta Adı</th>
                            <th>Doktor</th>
                            <th>Randevu Tarihi</th>
                            <th>Durum</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length > 0 ? (
                            appointments.map((app) => (
                                <tr key={app.id}>
                                    <td>{app.id}</td>
                                    <td>{app.patient_name}</td>
                                    <td>{app.doctor_name}</td>
                                    <td>{new Date(app.appointment_date).toLocaleString('tr-TR')}</td>
                                    <td>
                                        <span className={`status-badge ${app.status.toLowerCase()}`}>
                                            {app.status === 'Pending' ? 'Bekliyor' :
                                                app.status === 'Confirmed' ? 'Onaylandı' :
                                                    app.status === 'Cancelled' ? 'İptal' : app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no-data">Randevu bulunamadı.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AppointmentList;
