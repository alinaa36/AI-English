export const VALIDATION_MESSAGES = {
  NOT_EMPTY: (field: string) => `${field} should not be empty`,
  ONLY_SPACES: (field: string) => `${field} should not contain only spaces`,
  MIN_LENGTH: (field: string, length: number) =>
    `${field} must be at least ${length} characters long`,
  INVALID_EMAIL: 'Invalid email format',
} as const;
