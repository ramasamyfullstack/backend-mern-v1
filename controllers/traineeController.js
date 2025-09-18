const TraineeModel = require("../models/traineeModel");

// READ (all trainees)
async function getTrainees(req, res) {
  try {
    const trainees = await TraineeModel.find();
    return res.json(trainees);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// READ (by email or name search)
async function getTrainee(req, res) {
  try {
    const searchTerm = req.query.q;
    if (!searchTerm) {
      return res.status(400).json({ error: "Search query is required" });
    }

    const regex = new RegExp(searchTerm, "i");
    const trainees = await TraineeModel.find({
      $or: [{ email: regex }, { name: regex }],
    });

    if (trainees.length === 0) {
      return res.status(404).json({ error: "No trainees found" });
    }

    return res.json(trainees);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// CREATE
async function addATrainee(req, res) {
  try {
    const traineeExist = await TraineeModel.findOne({ email: req.body.email });
    if (traineeExist) {
      return res.status(400).json({ error: "Trainee already exists!" });
    }

    const trainee = new TraineeModel(req.body);
    await trainee.save();

    return res.status(201).json({ message: "Trainee added successfully!" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}



// UPDATE
async function updateTrainee(req, res) {
  try {
    const result = await TraineeModel.updateOne(
      { email: req.body.email },
      { $set: req.body }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Trainee not found!" });
    }

    if (result.modifiedCount === 0) {
      return res.status(400).json({ error: "No changes made" });
    }

    return res.json({ message: "Trainee updated successfully!" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// DELETE
async function deleteTrainee(req, res) {
  try {
    const result = await TraineeModel.deleteOne({ email: req.body.email });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Trainee not found!" });
    }

    return res.json({ message: "Trainee deleted successfully!" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  addATrainee,
  getTrainees,
  getTrainee,
  updateTrainee,
  deleteTrainee,
};
