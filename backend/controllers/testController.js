import TestResult from '../models/TestResult.js';

// @desc    Submit test results
// @route   POST /api/tests
// @access  Private
export const submitTest = async (req, res, next) => {
  try {
    req.body.user = req.user.id;
    const testResult = await TestResult.create(req.body);

    res.status(201).json({
      success: true,
      data: testResult
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all test results for user
// @route   GET /api/tests
// @access  Private
export const getTestResults = async (req, res, next) => {
  try {
    const { testType } = req.query;
    let query = { user: req.user.id };

    if (testType) {
      query.testType = testType;
    }

    const results = await TestResult.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single test result
// @route   GET /api/tests/:id
// @access  Private
export const getTestResult = async (req, res, next) => {
  try {
    const result = await TestResult.findById(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Test result not found'
      });
    }

    if (result.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this result'
      });
    }

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest test score
// @route   GET /api/tests/latest
// @access  Private
export const getLatestScore = async (req, res, next) => {
  try {
    const latest = await TestResult.findOne({ user: req.user.id })
      .sort({ createdAt: -1 });

    if (!latest) {
      return res.status(200).json({
        success: true,
        data: null,
        message: 'No test results found'
      });
    }

    res.status(200).json({
      success: true,
      data: latest
    });
  } catch (error) {
    next(error);
  }
};

