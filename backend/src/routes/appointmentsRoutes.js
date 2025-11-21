const express = require('express');
const {
  listAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  cancelAppointment,
  deleteAppointment
} = require('../controllers/appointmentsController');

const router = express.Router();

router.get('/', listAppointments);
router.get('/:id', getAppointment);
router.post('/', createAppointment);
router.put('/:id', updateAppointment);
router.patch('/:id/cancel', cancelAppointment);
router.delete('/:id', deleteAppointment);

module.exports = router;
