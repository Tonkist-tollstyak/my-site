let songs = []
let currentSongText = ""
let chordsVisible = true
let fontSize = 18
let currentTranspose = 0

const notes = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]

fetch("songs/songs.json")
.then(r=>r.json())
.then(data=>{
    songs = data
    renderList(songs)
})

function renderList(list){
    const el = document.getElementById("songList")
    el.innerHTML = ""
    list.forEach(s=>{
        const d = document.createElement("div")
        d.className="song"
        d.innerText=s.title
        d.onclick=()=>openSong(s)
        el.appendChild(d)
    })
}

function search(){
    const q = document.getElementById("search").value.toLowerCase()

    Promise.all(songs.map(async s=>{
        const text = await fetch("songs/"+s.file).then(r=>r.text())
        return { ...s, text }
    }))
    .then(all=>{
        const filtered = all.filter(s=>
            s.title.toLowerCase().includes(q) ||
            s.text.toLowerCase().includes(q)
        )
        renderList(filtered)
    })
}

function openSong(song){
    fetch("songs/"+song.file)
    .then(r=>r.text())
    .then(text=>{
        currentSongText = text
        showSong(text)
    })
}

function parseSong(text){
    return text.replace(/\[(.*?)\]/g, '<span class="chord">$1</span>')
}

function showSong(text){
    document.getElementById("songList").style.display="none"
    document.getElementById("songView").style.display="block"
    document.getElementById("songText").innerHTML=parseSong(text)
    applyFont()
}

function toggleChords(){
    chordsVisible = !chordsVisible
    document.body.classList.toggle("hiddenChords")
}

function changeFontSize(v){
    fontSize+=v
    applyFont()
}

function applyFont(){
    document.getElementById("songText").style.fontSize=fontSize+"px"
}

function changeFont(){
    const f = document.getElementById("fontSelect").value
    document.body.style.fontFamily = f
}

function changeTheme(){
    const t = document.getElementById("themeSelect").value
    document.body.className = t
}

function transpose(step){
    currentTranspose+=step
    const chords = document.querySelectorAll(".chord")

    chords.forEach(c=>{
        let n = notes.indexOf(c.innerText)
        if(n!==-1){
            let newN = (n+step+12)%12
            c.innerText = notes[newN]
        }
    })
}