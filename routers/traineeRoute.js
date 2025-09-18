const router = require('express').Router();
const traineeController = require('../controllers/traineeController')

router.get('/readAllTrainees', traineeController.getTrainees);
router.post('/readATrainee', traineeController.getTrainee);
router.post('/addATrainee', traineeController.addATrainee);
router.put('/updateATrainee', traineeController.updateTrainee);
router.delete('/updateATrainee', traineeController.deleteTrainee);

module.exports = router;
