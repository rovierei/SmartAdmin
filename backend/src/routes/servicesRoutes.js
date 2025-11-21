const express = require('express');
const {
  listServices,
  createService,
  updateService,
  toggleService
} = require('../controllers/servicesController');

const router = express.Router();

router.get('/', listServices);
router.post('/', createService);
router.put('/:id', updateService);
router.patch('/:id/toggle', toggleService);

module.exports = router;
