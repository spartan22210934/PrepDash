import { Curriculum, UserProgress } from '../models/Curriculum.js';

// @desc    Get all curriculum modules
// @route   GET /api/curriculum
// @access  Private
export const getCurriculum = async (req, res, next) => {
  try {
    const modules = await Curriculum.find().sort({ order: 1 });

    // Get user progress for each module
    const modulesWithProgress = await Promise.all(
      modules.map(async (module) => {
        const progress = await UserProgress.findOne({
          user: req.user.id,
          curriculum: module._id
        });

        return {
          ...module.toObject(),
          progress: progress ? progress.progress : 0,
          completedVideos: progress ? progress.completedVideos.length : 0,
          totalVideos: module.videoLinks.length
        };
      })
    );

    res.status(200).json({
      success: true,
      data: modulesWithProgress
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single module
// @route   GET /api/curriculum/:id
// @access  Private
export const getModule = async (req, res, next) => {
  try {
    const module = await Curriculum.findById(req.params.id);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    const progress = await UserProgress.findOne({
      user: req.user.id,
      curriculum: module._id
    });

    res.status(200).json({
      success: true,
      data: {
        ...module.toObject(),
        progress: progress ? progress.progress : 0,
        completedVideos: progress ? progress.completedVideos : []
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update module progress
// @route   PUT /api/curriculum/:id/progress
// @access  Private
export const updateProgress = async (req, res, next) => {
  try {
    const { videoId } = req.body;
    const module = await Curriculum.findById(req.params.id);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: 'Module not found'
      });
    }

    let userProgress = await UserProgress.findOne({
      user: req.user.id,
      curriculum: module._id
    });

    if (!userProgress) {
      userProgress = await UserProgress.create({
        user: req.user.id,
        curriculum: module._id,
        completedVideos: [videoId],
        progress: (1 / module.videoLinks.length) * 100
      });
    } else {
      if (!userProgress.completedVideos.includes(videoId)) {
        userProgress.completedVideos.push(videoId);
        userProgress.progress = (userProgress.completedVideos.length / module.videoLinks.length) * 100;
        await userProgress.save();
      }
    }

    res.status(200).json({
      success: true,
      data: userProgress
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create curriculum module (Admin only)
// @route   POST /api/curriculum
// @access  Private/Admin
export const createModule = async (req, res, next) => {
  try {
    const module = await Curriculum.create(req.body);

    res.status(201).json({
      success: true,
      data: module
    });
  } catch (error) {
    next(error);
  }
};

