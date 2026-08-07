/* ============================================
   StickyPad Widget — Main Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── DOM References ──
  const titleInput    = document.getElementById('note-title');
  const editor        = document.getElementById('note-content');
  const btnClose      = document.getElementById('btn-close');
  const btnNewNote    = document.getElementById('btn-new-note');
  const statusText    = document.getElementById('status-text');
  const toolbarBtns   = document.querySelectorAll('.toolbar-btn[data-command]');

  // ── Icon → data-command mapping ──
  const iconMap = {
    bold:                'bold',
    italic:              'italic',
    underline:           'underline',
    strikeThrough:       'strikethrough',
    insertUnorderedList: 'bulletList',
    highlight:           'highlight',
  };

  // ── Populate Icons ──
  toolbarBtns.forEach(btn => {
    const cmd = btn.getAttribute('data-command');
    const iconName = iconMap[cmd];
    if (iconName && window.StickyIcons[iconName]) {
      btn.innerHTML = window.StickyIcons[iconName];
    }
  });

  btnClose.innerHTML = window.StickyIcons.close;
  btnNewNote.innerHTML = window.StickyIcons.plus;

  // ── Current Note State ──
  let currentNote = {
    id:        crypto.randomUUID(),
    title:     '',
    content:   '',
    createdAt: new Date().toISOString(),
  };

  // ── Receive existing note data from main process ──
  if (window.electronAPI && window.electronAPI.onNoteData) {
    window.electronAPI.onNoteData((data) => {
      if (data) {
        titleInput.value   = data.title || '';
        editor.innerHTML   = data.content || '';
        currentNote.id        = data.id        || currentNote.id;
        currentNote.title     = data.title     || '';
        currentNote.content   = data.content   || '';
        currentNote.createdAt = data.createdAt || currentNote.createdAt;
      }
    });
  }

  statusText.textContent = 'Ready';

  // ── Auto-Save (debounced 800ms) ──
  let saveTimer = null;
  let isSaving = false;

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveNote(), 800);
  }

  async function saveNote() {
    if (isSaving) return;
    isSaving = true;

    currentNote.title   = titleInput.value;
    currentNote.content = editor.innerHTML;

    // Only save if there's actual content
    if (currentNote.title || currentNote.content) {
      try {
        if (window.electronAPI && window.electronAPI.saveNote) {
          const saved = await window.electronAPI.saveNote(currentNote);
          if (saved && saved.updatedAt) {
            statusText.textContent = `Saved at ${formatTimeOfDay(new Date(saved.updatedAt))}`;
          }
        }
      } catch (err) {
        console.error('Save error:', err);
        statusText.textContent = 'Save failed';
      }
    }

    isSaving = false;
  }

  titleInput.addEventListener('input', scheduleSave);
  editor.addEventListener('input', scheduleSave);

  // Listen for save confirmation from other sources
  if (window.electronAPI && window.electronAPI.onNoteSaved) {
    window.electronAPI.onNoteSaved((savedNote) => {
      if (savedNote && savedNote.updatedAt && savedNote.id === currentNote.id) {
        statusText.textContent = `Saved at ${formatTimeOfDay(new Date(savedNote.updatedAt))}`;
      }
    });
  }

  // ── Rich Text Formatting ──
  toolbarBtns.forEach(btn => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const command = btn.getAttribute('data-command');

      if (command === 'highlight') {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
          const parentEl = selection.anchorNode && selection.anchorNode.parentElement;
          if (parentEl && parentEl.style && parentEl.style.backgroundColor === 'rgb(255, 224, 102)') {
            document.execCommand('hiliteColor', false, 'transparent');
          } else {
            document.execCommand('hiliteColor', false, '#FFE066');
          }
        }
      } else {
        document.execCommand(command, false, null);
      }

      editor.focus();
    });
  });

  // Track formatting state on selection change
  document.addEventListener('selectionchange', () => {
    const commands = ['bold', 'italic', 'underline', 'strikeThrough', 'insertUnorderedList'];
    commands.forEach(cmd => {
      const btn = document.querySelector(`.toolbar-btn[data-command="${cmd}"]`);
      if (btn) {
        if (document.queryCommandState(cmd)) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      }
    });
  });

  // ── New Note Button ──
  btnNewNote.addEventListener('click', async () => {
    // Save current note first
    await saveNote();

    if (window.electronAPI && window.electronAPI.exportToPDF) {
      statusText.textContent = 'Saving PDF...';
      try {
        await window.electronAPI.exportToPDF(currentNote);
      } catch (err) {
        console.error('PDF export error:', err);
      }
    }

    // Create fresh note
    currentNote = {
      id:        crypto.randomUUID(),
      title:     '',
      content:   '',
      createdAt: new Date().toISOString(),
    };

    titleInput.value = '';
    editor.innerHTML = '';
    statusText.textContent = 'New note created';
  });

  // ── Close Button ──
  btnClose.addEventListener('click', async () => {
    // Save current note to disk
    await saveNote();
    
    if (window.electronAPI && window.electronAPI.exportToPDF) {
      statusText.textContent = 'Saving PDF...';
      try {
        await window.electronAPI.exportToPDF(currentNote);
      } catch (err) {
        console.error('PDF export error:', err);
      }
    }

    statusText.textContent = 'Saved! Closing...';

    // Small delay so user sees the status, then close
    setTimeout(() => {
      if (window.electronAPI && window.electronAPI.closeWidget) {
        window.electronAPI.closeWidget().catch(err => {
          console.error('Close error:', err);
        });
      }
    }, 400);
  });

  // ── Helpers ──

  /**
   * Format a Date into "h:mm AM/PM" string.
   */
  function formatTimeOfDay(date) {
    let hours   = date.getHours();
    const mins  = String(date.getMinutes()).padStart(2, '0');
    const ampm  = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${mins} ${ampm}`;
  }
});
