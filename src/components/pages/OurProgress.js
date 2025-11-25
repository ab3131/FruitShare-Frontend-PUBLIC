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
import img1325 from '../images/TimelinePhotos/1_3_25 Picking.jpg' 
import img1425 from '../images/TimelinePhotos/1_4_25 Picking.jpg' 
import img12625 from '../images/TimelinePhotos/1_26_25Picking.jpg' 
import img2125 from '../images/TimelinePhotos/2_1_25Picking.jpg'
import img2725 from '../images/TimelinePhotos/2_7_25 Picking.jpg' 
import img2825 from '../images/TimelinePhotos/2_9_25 Picking.jpg'
import img28252 from '../images/TimelinePhotos/2_8_25 Picking.jpg'
import img2925 from '../images/TimelinePhotos/2_9_25 Picking 2.jpg'
import img22225 from '../images/TimelinePhotos/2_22_25Picking.jpg';
import img22325 from '../images/TimelinePhotos/2_23_25 Picking.jpg';
import img3225 from '../images/TimelinePhotos/3_2_25 Picking.jpg';
import img31525 from '../images/TimelinePhotos/3_15 Picking.jpg';
import img32225 from '../images/TimelinePhotos/3_22_25Picking.jpg';
import img32625 from '../images/TimelinePhotos/3_26_25 Picking.jpg';
import img32925adi from '../images/TimelinePhotos/3_29_25_Adi Picking.jpg';
import img329arav from '../images/TimelinePhotos/3_29_25_Arav Picking.jpg';
import img330arav from '../images/TimelinePhotos/3_30_25Arav Picking.jpg';
import img4125 from '../images/TimelinePhotos/4_1_2025 Picking.jpg';
import img41525 from '../images/TimelinePhotos/4_15_25 Picking.jpg';
import img5325 from '../images/TimelinePhotos/5_3 Picking.jpg';
import img629251 from '../images/TimelinePhotos/6_29_25 Picking 1.jpg';
import img629252 from '../images/TimelinePhotos/6_29_25 Picking 2.png';
import img629253 from '../images/TimelinePhotos/6_29_25 Picking 3.jpg';
import img62025 from '../images/TimelinePhotos/6_20_25 Picking.jpg';
import img7925 from '../images/TimelinePhotos/7_9_25 Picking.jpg';
import img71025 from '../images/TimelinePhotos/7_10_25 Picking.jpg';
import img1018 from '../images/TimelinePhotos/10_18 Picking.jpg';
import img1019 from '../images/TimelinePhotos/10_19 Picking.jpg';
import img1115 from '../images/TimelinePhotos/11_15_picking.jpg'
import img112225 from '../images/TimelinePhotos/11_22_25 Picking.jpg'

import './OurProgress.css'

function Volunteer() {
  return (
    <>
      <div class="contentContainer">
        <center>
          <h2>Our Progress</h2>
          <h4>View our latest donations and what we've been up to recently</h4>
        </center>

        <br />
        <br />

        <Timeline position="alternate-reverse">
        
        <ProgressItem
          heading="Fruit Picking: November 22, 2025"
          firstline="105 pounds of persimmons"
          secondline=""
          image={img112225}
        />

        <ProgressItem
          heading="Fruit Picking: November 15, 2025"
          firstline="130 pounds of persimmons"
          secondline=""
          image={img1115}
        />
        
        <ProgressItem
          heading="Fruit Picking: October 19, 2025"
          firstline="70 pounds of citrus"
          secondline=""
          image={img1019}
        />
        
        <ProgressItem
          heading="Fruit Picking: October 11, 2025"
          firstline="85 pounds of citrus"
          secondline=""
          image={img1018}
        />
        
        <ProgressItem
          heading="Milestone: 4000 lbs donated"
          firstline="Reached July 10, 2025"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: July 10, 2025"
          firstline="135 pounds of plums"
          secondline=""
          image={img71025}
        />
        <ProgressItem
          heading="Fruit Picking: July 7, 2025"
          firstline="130 pounds of oranges"
          secondline=""
          image={img7925}
        />
        
        <ProgressItem
          heading="Fruit Picking: June 29, 2025"
          firstline="135 pounds of citrus"
          secondline=""
          image={img629253}
        />

        <ProgressItem
          heading="Fruit Picking: June 29, 2025"
          firstline="153 pounds of grapefruits"
          secondline=""
          image={img629252}
        />

        <ProgressItem
          heading="Fruit Picking: June 29, 2025"
          firstline="85 pounds of oranges"
          secondline=""
          image={img629251}
        />

        <ProgressItem
          heading="Fruit Picking: June 20, 2025"
          firstline="30 pounds of apricots"
          secondline=""
          image={img62025}
        />

        <ProgressItem
          heading="Fruit Picking: May 3, 2025"
          firstline="80 pounds of citrus"
          secondline=""
          image={img5325}
        />  
        
        <ProgressItem
          heading="Fruit Picking: April 15, 2025"
          firstline="100 pounds of kumquats"
          secondline=""
          image={img41525}
        />

        <ProgressItem
          heading="Fruit Picking: March 30, 2025"
          firstline="110 pounds of oranges"
          secondline=""
          image={img4125}
        />

        <ProgressItem
          heading="Milestone: 3000 lbs donated"
          firstline="Reached March 30, 2025"
          secondline=""
          image=""
        />
        
        <ProgressItem
          heading="Fruit Picking: March 30, 2025"
          firstline="250 pounds of citrus"
          secondline=""
          image={img330arav}
        />

        <ProgressItem
          heading="Fruit Picking: March 29, 2025"
          firstline="65 pounds of grapefruit"
          secondline=""
          image={img32925adi}
        />

        <ProgressItem
          heading="Fruit Picking: March 29, 2025"
          firstline="40 pounds of lemons"
          secondline=""
          image={img329arav}
        />

        <ProgressItem
          heading="Fruit Picking: March 26, 2025"
          firstline="180 pounds of oranges"
          secondline=""
          image={img32625}
        />
        
        <ProgressItem
          heading="Fruit Picking: March 22, 2025"
          firstline="180 pounds of lemons"
          secondline=""
          image={img32225}
        />
        
        <ProgressItem
          heading="Fruit Picking: March 15, 2025"
          firstline="220 pounds of oranges"
          secondline=""
          image={img31525}
        />

        <ProgressItem
          heading="Fruit Picking: March 2, 2025"
          firstline="50 pounds of lemons"
          secondline=""
          image={img3225}
        />
        <ProgressItem
          heading="Milestone: 2000 lbs donated"
          firstline="Reached February 23, 2025"
          secondline=""
          image=""
        />
        <ProgressItem
          heading="Fruit Picking: February 23, 2025"
          firstline="260 lbs of oranges"
          secondline=""
          image={img22325}
        />
        <ProgressItem
          heading="Fruit Picking: February 22, 2025"
          firstline="85 lbs of lemons"
          secondline=""
          image={img22225}
        />
        <ProgressItem
          heading="Fruit Picking: February 9, 2025"
          firstline="40 lbs of tangerines"
          secondline=""
          image={img2925}
        />
        <ProgressItem
          heading="Fruit Picking: February 8, 2025"
          firstline="110 lbs of oranges"
          secondline=""
          image={img28252}
        />
        
        <ProgressItem
          heading="Fruit Picking: February 8, 2025"
          firstline="170 lbs of fruits"
          secondline=""
          image={img2825}
        />
        
        <ProgressItem
          heading="Fruit Picking: February 7, 2025"
          firstline="30 lbs of lemons"
          secondline=""
          image={img2725}
        />
        <ProgressItem
          heading="Fruit Picking: February 1, 2025"
          firstline="85 lbs of oranges"
          secondline=""
          image={img2125}
        />
        <ProgressItem 
          heading="Fruit Picking: January 26, 2025"
          firstline="30 lbs of lemons"
          secondline=""
          image={img12625}
        />
        <ProgressItem
          heading="Fruit Picking: January 4, 2025"
          firstline="122 lbs of lemons"
          secondline=""
          image={img1425}
        />
        <ProgressItem
          heading="Fruit Picking: January 3, 2025"
          firstline="30 lbs of lemons"
          secondline=""
          image={img1325}
        />
        
        <ProgressItem
          heading="Fruit Picking: December 27, 2024"
          firstline="132 lbs of lemons"
          secondline=""
          image={img1227}
        />

        <ProgressItem
          heading="Milestone: 1000 lbs donated"
          firstline="Reached December 23, 2024"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: December 23, 2024"
          firstline="201 lbs of persimmons"
          secondline=""
          image={img1223}
        />

        <ProgressItem
          heading="Fruit Picking: December 21, 2024"
          firstline="80 lbs of lemons"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: December 7, 2024"
          firstline="125 lbs of lemons"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Publication: November 14, 2024"
          firstline="FruitShare featured in Cambrian Living magazine"
          secondline=""
          image={img1114}
        />
        <ProgressItem
          heading="Fruit Picking: November 11, 2024"
          firstline="115 lbs of persimmons"
          secondline=""
          image={img1111}
        />

        <ProgressItem
          heading="Fruit Picking: October 13, 2024"
          firstline="55 lbs of pineapple guavas"
          secondline=""
          image={img1013}
        />

        <ProgressItem
          heading="Fruit Picking: September 8, 2024"
          firstline="35 lbs of pomegranates"
          secondline=""
          image={img0908}
        />

        <ProgressItem
          heading="Fruit Picking: August 15, 2024"
          firstline="10 lbs of apples"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: August 14, 2024"
          firstline="50 lbs of lemons"
          secondline=""
          image={img0814}
        />

        <ProgressItem
          heading="Fruit Picking: August 13, 2024"
          firstline="10 lbs of oranges"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: August 13, 2024"
          firstline="90 lbs of grapes"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: August 12, 2024"
          firstline="50 lbs of plums"
          secondline=""
          image={img08122}
        />

        <ProgressItem
          heading="Fruit Picking: August 12, 2024"
          firstline="32 lbs of plums"
          secondline=""
          image={img0812}
        />

        <ProgressItem
          heading="Fruit Picking: August 6, 2024"
          firstline="95 lbs of plums, lemons, and oranges"
          secondline=""
          image={img0806}
        />

        <ProgressItem
          heading="Fruit Picking: July 15, 2024"
          firstline="15 lbs of plums"
          secondline=""
          image={img0715}
        />

        <ProgressItem
          heading="Fruit Picking: June 30, 2024"
          firstline="25 lbs of oranges"
          secondline=""
          image=""
        />

        <ProgressItem
          heading="Fruit Picking: June 30, 2024"
          firstline="25 lbs of apricots"
          secondline=""
          image={img0630}
        />

        <ProgressItem
          heading="Founding: April 2024"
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