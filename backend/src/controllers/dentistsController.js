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

exports.listDentists = async (_req, res) =>
  handleSupabase(() =>
    supabase
      .from('dentists')
      .select('*')
      .order('name', { ascending: true })
  , res);

exports.getDentist = async (req, res) => {
  const { id } = req.params;
  return handleSupabase(() =>
    supabase
      .from('dentists')
      .select('*')
      .eq('id', id)
      .single()
  , res);
};

exports.createDentist = async (req, res) => {
  const { name, specialization } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  return handleSupabase(() =>
    supabase
      .from('dentists')
      .insert({ name, specialization })
      .select('*')
      .single()
  , res);
};

exports.updateDentist = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;

  return handleSupabase(() =>
    supabase
      .from('dentists')
      .update(payload)
      .eq('id', id)
      .select('*')
      .single()
  , res);
};

exports.deleteDentist = async (req, res) => {
  const { id } = req.params;

  return handleSupabase(() =>
    supabase
      .from('dentists')
      .delete()
      .eq('id', id)
      .select('id')
      .single()
  , res);
};
