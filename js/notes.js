// js/notes.js
import { getState, setState } from './state.js'
import { generateId } from './utils.js'

/**
 * Creates a new note and adds it to state
 * Steps:
 * 1. Build a note object with the shape above
 * 2. Get current notes from state
 * 3. Add new note to the front of the array (not the end)
 * 4. Update state with new notes array and set activeNoteId
 *    to the new note's id
 * Hint: to add to the front — [...existingArray] won't work,
 * think about which array method adds to the front
 */
export function createNote() {
  const now = Date.now()
  const newNote = {
    id: generateId(),
    title: '',
    content: '',
    createdAt: now,
    updatedAt: now,
  }

  const { notes } = getState()

  setState({
    notes: [newNote, ...notes],
    activeNoteId: newNote.id
  })
}

/**
 * Updates an existing note's title or content
 * @param {string} id — which note to update
 * @param {Object} changes — e.g. { title: 'New title' }
 * Steps:
 * 1. Get current notes from state
 * 2. Find the note with matching id and merge changes into it
 *    Also update its updatedAt timestamp
 * 3. Save updated notes array back to state
 * Hint: which array method transforms each item?
 */
export function updateNote(id, changes) {
  const { notes } = getState()

  const updatedNotes = notes.map(note => {
    if (note.id === id) {
      return { ...note, ...changes, updatedAt: Date.now() }
    }
    return note
  })

  setState({ notes: updatedNotes })
}

/**
 * Deletes a note by id
 * @param {string} id — which note to delete
 * Steps:
 * 1. Get current notes from state
 * 2. Remove the note with matching id
 * 3. If the deleted note was the active one, 
 *    set activeNoteId to the first remaining note's id
 *    or null if no notes left
 * 4. Save updated state
 * Hint: which array method removes items by condition?
 */
export function deleteNote(id) {
  const { notes, activeNoteId } = getState()

  const updatedNotes = notes.filter(note => note.id !== id)

  const newActiveId = activeNoteId === id
    ? (updatedNotes[0]?.id || null)
    : activeNoteId

  setState({
    notes: updatedNotes,
    activeNoteId: newActiveId
  })
}

/**
 * Returns notes filtered by the current search query
 * Steps:
 * 1. Get notes and searchQuery from state
 * 2. If no query, return all notes
 * 3. If query exists, return notes where title OR content
 *    includes the query (case insensitive)
 * Hint: string.toLowerCase().includes(query.toLowerCase())
 */
export function getFilteredNotes() {
  const { notes, searchQuery } = getState()

  if (!searchQuery) {
    return notes
  }

  const searchQueryLower = searchQuery.toLowerCase()

  return notes.filter(note => {
    return note.title.toLowerCase().includes(searchQueryLower)
        || note.content.toLowerCase().includes(searchQueryLower)
  })
}