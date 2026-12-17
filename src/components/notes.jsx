import { useState } from "react"

export default function Notes({notes,setnotes,page,setpages}){
    let [title,settitle] = useState("")
    let [content,setcontent] = useState("")

    let [edited_id,setedit_id]=useState(null)

    function Addnote(){
        if (content.trim() === "") {
            alert("Please enter content")
            return
        }

        if (edited_id !== null) {
            setnotes((prevnotes) =>
                prevnotes.map((note) =>
                    note.id === edited_id
                        ? { ...note, title, content }
                        : note
                )
            )

            setedit_id(null)
        } else {
            let newnote = {
                id: Date.now(),
                title: title,
                content: content
         }

        setnotes((prevnotes) => [...prevnotes, newnote])
    }

    settitle("")
    setcontent("")
    setpages("all notes")
    }

    function deletebtn(index){
        let del = [...notes]
        del.splice(index,1)
        setnotes(del)
    }

    function edit(note) {
        settitle(note.title)
        setcontent(note.content)
        setedit_id(note.id)
        setpages("new note")
    }

    return(
        <div>
            {page === "home" && (
                <div className="welcome-card" >
                    <h1>Welcome to My Notes!</h1>
                    <p>Write down your thoughts, ideas and plans.</p>
                    <p>Keep everything in one place.</p>
                    <button 
                        className="note-form"
                        onClick={()=>setpages("new note")}
                    >Create a New Note ➜</button>
                </div>
            )}

            {page === "new note" && (
                <div className="note-form">
                    <p className="font-bold">Title</p>
                    <input 
                        type="text" 
                        placeholder="Enter a Title" 
                        value={title}
                        onChange={(e)=>settitle(e.target.value)}/>
                    <p className="font-bold mt-4">Content</p>
                    <textarea 
                        type="area" 
                        placeholder="Take a Note" 
                        value={content}
                        onChange={(e)=>setcontent(e.target.value)}></textarea>
                    <button className="primary-btn" onClick={Addnote}>Save</button>
                </div>
            )}

            
            {page === "all notes" && (
                <div className="notes-grid">
                    {notes.map((note)=>(
                        <div key={note.id} className="note-card">
                            <h1 className="font-bold text-xl">{note.title}</h1>
                            <p>{note.content}</p>
                            <div className="edbtn">
                                <button 
                                onClick={() => edit(note)}
                                className="edit-btn">Edit</button>
                                <button 
                                onClick={deletebtn}
                                className="delete-btn">Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
        </div>
    )
}