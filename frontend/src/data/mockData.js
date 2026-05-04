// ==================== DONNÉES MOCK ====================
// Ces données simulent les réponses du backend
// Permet de tester le frontend indépendamment

export const mockStudents = [
    { id: "STD001", firstName: "Amine", lastName: "Benali", email: "amine.benali@univ.edu", phone: "+212600000001", birthDate: "2001-03-15", gender: "M", address: "Casablanca", status: "active", promotion: "L3", filiere: "Informatique", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 14.5, absences: 3, paiementStatus: "paid" },
    { id: "STD002", firstName: "Fatima", lastName: "El Amrani", email: "fatima.elamrani@univ.edu", phone: "+212600000002", birthDate: "2000-07-22", gender: "F", address: "Rabat", status: "active", promotion: "M1", filiere: "Génie Civil", niveau: "Master", inscriptionDate: "2023-09-01", moyenne: 16.2, absences: 1, paiementStatus: "paid" },
    { id: "STD003", firstName: "Youssef", lastName: "Tazi", email: "youssef.tazi@univ.edu", phone: "+212600000003", birthDate: "2002-01-10", gender: "M", address: "Marrakech", status: "active", promotion: "L2", filiere: "Mathématiques", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 11.8, absences: 8, paiementStatus: "pending" },
    { id: "STD004", firstName: "Sara", lastName: "Moussaoui", email: "sara.moussaoui@univ.edu", phone: "+212600000004", birthDate: "2001-11-05", gender: "F", address: "Fès", status: "active", promotion: "L3", filiere: "Informatique", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 17.1, absences: 0, paiementStatus: "paid" },
    { id: "STD005", firstName: "Omar", lastName: "Idrissi", email: "omar.idrissi@univ.edu", phone: "+212600000005", birthDate: "2000-05-18", gender: "M", address: "Tanger", status: "suspended", promotion: "L3", filiere: "Physique", niveau: "Licence", inscriptionDate: "2022-09-01", moyenne: 8.5, absences: 15, paiementStatus: "unpaid" },
    { id: "STD006", firstName: "Laila", lastName: "Bennani", email: "laila.bennani@univ.edu", phone: "+212600000006", birthDate: "2002-09-30", gender: "F", address: "Agadir", status: "active", promotion: "L1", filiere: "Chimie", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 13.4, absences: 4, paiementStatus: "paid" },
    { id: "STD007", firstName: "Karim", lastName: "Fassi", email: "karim.fassi@univ.edu", phone: "+212600000007", birthDate: "2001-12-20", gender: "M", address: "Oujda", status: "active", promotion: "M2", filiere: "Informatique", niveau: "Master", inscriptionDate: "2022-09-01", moyenne: 15.8, absences: 2, paiementStatus: "paid" },
    { id: "STD008", firstName: "Nadia", lastName: "Cherkaoui", email: "nadia.cherkaoui@univ.edu", phone: "+212600000008", birthDate: "2000-08-14", gender: "F", address: "Casablanca", status: "graduated", promotion: "M2", filiere: "Génie Civil", niveau: "Master", inscriptionDate: "2021-09-01", moyenne: 18.2, absences: 0, paiementStatus: "paid" },
    { id: "STD009", firstName: "Hassan", lastName: "Alaoui", email: "hassan.alaoui@univ.edu", phone: "+212600000009", birthDate: "2002-04-25", gender: "M", address: "Rabat", status: "active", promotion: "L2", filiere: "Informatique", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 10.2, absences: 12, paiementStatus: "pending" },
    { id: "STD010", firstName: "Amina", lastName: "Driouch", email: "amina.driouch@univ.edu", phone: "+212600000010", birthDate: "2001-06-08", gender: "F", address: "Meknès", status: "active", promotion: "L3", filiere: "Biologie", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 14.9, absences: 2, paiementStatus: "paid" },
    { id: "STD011", firstName: "Mehdi", lastName: "Bouzidi", email: "mehdi.bouzidi@univ.edu", phone: "+212600000011", birthDate: "2000-02-14", gender: "M", address: "Fès", status: "active", promotion: "L1", filiere: "Physique", niveau: "Licence", inscriptionDate: "2023-09-01", moyenne: 12.1, absences: 6, paiementStatus: "unpaid" },
    { id: "STD012", firstName: "Samira", lastName: "Lahlou", email: "samira.lahlou@univ.edu", phone: "+212600000012", birthDate: "2001-10-03", gender: "F", address: "Tanger", status: "active", promotion: "M1", filiere: "Mathématiques", niveau: "Master", inscriptionDate: "2023-09-01", moyenne: 16.7, absences: 1, paiementStatus: "paid" },
    ];

    export const mockTeachers = [
    { id: "TCH001", firstName: "Prof.", lastName: "Drissi", email: "drissi@univ.edu", phone: "+212611111111", specialite: "Intelligence Artificielle", grade: "Professeur", department: "Informatique", courses: ["Machine Learning", "Deep Learning"], status: "active", hireDate: "2015-09-01" },
    { id: "TCH002", firstName: "Prof.", lastName: "Benkiran", email: "benkiran@univ.edu", phone: "+212611111112", specialite: "Bases de Données", grade: "Maître de Conférences", department: "Informatique", courses: ["Bases de Données Avancées", "NoSQL"], status: "active", hireDate: "2018-09-01" },
    { id: "TCH003", firstName: "Prof.", lastName: "El Fassi", email: "elfassi@univ.edu", phone: "+212611111113", specialite: "Réseaux", grade: "Professeur", department: "Informatique", courses: ["Réseaux Avancés", "Sécurité Informatique"], status: "active", hireDate: "2012-09-01" },
    { id: "TCH004", firstName: "Prof.", lastName: "Moussaoui", email: "moussaoui@univ.edu", phone: "+212611111114", specialite: "Mathématiques Appliquées", grade: "Maître de Conférences", department: "Mathématiques", courses: ["Analyse Numérique", "Probabilités"], status: "active", hireDate: "2019-09-01" },
    { id: "TCH005", firstName: "Prof.", lastName: "Bennani", email: "bennani@univ.edu", phone: "+212611111115", specialite: "Génie Civil", grade: "Professeur", department: "Génie Civil", courses: ["Structure", "Béton Armé"], status: "active", hireDate: "2010-09-01" },
    { id: "TCH006", firstName: "Prof.", lastName: "Cherkaoui", email: "cherkaoui@univ.edu", phone: "+212611111116", specialite: "Physique Quantique", grade: "Maître de Conférences", department: "Physique", courses: ["Mécanique Quantique", "Thermodynamique"], status: "on_leave", hireDate: "2017-09-01" },
];

export const mockFormations = [
    { id: "FRM001", name: "Licence Informatique", filiere: "Informatique", niveau: "Licence", duration: "3 ans", semesters: 6, status: "active", studentsCount: 245, createdAt: "2020-09-01" },
    { id: "FRM002", name: "Master Informatique", filiere: "Informatique", niveau: "Master", duration: "2 ans", semesters: 4, status: "active", studentsCount: 120, createdAt: "2020-09-01" },
    { id: "FRM003", name: "Licence Mathématiques", filiere: "Mathématiques", niveau: "Licence", duration: "3 ans", semesters: 6, status: "active", studentsCount: 180, createdAt: "2020-09-01" },
    { id: "FRM004", name: "Master Génie Civil", filiere: "Génie Civil", niveau: "Master", duration: "2 ans", semesters: 4, status: "active", studentsCount: 95, createdAt: "2020-09-01" },
    { id: "FRM005", name: "Licence Physique", filiere: "Physique", niveau: "Licence", duration: "3 ans", semesters: 6, status: "active", studentsCount: 150, createdAt: "2020-09-01" },
    { id: "FRM006", name: "Licence Chimie", filiere: "Chimie", niveau: "Licence", duration: "3 ans", semesters: 6, status: "active", studentsCount: 110, createdAt: "2020-09-01" },
    { id: "FRM007", name: "Licence Biologie", filiere: "Biologie", niveau: "Licence", duration: "3 ans", semesters: 6, status: "active", studentsCount: 130, createdAt: "2020-09-01" },
];

export const mockCourses = [
    { id: "CRS001", code: "INFO301", name: "Programmation Fonctionnelle", filiere: "Informatique", niveau: "L3", semester: "S5", teacherId: "TCH001", credits: 4, hours: 42, type: "Cours/TD" },
    { id: "CRS002", code: "INFO302", name: "Bases de Données Avancées", filiere: "Informatique", niveau: "L3", semester: "S5", teacherId: "TCH002", credits: 5, hours: 56, type: "Cours/TD/TP" },
    { id: "CRS003", code: "INFO303", name: "Réseaux Avancés", filiere: "Informatique", niveau: "L3", semester: "S5", teacherId: "TCH003", credits: 4, hours: 42, type: "Cours/TD" },
    { id: "CRS004", code: "MATH201", name: "Analyse Numérique", filiere: "Mathématiques", niveau: "L2", semester: "S3", teacherId: "TCH004", credits: 5, hours: 56, type: "Cours/TD" },
    { id: "CRS005", code: "GC401", name: "Structure", filiere: "Génie Civil", niveau: "M1", semester: "S7", teacherId: "TCH005", credits: 6, hours: 60, type: "Cours/TD/TP" },
    { id: "CRS006", code: "PHYS101", name: "Mécanique Quantique", filiere: "Physique", niveau: "L3", semester: "S5", teacherId: "TCH006", credits: 5, hours: 56, type: "Cours/TD" },
];

export const mockGrades = [
    { id: "GRD001", studentId: "STD001", courseId: "CRS001", courseName: "Programmation Fonctionnelle", noteCC: 14, noteExam: 15, moyenne: 14.6, semester: "S5", academicYear: "2023-2024", status: "valid" },
    { id: "GRD002", studentId: "STD001", courseId: "CRS002", courseName: "Bases de Données Avancées", noteCC: 16, noteExam: 13, moyenne: 14.2, semester: "S5", academicYear: "2023-2024", status: "valid" },
    { id: "GRD003", studentId: "STD002", courseId: "CRS005", courseName: "Structure", noteCC: 18, noteExam: 17, moyenne: 17.4, semester: "S7", academicYear: "2023-2024", status: "valid" },
    { id: "GRD004", studentId: "STD003", courseId: "CRS004", courseName: "Analyse Numérique", noteCC: 10, noteExam: 8, moyenne: 8.8, semester: "S3", academicYear: "2023-2024", status: "anomaly" },
    { id: "GRD005", studentId: "STD004", courseId: "CRS001", courseName: "Programmation Fonctionnelle", noteCC: 19, noteExam: 18, moyenne: 18.4, semester: "S5", academicYear: "2023-2024", status: "valid" },
    { id: "GRD006", studentId: "STD005", courseId: "CRS006", courseName: "Mécanique Quantique", noteCC: 7, noteExam: 5, moyenne: 5.8, semester: "S5", academicYear: "2023-2024", status: "anomaly" },
    { id: "GRD007", studentId: "STD007", courseId: "CRS001", courseName: "Programmation Fonctionnelle", noteCC: 15, noteExam: 16, moyenne: 15.6, semester: "S5", academicYear: "2023-2024", status: "valid" },
    { id: "GRD008", studentId: "STD008", courseId: "CRS005", courseName: "Structure", noteCC: 19, noteExam: 19, moyenne: 19.0, semester: "S7", academicYear: "2023-2024", status: "valid" },
    { id: "GRD009", studentId: "STD009", courseId: "CRS001", courseName: "Programmation Fonctionnelle", noteCC: 9, noteExam: 7, moyenne: 7.8, semester: "S5", academicYear: "2023-2024", status: "anomaly" },
    { id: "GRD010", studentId: "STD010", courseId: "CRS002", courseName: "Bases de Données Avancées", noteCC: 14, noteExam: 16, moyenne: 15.2, semester: "S5", academicYear: "2023-2024", status: "valid" },
];

export const mockAbsences = [
    { id: "ABS001", studentId: "STD001", courseId: "CRS001", date: "2024-01-15", duration: 2, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS002", studentId: "STD001", courseId: "CRS002", date: "2024-02-20", duration: 2, type: "justified", justification: "Certificat médical", status: "justified" },
    { id: "ABS003", studentId: "STD001", courseId: "CRS003", date: "2024-03-10", duration: 2, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS004", studentId: "STD003", courseId: "CRS004", date: "2024-01-20", duration: 4, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS005", studentId: "STD003", courseId: "CRS004", date: "2024-02-15", duration: 2, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS006", studentId: "STD003", courseId: "CRS004", date: "2024-03-05", duration: 2, type: "justified", justification: "Rendez-vous médical", status: "justified" },
    { id: "ABS007", studentId: "STD005", courseId: "CRS006", date: "2024-01-10", duration: 2, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS008", studentId: "STD005", courseId: "CRS006", date: "2024-02-05", duration: 4, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS009", studentId: "STD005", courseId: "CRS006", date: "2024-03-01", duration: 2, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS010", studentId: "STD009", courseId: "CRS001", date: "2024-01-25", duration: 2, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS011", studentId: "STD009", courseId: "CRS001", date: "2024-02-18", duration: 4, type: "unjustified", justification: null, status: "unjustified" },
    { id: "ABS012", studentId: "STD009", courseId: "CRS001", date: "2024-03-12", duration: 2, type: "justified", justification: "Décès famille", status: "justified" },
];

export const mockPayments = [
    { id: "PAY001", studentId: "STD001", amount: 3500, type: "inscription", date: "2023-09-05", status: "paid", method: "virement", reference: "VIR-2023-001" },
    { id: "PAY002", studentId: "STD002", amount: 4500, type: "inscription", date: "2023-09-03", status: "paid", method: "espèces", reference: "ESP-2023-002" },
    { id: "PAY003", studentId: "STD003", amount: 3500, type: "inscription", date: "2023-09-10", status: "pending", method: null, reference: null },
    { id: "PAY004", studentId: "STD004", amount: 3500, type: "inscription", date: "2023-09-02", status: "paid", method: "chèque", reference: "CHQ-2023-004" },
    { id: "PAY005", studentId: "STD005", amount: 3500, type: "inscription", date: "2023-09-15", status: "unpaid", method: null, reference: null },
    { id: "PAY006", studentId: "STD006", amount: 3500, type: "inscription", date: "2023-09-04", status: "paid", method: "virement", reference: "VIR-2023-006" },
    { id: "PAY007", studentId: "STD007", amount: 5500, type: "inscription", date: "2023-09-01", status: "paid", method: "virement", reference: "VIR-2023-007" },
    { id: "PAY008", studentId: "STD008", amount: 5500, type: "inscription", date: "2023-09-01", status: "paid", method: "virement", reference: "VIR-2023-008" },
    { id: "PAY009", studentId: "STD009", amount: 3500, type: "inscription", date: "2023-09-12", status: "pending", method: null, reference: null },
    { id: "PAY010", studentId: "STD010", amount: 3500, type: "inscription", date: "2023-09-06", status: "paid", method: "espèces", reference: "ESP-2023-010" },
    { id: "PAY011", studentId: "STD011", amount: 3500, type: "inscription", date: "2023-09-08", status: "unpaid", method: null, reference: null },
    { id: "PAY012", studentId: "STD012", amount: 4500, type: "inscription", date: "2023-09-03", status: "paid", method: "chèque", reference: "CHQ-2023-012" },
];

export const mockSchedules = [
    { id: "SCH001", courseId: "CRS001", courseName: "Programmation Fonctionnelle", teacherId: "TCH001", day: "Lundi", startTime: "08:00", endTime: "10:00", room: "Amphi A", group: "G1", type: "Cours" },
    { id: "SCH002", courseId: "CRS001", courseName: "Programmation Fonctionnelle", teacherId: "TCH001", day: "Lundi", startTime: "10:00", endTime: "12:00", room: "Salle 201", group: "G1", type: "TD" },
    { id: "SCH003", courseId: "CRS002", courseName: "Bases de Données Avancées", teacherId: "TCH002", day: "Mardi", startTime: "08:00", endTime: "10:00", room: "Amphi B", group: "G1", type: "Cours" },
    { id: "SCH004", courseId: "CRS002", courseName: "Bases de Données Avancées", teacherId: "TCH002", day: "Mercredi", startTime: "14:00", endTime: "16:00", room: "Lab Info 1", group: "G1", type: "TP" },
    { id: "SCH005", courseId: "CRS003", courseName: "Réseaux Avancés", teacherId: "TCH003", day: "Jeudi", startTime: "08:00", endTime: "10:00", room: "Amphi A", group: "G1", type: "Cours" },
    { id: "SCH006", courseId: "CRS004", courseName: "Analyse Numérique", teacherId: "TCH004", day: "Vendredi", startTime: "10:00", endTime: "12:00", room: "Salle 305", group: "G1", type: "Cours" },
    { id: "SCH007", courseId: "CRS005", courseName: "Structure", teacherId: "TCH005", day: "Lundi", startTime: "14:00", endTime: "16:00", room: "Amphi C", group: "G1", type: "Cours" },
    { id: "SCH008", courseId: "CRS006", courseName: "Mécanique Quantique", teacherId: "TCH006", day: "Mardi", startTime: "10:00", endTime: "12:00", room: "Salle 401", group: "G1", type: "Cours" },
];

export const mockInscriptions = [
    { id: "INS001", studentId: "STD001", formationId: "FRM001", academicYear: "2023-2024", semester: "S5", date: "2023-09-01", status: "validated", validatedBy: "Admin", validationDate: "2023-09-02" },
    { id: "INS002", studentId: "STD002", formationId: "FRM004", academicYear: "2023-2024", semester: "S7", date: "2023-09-01", status: "validated", validatedBy: "Admin", validationDate: "2023-09-02" },
    { id: "INS003", studentId: "STD003", formationId: "FRM003", academicYear: "2023-2024", semester: "S3", date: "2023-09-01", status: "pending", validatedBy: null, validationDate: null },
    { id: "INS004", studentId: "STD004", formationId: "FRM001", academicYear: "2023-2024", semester: "S5", date: "2023-09-01", status: "validated", validatedBy: "Admin", validationDate: "2023-09-02" },
    { id: "INS005", studentId: "STD005", formationId: "FRM005", academicYear: "2023-2024", semester: "S5", date: "2023-09-01", status: "validated", validatedBy: "Admin", validationDate: "2023-09-02" },
];

// Statistiques pour le tableau de bord
export const mockDashboardStats = {
    totalStudents: 1250,
    totalTeachers: 48,
    totalFormations: 12,
    totalCourses: 86,
    tauxReussite: 78.5,
    tauxAbsenteisme: 8.2,
    montantTotalPerçu: 4250000,
    montantTotalAttendu: 4800000,
    etudiantsRisque: 45,
    inscriptionsEnAttente: 23,
    repartitionFilieres: [
        { name: "Informatique", value: 365, color: "#3b82f6" },
        { name: "Mathématiques", value: 180, color: "#10b981" },
        { name: "Physique", value: 150, color: "#f59e0b" },
        { name: "Chimie", value: 110, color: "#ef4444" },
        { name: "Biologie", value: 130, color: "#8b5cf6" },
        { name: "Génie Civil", value: 95, color: "#06b6d4" },
        { name: "Autres", value: 220, color: "#6b7280" },
    ],
    evolutionReussite: [
        { year: "2019-2020", taux: 72.3 },
        { year: "2020-2021", taux: 74.1 },
        { year: "2021-2022", taux: 75.8 },
        { year: "2022-2023", taux: 77.2 },
        { year: "2023-2024", taux: 78.5 },
    ],
    paiementsParMois: [
        { mois: "Sep", montant: 850000, attendu: 900000 },
        { mois: "Oct", montant: 420000, attendu: 450000 },
        { mois: "Nov", montant: 380000, attendu: 400000 },
        { mois: "Déc", montant: 350000, attendu: 380000 },
        { mois: "Jan", montant: 320000, attendu: 350000 },
        { mois: "Fév", montant: 290000, attendu: 320000 },
        { mois: "Mar", montant: 280000, attendu: 300000 },
        { mois: "Avr", montant: 260000, attendu: 280000 },
        { mois: "Mai", montant: 250000, attendu: 270000 },
        { mois: "Juin", montant: 240000, attendu: 250000 },
    ],
    topPerformers: [
        { name: "Nadia Cherkaoui", moyenne: 18.2, filiere: "Génie Civil" },
        { name: "Sara Moussaoui", moyenne: 17.1, filiere: "Informatique" },
        { name: "Fatima El Amrani", moyenne: 16.2, filiere: "Génie Civil" },
        { name: "Samira Lahlou", moyenne: 16.7, filiere: "Mathématiques" },
        { name: "Karim Fassi", moyenne: 15.8, filiere: "Informatique" },
    ],
    studentsAtRisk: [
        { name: "Omar Idrissi", moyenne: 8.5, absences: 15, filiere: "Physique" },
        { name: "Hassan Alaoui", moyenne: 10.2, absences: 12, filiere: "Informatique" },
        { name: "Youssef Tazi", moyenne: 11.8, absences: 8, filiere: "Mathématiques" },
        { name: "Mehdi Bouzidi", moyenne: 12.1, absences: 6, filiere: "Physique" },
        { name: "Laila Bennani", moyenne: 13.4, absences: 4, filiere: "Chimie" },
    ],
};