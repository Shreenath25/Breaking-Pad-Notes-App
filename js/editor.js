// js/editor.js
import { getState, setState, subscribe } from './state.js'
import { updateNote, deleteNote } from './notes.js'
import { debounce } from './utils.js'

// Cache DOM elements
const emptyStateEl = document.getElementById('empty-state')
const noteEditorEl = document.getElementById('note-editor')
const noteTitleEl = document.getElementById('note-title')
const noteContentEl = document.getElementById('note-content')
const previewPanelEl = document.getElementById('preview-panel')
const btnEdit = document.getElementById('btn-edit')
const btnPreview = document.getElementById('btn-preview')
const btnNewNote = document.getElementById('btn-new-note')

/**
 * Shows the editor with the active note's content
 * Steps:
 * 1. Hide emptyStateEl, show noteEditorEl
 * 2. Find the active note from state
 * 3. Set noteTitleEl.value and noteContentEl.value
 * 4. Make sure we're in the right mode (edit or preview)
 */
function showEditor(state) {
  // your code here
  const activeNote = state.notes.find(note => note.id === state.activeNoteId);
  if(!activeNote) return;

  emptyStateEl.hidden = true;
  noteEditorEl.hidden = false;

  noteTitleEl.value = activeNote.title;
  noteContentEl.value = activeNote.content;

  setMode(state.mode);
}

/**
 * Shows the empty state, hides the editor
 */
function showEmptyState() {
  // your code here
  emptyStateEl.hidden = false;
  noteEditorEl.hidden = true;
}

/**
 * Toggles between edit and preview mode
 * In edit mode: show textarea, hide preview panel
 * In preview mode: hide textarea, show preview panel
 *   and render a simple markdown preview
 * For now, just convert # headings and **bold**
 */
function setMode(mode) {
  // your code here
  if(mode==="edit"){
    noteContentEl.hidden = false;
    previewPanelEl.hidden = true;
    btnEdit.classList.add('active');
    btnPreview.classList.remove('active');
  }
  else{
    noteContentEl.hidden = true;
    previewPanelEl.hidden = false;
    btnEdit.classList.remove('active');
    btnPreview.classList.add('active');
    previewPanelEl.innerHTML = renderMarkdown(noteContentEl.value)
  }

}

/**
 * Very simple markdown renderer
 * Handle at minimum:
 * - # Heading 1  → <h1>Heading 1</h1>
 * - ## Heading 2 → <h2>Heading 2</h2>
 * - **bold**     → <strong>bold</strong>
 * - *italic*     → <em>italic</em>
 * - `code`       → <code>code</code>
 * - newlines     → <br>
 * Hint: use string.replace() with regex or split/join
 */
function renderMarkdown(text) {
  // your code here
  return text
    .replace(/^## (.*)/gm,       '<h2>$1</h2>')
    .replace(/^# (.*)/gm,        '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g,   '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g,       '<em>$1</em>')
    .replace(/`(.*?)`/g,         '<code>$1</code>')
    .replace(/\n/g,              '<br>')
}

/**
 * Wires up all editor event listeners and subscribes to state
 */
export function initEditor() {
  // Autosave title — debounced
  noteTitleEl.addEventListener('input', debounce(function(e) {
    const { activeNoteId } = getState()
    if (activeNoteId) {
      updateNote(activeNoteId, { title: e.target.value })
    }
  }, 400))

  // Autosave content — debounced
  noteContentEl.addEventListener('input', debounce(function(e) {
    const { activeNoteId } = getState()
    if (activeNoteId) {
      updateNote(activeNoteId, { content: e.target.value })
    }
  }, 400))

  // Edit/Preview toggle
  btnEdit.addEventListener('click', function() {
    setState({ mode: 'edit' })
  })

  btnPreview.addEventListener('click', function() {
    setState({ mode: 'preview' })
  })

  // Subscribe to state — update editor when active note changes
  subscribe(function(state) {
    if (state.activeNoteId) {
      showEditor(state)
    } else {
      showEmptyState()
    }
  })
}