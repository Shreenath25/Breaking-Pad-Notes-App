// js/storage.js

const STORAGE_KEYS = {
  NOTES: 'breaking-pad-notes',
  ACTIVE_NOTE: 'breaking-pad-active-note'
}

/**
 * Save data to localStorage under a given key
 * JSON.stringify converts an object to a string
 * localStorage can only store strings
 */

export function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error('Storage write failed:', error)
  }
}

/**
 * Read data from localStorage
 * Must handle the case where the key doesn't exist yet
 * Must handle JSON.parse errors with try/catch
 * Return null if anything goes wrong
 */

export function loadFromStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch (error) {
    console.error('Storage read failed:', error)
    return null
  }
}

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Storage remove failed:', error)
  }
}

export { STORAGE_KEYS }