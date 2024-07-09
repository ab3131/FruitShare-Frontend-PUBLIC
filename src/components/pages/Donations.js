import React from 'react'
import { useState, useEffect} from 'react';
import '../pages/Donations.css'
import Button from '../Button'
import Popup from 'reactjs-popup';
import {NotificationContainer, NotificationManager} from 'react-notifications';
import { Link } from 'react-router-dom';

function Donations() {
  const [ownerName, setOwnerName] = useState("")
  const [address, setAddress] = useState("")
  const [phone, getPhone] = useState("")
  const [fruit, getFruit] = useState("")
  const [schedDay, getSchedDay] = useState("")
  const [schedTime, getSchedTime] = useState("")

  const [isPopupOpen, setIsPopupOpen] = useState(false)

  //get requests from API
  const fetchRequests = () => {

  }

  useEffect(() => {
    fetchRequests()
  }, [])

  //add a new PickRequest
  const addRequest = (name, address, phone, fruit, schedDay, schedTime, currentDate, currentTime) => {
    
    
  }

  const deleteRequest = (id) => {

  }

  useEffect (() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("request")) {
      setIsPopupOpen(true);
    }
  }, []);

  const closePopup = (close) => {
    // Remove the "request" parameter from the URL
    const url = new URL(window.location);
    url.searchParams.delete("request");
    window.history.replaceState(null, "", url.toString());
    // Close the popup
    close();
  };
  
  return (
    <>
        <Popup open={isPopupOpen} onClose={() => setIsPopupOpen(false)} modal nested>
                {
                    close => (
                        <form className='popupContainer'>
                          <>
                          <div className='columnContainer'>
                              <center><h2>Thanks for signing up!</h2></center>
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
                                <Button className='variant1' onClick={() => {addRequest(); close(); }}>
                                        Submit Request
                                </Button>
                                <button className='variant2' onClick={() => closePopup(close)}>
                                        Cancel
                                </button>
                               
                            </div>
                          </>
                        </form>
                    )
                }
        </Popup>

        <div className='myDonationsBodyContent'>
          <h1>Current Donation Registrations</h1>
          <h4>You have no ongoing registrations. Once you register for a fruit pick, relevant information will show up here</h4>
          
          <br></br>
          <br></br>
          <br></br>
          <h1>Previous Donations</h1>
          <h4>You have no previous donations. But you can register for one anytime!</h4>
          
          <br></br>
          <br></br>
          
          <Link to='?request=new'>
            <center><Button className="variant1" onClick={() => setIsPopupOpen(true)}>Register to Have your Fruits Picked!</Button></center>
          </Link>
        </div>
        
    </>
  )
}

export default Donations