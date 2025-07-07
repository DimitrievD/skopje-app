// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// For Vitest compatibility with Jest
import { vi } from 'vitest';

// Make vi available globally as jest for existing tests
Object.defineProperty(global, 'jest', {
  value: vi,
  writable: true,
  configurable: true
});
