// js/app.js
import { initializeState } from './state.js'
import { initSidebar } from './sidebar.js'
import { initEditor } from './editor.js'
import { createNote } from './notes.js'

// Wire up the New Note button
const btnNewNote = document.getElementById('btn-new-note')
btnNewNote.addEventListener('click', createNote)

// Boot sequence — order matters
initializeState()   // 1. Load saved data into state
initSidebar()       // 2. Set up sidebar listeners + subscription
initEditor()        // 3. Set up editor listeners + subscription