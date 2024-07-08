import React from 'react'
import { useState } from 'react';
import '../pages/Donations.css'
import Button from '../Button'
import Popup from 'reactjs-popup';

function Donations() {
  const [ownerName, setOwnerName] = useState("")
  const [address, setAddress] = useState("")
  const [phone, getPhone] = useState("")
  const [fruit, getFruit] = useState("")
  const [schedDay, getSchedDay] = useState("")
  const [schedTime, getSchedTime] = useState("")
    
  const submitPickRequest = () => {
    //get values 
    //make api requests
    //confirmation notification
    return
  }
  
  return (
    <>

        <Popup trigger=
                {<button> Register to Have Your Fruits </button>} 
                modal nested>
                {
                    close => (
                        <form className='popupContainer'>
                          <>
                          <div className='columnContainer'>
                              <center><h2>Enter your Information</h2></center>
                              <div className='columnLeft2'>
                              <label>
                                Your Name:{"\t"}
                                <input id= "homeownerName" name={ownerName} onChange={(e) => setOwnerName(e.target.value)} type="text" />
                              </label>
                              <label>
                                Enter your address:{"\t"}
                                <input id="homeownerAddress" name = {address} onChange={(e) => setAddress(e.target.value)} type = "text"/>
                              </label>
                              <label>
                                Phone Number:{"\t"}
                                <input id= "homeownerPhone" name= {phone} onChange={(e) => getPhone(e.target.value)} type="text" />
                              </label>
                              </div>
                              <div className='columnRight2'>
                              <label>
                                Fruit Type:{"\t"}
                                <input id= "fruitType" name= {fruit} onChange={(e) => getFruit(e.target.value)} type="text" />
                              </label>
                              <label>
                                Enter a day for pickup:{"\t"}
                                <input id="scheduledDay" name = {schedDay} onChange={(e) => getSchedDay(e.target.value)} type = "text"/>
                              </label>
                              <label>
                                Enter a time for pickup:{"\t"}
                                <input id="scheduledTime" name = {schedTime} onChange={(e) => getSchedTime(e.target.value)} type = "text"/>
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
                          </>
                        </form>
                    )
                }
        </Popup>
    </>
  )
}

export default Donations