import React from 'react'

import Timeline from '@mui/lab/Timeline';
import ProgressItem from '../ProgressItem.js'


import img0630 from '../images/TimelinePhotos/6_30 Picking.jpg' 
import img0715 from '../images/TimelinePhotos/7_15 Picking.jpg'
import img0806 from '../images/TimelinePhotos/8_6 Picking.jpg' 
import img0812 from '../images/TimelinePhotos/8_12 Picking.jpg' 
import img08122 from '../images/TimelinePhotos/8_12 Picking 2.jpg'
import img0814 from '../images/TimelinePhotos/8_14 Picking.jpg'  
import img0908 from '../images/TimelinePhotos/9_8 Picking.jpg' 
import img1013 from '../images/TimelinePhotos/10_13 Picking.jpg' 
import img1111 from '../images/TimelinePhotos/11_11 Picking.jpg' 
import img1114 from '../images/TimelinePhotos/11_14 Magazine.jpg' 
import img1223 from '../images/TimelinePhotos/12_23 Picking.jpg' 
import img1227 from '../images/TimelinePhotos/12_27 Picking.jpg' 


import './OurProgress.css'

function Volunteer() {
  return (
    <>
      <div class="contentContainer">
        <center>
          <h1>Our Progress</h1>
          <h4>View our latest donations and what we've been up to recently</h4>
        </center>

        <br />
        <br />

        <Timeline position="alternate-reverse">
        
        <ProgressItem
          heading="Fruit Picking: December 27, 2024"
          firstline="Lemons, 132 lbs"
          secondline=""
          image={img1227}
        />

        <ProgressItem
          heading="Fruit Picking: December 23, 2024"
          firstline="Persimmons, 201 lbs"
          secondline=""
          image={img1223}
        />

        <ProgressItem
          heading="Fruit Picking: December 21, 2024"
          firstline="Lemons, 80 lbs"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: December 7, 2024"
          firstline="Lemons, 125 lbs"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: Publication: November 14, 2024"
          firstline="Feature about FruitShare published in Cambrian Living magazine"
          secondline=""
          image={img1114}
        />
        <ProgressItem
          heading="Fruit Picking: November 11, 2024"
          firstline="Persimmons, 115 lbs"
          secondline=""
          image={img1111}
        />

        <ProgressItem
          heading="Fruit Picking: October 13, 2024"
          firstline="Pineapple Guava, 55 lbs"
          secondline=""
          image={img1013}
        />

        <ProgressItem
          heading="Fruit Picking: September 8, 2024"
          firstline="Pomegranates, 35 lbs"
          secondline=""
          image={img0908}
        />

        <ProgressItem
          heading="Fruit Picking: August 15, 2024"
          firstline="Apples, 10 lbs"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: August 14, 2024"
          firstline="Lemons, 50 lbs"
          secondline=""
          image={img0814}
        />

        <ProgressItem
          heading="Fruit Picking: August 13, 2024"
          firstline="Oranges, 10 lbs"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: August 13, 2024"
          firstline="Grapes, 90 lbs"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: August 12, 2024"
          firstline="Plums, 50 lbs"
          secondline=""
          image={img08122}
        />

        <ProgressItem
          heading="Fruit Picking: August 12, 2024"
          firstline="Plums, 32 lbs"
          secondline=""
          image={img0812}
        />

        <ProgressItem
          heading="Fruit Picking: August 6, 2024"
          firstline="Plums, lemons, oranges, 95 lbs"
          secondline=""
          image={img0806}
        />

        <ProgressItem
          heading="Fruit Picking: July 15, 2024"
          firstline="Plums, 15 lbs"
          secondline=""
          image={img0715}
        />

        <ProgressItem
          heading="Fruit Picking: June 30, 2024"
          firstline="Oranges, 25 lbs"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: June 30, 2024"
          firstline="Apricots, 25 lbs"
          secondline=""
          image={img0630}
        />

        <ProgressItem
          heading="Fruit Picking: April 2024"
          firstline="FruitShare is founded"
          secondline=""
          image=""
        />


  </Timeline>


      </div>
    </>
  )
}

export default Volunteer