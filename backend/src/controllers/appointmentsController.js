const { supabase } = require('../config/supabaseClient');

const BASE_SELECT = `id, date, time, status, patient_id, dentist_id, service_id,
  patients:patient_id ( id, name, age, contact ),
  dentists:dentist_id ( id, name, specialization ),
  services:service_id ( id, name, price, is_active )`;

async function handleSupabase(fn, res) {
  try {
    const { data, error } = await fn();
    if (error) {
      console.error('Supabase error:', error);
      return res.status(400).json({ error: error.message });
    }
    return res.json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
}

exports.listAppointments = async (req, res) => {
  const { status, date } = req.query;

  return handleSupabase(() => {
    let query = supabase
      .from('appointments')
      .select(BASE_SELECT)
      .order('date', { ascending: true })
      .order('time', { ascending: true });

    if (status) {
      query = query.eq('status', status);
    }
    if (date) {
      query = query.eq('date', date);
    }

    return query;
  }, res);
};

exports.getAppointment = async (req, res) => {
  const { id } = req.params;
  return handleSupabase(() =>
    supabase
      .from('appointments')
      .select(BASE_SELECT)
      .eq('id', id)
      .single()
  , res);
};

exports.createAppointment = async (req, res) => {
  const { patient_id, dentist_id, date, time, service_id, status = 'scheduled' } = req.body;

  if (!patient_id || !dentist_id || !date || !time || !service_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  return handleSupabase(() =>
    supabase
      .from('appointments')
      .insert({ patient_id, dentist_id, date, time, service_id, status })
      .select(BASE_SELECT)
      .single()
  , res);
};

exports.updateAppointment = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;

  return handleSupabase(() =>
    supabase
      .from('appointments')
      .update(payload)
      .eq('id', id)
      .select(BASE_SELECT)
      .single()
  , res);
};

exports.cancelAppointment = async (req, res) => {
  const { id } = req.params;

  return handleSupabase(() =>
    supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id)
      .select(BASE_SELECT)
      .single()
  , res);
};

exports.deleteAppointment = async (req, res) => {
  const { id } = req.params;

  return handleSupabase(() =>
    supabase
      .from('appointments')
      .delete()
      .eq('id', id)
      .select('id')
      .single()
  , res);
};
