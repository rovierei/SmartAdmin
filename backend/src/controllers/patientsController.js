const { supabase } = require('../config/supabaseClient');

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

exports.listPatients = async (_req, res) =>
  handleSupabase(() =>
    supabase
      .from('patients')
      .select('*')
      .order('name', { ascending: true })
  , res);

exports.getPatient = async (req, res) => {
  const { id } = req.params;
  return handleSupabase(() =>
    supabase
      .from('patients')
      .select('*')
      .eq('id', id)
      .single()
  , res);
};

exports.createPatient = async (req, res) => {
  const { name, age, contact } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  return handleSupabase(() =>
    supabase
      .from('patients')
      .insert({ name, age, contact })
      .select('*')
      .single()
  , res);
};

exports.updatePatient = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;

  return handleSupabase(() =>
    supabase
      .from('patients')
      .update(payload)
      .eq('id', id)
      .select('*')
      .single()
  , res);
};

exports.deletePatient = async (req, res) => {
  const { id } = req.params;

  return handleSupabase(() =>
    supabase
      .from('patients')
      .delete()
      .eq('id', id)
      .select('id')
      .single()
  , res);
};
