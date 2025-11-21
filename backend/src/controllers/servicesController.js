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

exports.listServices = async (_req, res) =>
  handleSupabase(() =>
    supabase
      .from('services')
      .select('*')
      .order('is_active', { ascending: false })
      .order('name', { ascending: true })
  , res);

exports.createService = async (req, res) => {
  const { name, price, is_active = true } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  return handleSupabase(() =>
    supabase
      .from('services')
      .insert({ name, price, is_active })
      .select('*')
      .single()
  , res);
};

exports.updateService = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;

  return handleSupabase(() =>
    supabase
      .from('services')
      .update(payload)
      .eq('id', id)
      .select('*')
      .single()
  , res);
};

exports.toggleService = async (req, res) => {
  const { id } = req.params;
  const { is_active } = req.body;

  if (typeof is_active !== 'boolean') {
    return res.status(400).json({ error: 'is_active must be boolean' });
  }

  return handleSupabase(() =>
    supabase
      .from('services')
      .update({ is_active })
      .eq('id', id)
      .select('*')
      .single()
  , res);
};
