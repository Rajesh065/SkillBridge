// Standalone SkillBridge feature foundation.
// Provides required-field validation and record creation.
// This module is not automatically wired into the existing UI or API.

export const FEATURE = Object.freeze({
  id: "skill-listings",
  name: "Add skill listing validation",
  requiredFields: ["skillId","ownerId","title","categoryId"]
});

export function validate(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      valid: false,
      errors: ["Input must be an object."]
    };
  }

  for (const field of FEATURE.requiredFields) {
    const value = input[field];

    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "")
    ) {
      errors.push(field + " is required.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function createSkillListings(input) {
  const result = validate(input);

  if (!result.valid) {
    return {
      ok: false,
      errors: result.errors
    };
  }

  return {
    ok: true,
    record: {
      ...input,
      featureType: FEATURE.id,
      createdAt: new Date().toISOString()
    }
  };
}
