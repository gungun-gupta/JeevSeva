import RescueTask from '../models/RescueTask.js';
import PetReport from '../models/PetReport.js';

// @desc    Accept a rescue task
// @route   POST /api/tasks/:reportId
export const acceptRescueTask = async (req, res) => {
  try {
    const report = await PetReport.findById(req.params.reportId);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    report.status = 'accepted';
    await report.save();

    const task = new RescueTask({
      report: report._id,
      volunteer: req.user._id,
      status: 'accepted',
      activityLog: [{ description: 'Task accepted', updatedBy: req.user._id }]
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update rescue task status
// @route   PUT /api/tasks/:id
export const updateRescueTaskStatus = async (req, res) => {
  try {
    const { status, description } = req.body;
    const task = await RescueTask.findById(req.params.id);

    if (task) {
      task.status = status;
      task.activityLog.push({ description, updatedBy: req.user._id });
      await task.save();

      const report = await PetReport.findById(task.report);
      if (report) {
        report.status = status;
        await report.save();
      }

      res.json(task);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
