const express = require('express');
const {
  listDentists,
  getDentist,
  createDentist,
  updateDentist,
  deleteDentist
} = require('../controllers/dentistsController');

const router = express.Router();

router.get('/', listDentists);
router.get('/:id', getDentist);
router.post('/', createDentist);
router.put('/:id', updateDentist);
router.delete('/:id', deleteDentist);

module.exports = router;
