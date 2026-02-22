import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';

import IconButton from '@mui/material/IconButton'
// import AppsRoundedIcon from '@mui/icons-material/AppsRounded'
import { Button } from '@mui/material'

import TextField from '@mui/material/TextField';

import { styled } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Badge, { badgeClasses } from '@mui/material/Badge';

import Avatar from '@mui/material/Avatar';

import TemporaryDrawer from './SideMenu';

import "./Header.css"

function Header() {
  const CartBadge = styled(Badge)`
    & .${badgeClasses.badge} {
      top: -12px;
      right: -6px;
    }
  `;

  return (
    <>
        <header>
          <nav>
            {/* <IconButton aria-label="Menu">
              <AppsRoundedIcon/> 
            </IconButton> */}
            <TemporaryDrawer/>
            <Button variant='text'>NEW</Button>
            <Button variant='text'>MAN</Button>
            <Button variant='text'>WOMAN</Button>
          </nav>

            <img src="./public/logo.png" alt="logo de la boutique" />

          <div className="user">
            <Button variant='text'>SEARCH</Button>
            <IconButton>
              <ShoppingCartIcon  className='cart' fontSize="small" />
              <CartBadge badgeContent={2} color="primary" overlap="circular" />
            </IconButton>
            <Avatar>H</Avatar>
          </div>
        </header>
    </>
  )
}

export default Header