import { useState } from "react";
function Codes() {
    const[item ,setItem] = useState('');
    const [list ,setList] = useState([])

    function addChange(e) {
        const newItem = e.target.value;
        setItem(newItem)
    }
    function addItems() {
        setList( 
            (prev)=>{
            return[...prev,item]      
           } 
        )
        setItem([])
    }

    return(
        <div className="container">
            <div className="header">
                <h1>To-Do List</h1>
            </div>
            <div className="form">
                <input type="text" value={item} onChange={addChange} 
                    placeholder="what will you be doing"
                /> <span onClick={addItems}>Add</span>

                <ol>
                    {list.map((listItem)=>{
                        return(
                        <li>{listItem}</li>
                        )
                    })}
                </ol>
            </div>
        </div>
    )
}
export default Codes;