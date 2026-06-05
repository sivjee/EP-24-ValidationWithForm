import React, { useState } from 'react'
import { RiEdit2Line } from "react-icons/ri";
import { FaTrashCanArrowUp } from "react-icons/fa6";

const Content = () => {

  let [items, setItems] = useState([ 
    { id:1, label: "JSP", checked: true },
    { id:2, label: "Angular", checked: true },
    { id:3, label: "Node", checked: false }
  ]);

  let[newItem,setNewItem] = useState("")
  let[isEditing, setIsEditing] = useState(false)
  let[currentEleId, setCurrentEleId] = useState(null)

  let handleChecked = (id) =>{
    console.log(id)
    let newItems = items.map( (item)=> {
      return item.id === id ? {...item, checked: !item.checked} : item;
    });

    setItems(newItems);

  }

  let handleAddorSaveItem = ()=> {
    if(isEditing){
      let newUpdateItems = items.map((item) =>{
        return item.id === currentEleId ? { ...item, label:newItem } : item
      });
      setItems(newUpdateItems)
      setCurrentEleId(null)
      setNewItem("")
      setIsEditing(false)

    }else{
       setItems( [...items, {id: items.length+1, label: newItem, checked: false} ] )
       setNewItem("")
    }
   
  }

  let handleUpdate = (id) =>{
    let updateItem = items.find(item => item.id === id)
    setNewItem(updateItem.label)
    setIsEditing(true)
    setCurrentEleId(id)
  }

  let handleDelete = (id) => {
    console.log(id)
    let newDeleteItems = items.filter(item => item.id !== id )
    .map((item, index) => {return {...item, id : index+1 }} );

    setItems(newDeleteItems)
  }

  return (
    <div>
      {/*<Shop/>*/ }

      <div>
        <input type="text"  value={newItem} onChange={(e) => {
            setNewItem(e.target.value)}}
          />
          
        <button onClick={ handleAddorSaveItem } > { isEditing ? "Save" : "Add" } </button>
      </div>
      <ul>
        {
          items.map( (item)=> {
            return (
              <li key = {item.id}>
                <input type = "checkbox" checked = {item.checked} onChange={ ()=> { handleChecked (item.id) }}/>
                <label>{item.label}</label>
                <RiEdit2Line role = "button" tabIndex={0} onClick={ ()=>  handleUpdate(item.id) }/>
                <FaTrashCanArrowUp  role = "button" tabIndex={0} onClick={ () => {  handleDelete(item.id) }}/>
              </li>
            )

          })
        }
      </ul>
    </div>
  )
}

export default Content
