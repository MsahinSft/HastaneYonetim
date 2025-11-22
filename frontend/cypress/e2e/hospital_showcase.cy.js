describe('Hastane Yönetim Sistemi Vitrin Testi', () => {
    it('Yeni randevu eklemeli ve listede göstermeli', () => {
        let getCount = 0;
        const patientName = 'Ahmet Yılmaz';
        const doctorName = 'Dr. Ayşe Kaya';
        const futureDate = '2025-12-31T10:00';

        // Dynamic GET Mock
        cy.intercept('GET', 'http://localhost:3000/appointments', (req) => {
            getCount++;
            if (getCount === 1) {
                req.reply({ statusCode: 200, body: [] });
            } else {
                req.reply({
                    statusCode: 200,
                    body: [{
                        id: 1,
                        patient_name: patientName,
                        doctor_name: doctorName,
                        appointment_date: futureDate,
                        status: 'Confirmed'
                    }]
                });
            }
        }).as('getAppointments');

        // POST Mock
        cy.intercept('POST', 'http://localhost:3000/appointments', (req) => {
            req.reply({
                statusCode: 201,
                body: {
                    id: 1,
                    patient_name: req.body.patient_name,
                    doctor_name: req.body.doctor_name,
                    appointment_date: req.body.appointment_date,
                    status: req.body.status
                }
            });
        }).as('createAppointment');

        // 1. Sayfayı aç
        cy.visit('/');
        cy.contains('Hastane Yönetim Sistemi').should('be.visible');
        cy.wait(3000); // Video için bekleme

        // 2. Başlangıç kontrolü
        cy.get('.card-title').contains('Randevu Oluştur');
        cy.wait(2000);

        // 3. Formu doldur
        cy.get('input[name="patient_name"]').type(patientName);
        cy.wait(2000);

        cy.get('input[name="doctor_name"]').type(doctorName);
        cy.wait(2000);

        cy.get('input[name="appointment_date"]').type(futureDate);
        cy.wait(2000);

        cy.get('select[name="status"]').select('Onaylandı');
        cy.wait(2000);

        // 4. Kaydet
        cy.contains('button', 'Kaydet').click();

        // 5. Doğrula
        cy.wait('@createAppointment');
        cy.wait('@getAppointments'); // Wait for the re-fetch

        cy.on('window:alert', (str) => {
            expect(str).to.equal('Randevu başarıyla eklendi!');
        });

        // Listede kontrol et
        cy.contains(patientName).should('be.visible');
        cy.contains(doctorName).should('be.visible');
        cy.contains('Onaylandı').should('be.visible');

        // 6. Video süresini 30 saniyeye tamamlamak için bekle
        cy.log('Video süresi için bekleniyor...');
        cy.wait(15000);
    });
});
