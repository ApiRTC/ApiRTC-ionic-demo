// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/extend-expect';

// Mock matchmedia
window.matchMedia = window.matchMedia || function() {
  return {
      matches: false,
      addListener: function() {},
      removeListener: function() {}
  };
};

// jsdom has no media devices, and apiRTC reads them as soon as it is imported
Object.defineProperty(navigator, 'mediaDevices', {
  configurable: true,
  value: {
    getDisplayMedia: () => Promise.resolve({}),
    getUserMedia: () => Promise.resolve({}),
    enumerateDevices: () => Promise.resolve([]),
    addEventListener: function() {},
    removeEventListener: function() {}
  }
});
