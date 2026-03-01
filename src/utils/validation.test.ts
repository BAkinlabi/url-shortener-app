import { validateUrl, getErrorMessage } from './validation';

describe('validateUrl', () => {
  it('should return true for valid URLs', () => {
    expect(validateUrl('https://example.com')).toBe(true);
    expect(validateUrl('http://example.com')).toBe(true);
    expect(validateUrl('https://www.example.com/path?query=value')).toBe(true);
  });

  it('should return false for invalid URLs', () => {
    expect(validateUrl('invalid-url')).toBe(false);
    expect(validateUrl('example.com')).toBe(false);
    expect(validateUrl('')).toBe(false);
  });
});

describe('getErrorMessage', () => {
  it('should return string error as-is', () => {
    expect(getErrorMessage('Error message')).toBe('Error message');
  });

  it('should extract message from error object', () => {
    const error = { message: 'Custom error message' };
    expect(getErrorMessage(error)).toBe('Custom error message');
  });

  it('should return default message for unknown error types', () => {
    expect(getErrorMessage(null)).toBe('An unexpected error occurred');
    expect(getErrorMessage(undefined)).toBe('An unexpected error occurred');
    expect(getErrorMessage(123)).toBe('An unexpected error occurred');
  });
});