/**
 * Validates student input fields
 * @param {Object} data - Student data object
 * @param {boolean} isPartial - If true, fields are optional (for PATCH)
 * @returns {{ valid: boolean, errors: string[] }}
 */
const validateStudent = (data, isPartial = false) => {
  const errors = [];

  if (!isPartial || data.name !== undefined) {
    if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
      errors.push('name: must be a non-empty string');
    } else if (data.name.trim().length < 2 || data.name.trim().length > 100) {
      errors.push('name: must be between 2 and 100 characters');
    }
  }

  if (!isPartial || data.email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      errors.push('email: must be a valid email address');
    }
  }

  if (!isPartial || data.age !== undefined) {
    if (data.age === undefined || data.age === null) {
      errors.push('age: is required');
    } else if (!Number.isInteger(data.age) || data.age < 16 || data.age > 100) {
      errors.push('age: must be an integer between 16 and 100');
    }
  }

  if (!isPartial || data.course !== undefined) {
    if (!data.course || typeof data.course !== 'string' || data.course.trim().length === 0) {
      errors.push('course: must be a non-empty string');
    }
  }

  if (data.grade !== undefined) {
    const validGrades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
    if (!validGrades.includes(data.grade)) {
      errors.push(`grade: must be one of ${validGrades.join(', ')}`);
    }
  }

  if (data.enrollmentYear !== undefined) {
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(data.enrollmentYear) || data.enrollmentYear < 2000 || data.enrollmentYear > currentYear) {
      errors.push(`enrollmentYear: must be an integer between 2000 and ${currentYear}`);
    }
  }

  return { valid: errors.length === 0, errors };
};

module.exports = { validateStudent };
