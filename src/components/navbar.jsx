export default function Navbar({setpages}){
    return (
        <div className="navbar" >
            <h3 className="navh2">🗒Notes App</h3>
            <div>
                <button 
                    onClick={()=>setpages("home")} 
                    className="navbutton"
                >🏠︎ Home</button>
                <button 
                    onClick={()=>setpages("new note")} 
                    className="navbutton"
                >+ New Note</button>
                <button 
                    onClick={()=>setpages("all notes")} 
                    className="navbutton"
                >📓 All Notes</button>
            </div>
        </div>
    )
}
