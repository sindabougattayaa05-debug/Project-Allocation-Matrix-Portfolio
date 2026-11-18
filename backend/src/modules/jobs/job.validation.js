
const validateJob = (req, res, next) => {
  const { title, description, budget, deadline } = req.body;
  const errors = [];

  if (!title || title.trim().length < 3) {
    errors.push('Title must contain at least 3 characters');
  }

  if (!description || description.trim().length < 10) {
    errors.push('Description must contain at least 10 characters');
  }

  if (
    budget === undefined ||
    budget === null ||
    budget === '' ||
    !Number.isFinite(Number(budget)) ||
    Number(budget) <= 0
  ) {
    errors.push('Budget must be a number greater than 0');
  }

  if (!deadline || isNaN(Date.parse(deadline))) {
    errors.push('A valid deadline is required');
  } else if (new Date(deadline) <= new Date()) {
    errors.push('Deadline must be in the future');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors
    });
  }

  next();
};

module.exports = { validateJob };