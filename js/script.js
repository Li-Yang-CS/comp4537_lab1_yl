class Note 
{
    constructor(content = "") 
    {
        this.content = content;
        this.element = this.createUI();
    }

    createUI() 
    {
        const div = document.createElement('div');
        div.className = 'note-container';

        const textarea = document.createElement('textarea');
        textarea.value = this.content;

        const removeBtn = document.createElement('button');
        removeBtn.innerText = MESSAGES.btnRemove;
        
        removeBtn.onclick = () => {
            div.remove();
            writerSave(); 
        };

        div.appendChild(textarea);
        div.appendChild(removeBtn);
        
        return div;
    }
}

const notesContainer = document.getElementById('notes-wrapper');
const timeDisplay = document.getElementById('time-display');

if (document.getElementById('writer-page')) 
    {
    
    const savedNotes = JSON.parse(localStorage.getItem('lab1_notes')) || [];
    savedNotes.forEach(noteData => {
        const newNote = new Note(noteData.content);
        notesContainer.appendChild(newNote.element);
    });

    document.getElementById('add-btn').innerText = MESSAGES.btnAdd;
    document.getElementById('add-btn').onclick = () => {
        const newNote = new Note();
        notesContainer.appendChild(newNote.element);
    };

    setInterval(writerSave, 2000);
}

if (document.getElementById('reader-page')) 
{
    
    setInterval(readerFetch, 2000);
}

function writerSave() 
{
    const textareas = document.querySelectorAll('textarea');
    const notesArray = [];
    
    textareas.forEach(txt => {
        notesArray.push({ content: txt.value });
    });

    localStorage.setItem('lab1_notes', JSON.stringify(notesArray));
    updateTime(MESSAGES.lastSaved);
}

function readerFetch() 
{
    const savedNotes = JSON.parse(localStorage.getItem('lab1_notes')) || [];
    notesContainer.innerHTML = '';
    
    savedNotes.forEach(noteData => {
        const div = document.createElement('div');
        div.className = 'note-container';
        div.innerText = noteData.content;
        notesContainer.appendChild(div);
    });

    updateTime(MESSAGES.lastUpdated);
}

function updateTime(prefix) 
{
    const now = new Date().toLocaleTimeString();
    if(timeDisplay) timeDisplay.innerText = prefix + now;
}