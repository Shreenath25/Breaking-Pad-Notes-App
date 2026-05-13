import { loadFromStorage , saveToStorage, STORAGE_KEYS } from './storage.js';

const initialState = {
    notes: [],
    activeNoteId: null,
    searchQuery: "",
    mode: "edit"
};

let _state = {...initialState};

let _subscribers = [];

export function getState(){
    return {..._state};     // Return a copy — outside code can't accidentally mutate _state
}

export function setState(updates){
    _state = {..._state,...updates};

    saveToStorage(STORAGE_KEYS.NOTES,_state.notes);
    saveToStorage(STORAGE_KEYS.ACTIVE_NOTE,_state.activeNoteId);

    _notifySubscribers();
}

/**
 * Register a function to be called whenever state changes
 * @param {Function} fn — will be called with the new state
 * Returns an unsubscribe function (useful for cleanup)
 */
export function subscribe(fn) {
  _subscribers.push(fn)
  // Return a function that removes this subscriber
  return function unsubscribe() {
    _subscribers = _subscribers.filter(sub => sub !== fn)
  }
}

/**
 * Calls all subscriber functions with the current state
 * Private — only used inside this file
 */
function _notifySubscribers() {
  _subscribers.forEach(function(fn){
    fn(getState())
  });
}

/**
 * Load notes from localStorage into state on app startup
 */
export function initializeState() {
  const savedNotes = loadFromStorage(STORAGE_KEYS.NOTES)
  const savedActiveId = loadFromStorage(STORAGE_KEYS.ACTIVE_NOTE)

  setState({
    notes: savedNotes || [],
    activeNoteId: savedActiveId || null
  })
}