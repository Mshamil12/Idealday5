import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Add = () => {
    var[user,SetUser]=useState({Name:"",Age:"",Dept:"",Salary:""})

    const inputHandler=(e)=>{
        SetUser({...user,[e.target.name]:e.target.value})
        console.log(user)

    }
        const addHandler=()=>{
            axios.post("http://localhost:3000/add",user)
            .then((res)=>{
             alert(res.data)
            })


    }

const DelValue=(id)=>{
            axios.post("http://localhost:3000/add",user)
            .then((res)=>{
             alert(res.data)
            })

  }
  return (

    <div>
        <TextField variant='outlined' label="Name" name='Name' value={user.Name} onChange={inputHandler} /><br /><br />
        <TextField variant='outlined' label='Age' name='Age' value={user.Age} onChange={inputHandler} /><br /><br />
        <TextField variant='outlined' label='Dept' name='Dept' value={user.Dept} onChange={inputHandler} /><br /><br />
        <TextField variant='outlined' label='Salary' name='Salary' value={user.Salary} onChange={inputHandler} /><br /><br />
        <Button variant='contained' onClick={addHandler}>Add</Button>
    </div>
  )
}

export default Add
