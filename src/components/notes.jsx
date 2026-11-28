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
                <div className="m-12 bg-white p-10 pr-30 rounded-2xl">
                    <h1 className="text-4xl font-extrabold text-indigo-950 tracking-tight pb-4 ">Welcome to My Notes!</h1>
                    <p>Write down your thoughts, ideas and plans.</p>
                    <p>Keep everything in one place.</p>
                    <button 
                        className="text-lg font-semibold text-indigo-950 px-5 py-1 rounded-lg bg-purple-700 text-white mt-5"
                        onClick={()=>setpages("new note")}
                    >Create a New Note ➜</button>
                </div>
            )}

            {page === "new note" && (
                <div className="bg-white w-100 p-5 rounded-xl m-5  mx-auto">
                    <p className="font-bold">Title</p>
                    <input 
                        type="text" 
                        placeholder="Enter a Title" 
                        value={title}
                        onChange={(e)=>settitle(e.target.value)}
                        className="border-2 w-full rounded-lg p-0.5"/>
                    <p className="font-bold mt-4">Content</p>
                    <textarea 
                        type="area" 
                        placeholder="Take a Note" 
                        value={content}
                        onChange={(e)=>setcontent(e.target.value)}
                        className="border-2 w-full rounded-lg p-0.5 mb-6"></textarea>
                    <button className="border px-3 py-1 rounded-md" onClick={Addnote}>Save</button>
                </div>
            )}

            
            {page === "all notes" && (
                <div className="m-8 w-100">
                    {notes.map((note)=>(
                        <div key={note.id} className="m-4 p-5 bg-yellow-100 rounded-xl">
                            <h1 className="font-bold text-xl">{note.title}</h1>
                            <p className="mt-3">{note.content}</p>
                            <button 
                            onClick={() => edit(note)}
                            className="text-lg font-semibold text-indigo-950 px-5 rounded-lg border-2 mt-8">Edit</button>
                            <button 
                            onClick={deletebtn}
                            className="text-lg font-semibold text-indigo-950 px-5 rounded-lg border-2 mt-8">Delete</button>
                        </div>
                    ))}
                </div>
            )}
            
        </div>
    )
}