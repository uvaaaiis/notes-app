import { useState } from "react";
import Navbar from "./components/navbar";
import Notes from "./components/notes";

export default function App(){
    let [notes,setnotes] = useState([])
    let [page,setpages] = useState("home")

    return(
        <div className="container">
            <Navbar setpages={setpages}/>
            <Notes 
                notes = {notes}
                setnotes = {setnotes}
                page = {page}
                setpages={setpages}
            />
        </div>
    )

}