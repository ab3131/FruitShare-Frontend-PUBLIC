import React from 'react'
import '../../App.css'
import '../pages/Donations.css'
import Button from '../Button'
import Popup from 'reactjs-popup';

function Donations() {
  const submitPickRequest = () => {
    //get values 
    
    //interact with the api
    return
  }

  
  return (
    <>

        <Popup trigger=
                {<button> Register to Have Your Fruits Picked </button>} 
                modal nested>
                {
                    close => (
                        
                        <div className='newPost-popup'>
                          
                            <div className='popupContainer'>
                              <div className='columnLeft'>
                              <label>
                                Your Name:
                                <input id= "homeownerName" name="homeownerName"type="text" />
                              </label>
                              <label>
                                Enter your address:
                                <input id="homeownerAddress" name = "homeownerAddress" type = "text"/>
                              </label>
                              <label>
                                Phone Number:
                                <input id= "homeownerPhone" name="homeownerPhone"type="text" />
                              </label>
                              </div>
                              <div className='columnRight'>
                              <label>
                                Fruit Type:
                                <input id= "fruitType" name="fruitType"type="text" />
                              </label>
                              <label>
                                Enter a day for pickup:
                                <input id="scheduledDay" name = "scheduledDay" type = "text"/>
                              </label>
                              <label>
                                Enter a time for pickup:
                                <input id="scheduledTime" name = "scheduledTime" type = "text"/>
                              </label>
                              </div>
                        
                            </div>
                            <div className = 'buttons'>
                                <Button className='variant1' onClick=
                                    {() => close()}>
                                        Submit Request
                                </Button>
                                <button className='variant2' onClick=
                                    {() => close()}>
                                        Cancel
                                </button>
                               
                            </div>
                        </div>
                    )
                }
        </Popup>
    </>
  )
}

export default Donations