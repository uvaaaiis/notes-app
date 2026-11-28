export default function Navbar({setpages}){
    return (
        <div style={{ display: "flex", justifyContent: "space-around", backgroundColor: "white", padding: "15px", alignItems: "center" }} className="m-2 rounded-xl" >
            <h3 style={{backgroundColor: "white"}}>🗒Notes App</h3>
            <div style={{ display: "flex", gap: "20px", backgroundColor: "white"}}>
                <button 
                    onClick={()=>setpages("home")} 
                    style={{ border: "1px solid black",padding: "5px 10px", borderRadius: "7px", backgroundColor: "white" }}
                >🏠︎ Home</button>
                <button 
                    onClick={()=>setpages("new note")} 
                    style={{ border: "1px solid black",padding: "5px 10px", borderRadius: "7px", backgroundColor: "white" }}
                >+ New Note</button>
                <button 
                    onClick={()=>setpages("all notes")} 
                    style={{ border: "1px solid black",padding: "5px 10px", borderRadius: "7px", backgroundColor: "white" }}
                >📓 All Notes</button>
            </div>
        </div>
    )
}
