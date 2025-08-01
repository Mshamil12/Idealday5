import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import Add from './Add'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
            <h4>EmployApp</h4> &nbsp;&nbsp;
            <Link to='/'>
            <Button variant='conatained'>DATA </Button>
            </Link>&nbsp;&nbsp;

            <Link to='/add'>
            <Button variant='conatained'>ADD</Button>
            </Link>


        </Toolbar>
      </AppBar>
      <br /><br /><br />
    </div>
  )
}

export default Navbar

