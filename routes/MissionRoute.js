const express = require('express');
const router = express.Router();
const {
  createMission,
  startMission,
  completeMission,
  cancelMission,
  getMissions,
  getMissionById,
  getMissionsByRobot,
  updateMission,
  deleteMission,
  getNextMissionForRobot,getHistory
} = require('../controller/MissionController');

/* ===================== RESPONSABLE ROUTES ===================== */
// Créer une mission
router.post('/', createMission);

// Commencer une mission
router.put('/start/:id', startMission);

// Compléter une mission
router.put('/complete/:id', completeMission);

// Annuler une mission
router.put('/cancel/:id', cancelMission);

// Modifier une mission
router.put('/:id', updateMission);

// Supprimer une mission
router.delete('/:id', deleteMission);


/* ===================== ADMIN ROUTES ===================== */
// Obtenir toutes les missions
router.get('/', getMissions);

// Obtenir une mission par ID
router.get('/:id', getMissionById);

// Obtenir toutes les missions d’un robot
router.get('/robot/:robotId', getMissionsByRobot);

/* ===================== robot ROUTES ===================== */
router.get('/robot/:robotId/next', getNextMissionForRobot);

router.get("/history",getHistory);


module.exports = router;