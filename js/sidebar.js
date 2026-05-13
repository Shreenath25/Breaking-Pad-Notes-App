// js/sidebar.js
import { getState, setState, subscribe } from './state.js'
import { getFilteredNotes } from './notes.js'
import { formatDate } from './utils.js'

// Cache DOM references — query once, reuse forever
const noteListEl = document.getElementById('note-list')
const searchInputEl = document.getElementById('search-input')

/**
 * Renders a single note card as an HTML string
 * @param {Object} note — a note object from state
 * @param {string} activeNoteId — currently active note id
 * Should return an <li> string with:
 * - class 'note-card' and 'active' if note.id === activeNoteId
 * - data-id attribute set to note.id
 * - title, formatted date, and content preview (first 60 chars)
 * Hint: use a template literal
 */
function renderNoteCard(note, activeNoteId) {
  const preview = note.content.length > 60
    ? note.content.slice(0, 60) + '...'
    : note.content

  return `
    <li class="note-card ${note.id === activeNoteId ? 'active' : ''}" 
        data-id="${note.id}">
      <p class="note-card__title">${note.title || 'Untitled'}</p>
      <p class="note-card__meta">${formatDate(note.createdAt)}</p>
      <p class="note-card__preview">${preview || 'No content yet'}</p>
    </li>
  `
}

/**
 * Renders the full note list into the DOM
 * Steps:
 * 1. Get filtered notes and activeNoteId from state
 * 2. If no notes, show an empty state message
 * 3. Map each note to renderNoteCard, join, set as innerHTML
 */
export function renderNoteList() {
  const { activeNoteId } = getState();
  const notes = getFilteredNotes();
  if(notes.length === 0){
    noteListEl.innerHTML = `<li class="empty-message">No notes yet</li>`
    return;
  }
  noteListEl.innerHTML = notes
    .map(note => renderNoteCard(note, activeNoteId))
    .join('')

}

/**
 * Sets up the click listener on the note list (event delegation)
 * Steps:
 * 1. Listen for clicks on noteListEl
 * 2. Find the closest .note-card to e.target
 * 3. If none found, return early
 * 4. Get the id from card.dataset.id
 * 5. Set activeNoteId in state
 */
export function initSidebar() {
  // click handler for note selection
    noteListEl.addEventListener('click',function(e){
        const card = e.target.closest('.note-card');
        if(!card) return;
        const id = card.dataset.id;
        setState({activeNoteId : id});
    })
  // input handler for search
  searchInputEl.addEventListener('input', function(e) {
    setState({ searchQuery: e.target.value })
  })

  // Subscribe to state changes — re-render when state updates
  subscribe(renderNoteList)
}