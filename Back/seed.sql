-- Ejecutar con: psql -U postgres -d pdf -f seed.sql

-- 1. Roles
INSERT INTO roles (id, name) VALUES (1, 'estudiante');
INSERT INTO roles (id, name) VALUES (2, 'tutor_academico');
INSERT INTO roles (id, name) VALUES (3, 'tutor_empresarial');

-- 2. Carrera
INSERT INTO careers (id, name) VALUES (1, 'Desarrollo de Software');

-- 3. Periodo académico
INSERT INTO academic_periods (id, name, start_date, end_date)
VALUES (1, '2025-I', '2025-11-24', '2026-01-23');

-- 4. Empresa
INSERT INTO companies (id, name, ruc, address)
VALUES (1, 'LINKME S.A.S.', '1234567890001', 'Quito, Ecuador');

-- 5. Usuarios (estudiante, tutor académico, tutor empresarial)
INSERT INTO users (id, names, lastnames, cedula, email, password, role_id, active)
VALUES (1, 'Pepito', 'Perez', '1788888888', 'pepito@test.com', '1234', 1, true);

INSERT INTO users (id, names, lastnames, cedula, email, password, role_id, active)
VALUES (2, 'Yolanda', 'Moya', '1700000001', 'ymoya@test.com', '1234', 2, true);

INSERT INTO users (id, names, lastnames, cedula, email, password, role_id, active)
VALUES (3, 'Daniel', 'Navarrete', '1700000002', 'dnavarrete@test.com', '1234', 3, true);

-- 6. Internship (práctica preprofesional)
INSERT INTO internships (
    student_id, teacher_id, tutor_id, company_id, career_id,
    academic_period_id, internship_objective, start_date, end_date, status
) VALUES (
    1, 2, 3, 1, 1, 1,
    'Práctica preprofesional de prueba',
    '2025-11-24', '2026-01-23', 'active'
);

-- 7. Días hábiles de asistencia (lun-vie entre start_date y end_date)
INSERT INTO attendance_records (
    internship_id, date, entry_time, exit_time,
    lunch_time_start, lunch_time_end, total_hours, observations
)
SELECT
    (SELECT id FROM internships ORDER BY id DESC LIMIT 1),
    generate_series::date,
    '08:00:00', '17:00:00',
    '12:00:00', '13:00:00',
    8, ''
FROM generate_series(
    '2025-11-24'::date,
    '2026-01-23'::date,
    '1 day'::interval
) AS generate_series
WHERE EXTRACT(DOW FROM generate_series) NOT IN (0, 6);

-- Verificar
SELECT id AS internship_id FROM internships ORDER BY id DESC LIMIT 1;
SELECT COUNT(*) AS dias_insertados FROM attendance_records
WHERE internship_id = (SELECT id FROM internships ORDER BY id DESC LIMIT 1);