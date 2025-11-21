-- Services table
create table if not exists public.services (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  price numeric(10,2) not null,
  is_active boolean not null default true,
  inserted_at timestamptz default now()
);

-- Dentists table
create table if not exists public.dentists (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  specialization text,
  inserted_at timestamptz default now()
);

-- Patients table
create table if not exists public.patients (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  age int,
  contact text,
  inserted_at timestamptz default now()
);

-- Appointments table
create table if not exists public.appointments (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  dentist_id uuid not null references public.dentists(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete restrict,
  date date not null,
  time time not null,
  status text not null default 'scheduled' check (status in ('scheduled','completed','cancelled','no_show','rescheduled')),
  inserted_at timestamptz default now()
);

create index if not exists appointments_date_idx on public.appointments (date, time);
create index if not exists appointments_patient_idx on public.appointments (patient_id);
create index if not exists appointments_dentist_idx on public.appointments (dentist_id);
