import React, { useState, useEffect } from 'react';
import { Galleria } from 'primereact/galleria';
import { PhotoService } from '../../service/PhotoService.jsx';

import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Add from '@mui/icons-material/Add';

import "./CarteProduit.css"

function CarteProduit() {
    const [images, setImages] = useState(null);
    const responsiveOptions = [
        {
            breakpoint: '991px',
            numVisible: 4
        },
        {
            breakpoint: '767px',
            numVisible: 3
        },
        {
            breakpoint: '575px',
            numVisible: 1
        }
    ];

    useEffect(() => {
        PhotoService.getImages().then(data => setImages(data));
    }, [])

    const itemTemplate = (item) => {
        return <img src={item.itemImageSrc} alt={item.alt} style={{ width: '60%' }} />
    }

    const thumbnailTemplate = (item) => {
        return <img src={item.thumbnailImageSrc} alt={item.alt} style={{ width: '50%' }} />
    }


  return (
    <>  
      <main>
        <section className="part_gauche">
            <div className="card">
                <Galleria value={images} responsiveOptions={responsiveOptions} numVisible={5} style={{ maxWidth: '640px' }} 
                item={itemTemplate} thumbnail={thumbnailTemplate} />
            </div>
        </section>

        <section className="part_droite">
          <h2>Monstera Deliciosa</h2>
          <h3>95,00€</h3>
          <div className='zone-bouton'>
              <ButtonGroup variant="contained" size="small" aria-label="Basic button group">
                <Button>S1</Button>
                <Button>S2</Button>
                <Button>S3</Button>
                <Button>S4</Button>
                <Button>S5</Button>
                <Button>S6</Button>
              </ButtonGroup>
              <Button variant="contained" endIcon={<Add/>}>
                    Ajouter
              </Button>
          </div>

          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Veniam quam in qui sed suscipit est maiores, voluptatum, 
            reiciendis cum libero nulla dolore perferendis, 
            corrupti mollitia quisquam minus! Reiciendis, eligendi placeat.</p>
        </section>
      </main>
    </>
  )
}

export default CarteProduit