import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../pages/Donations.css';
import Button from '../Button';
import Popup from 'reactjs-popup';
import createRoot from 'react-dom/client';
import Card from 'react-bootstrap/Card';
import emailjs from '@emailjs/browser';



function Donations() {
  const [ownerName, setOwnerName] = useState("");
  const [contactInfo, setContactInfo] = useState("")
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [fruit, setFruit] = useState("");
  const [schedDay, setSchedDay] = useState("");
  const [schedTime, setSchedTime] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
 
  //confirmation email code
  const sendEmail = (toName, date, time, to_email) => {

    const templateParams = {
      to_name: toName,
      date: date,
      time: time,
      to_email: to_email, 
    };

    emailjs.send(
      'fruitshare',
      'pick_request_confirm', 
      templateParams,
      'hw-e4NXTuzPQ4Tys-'
    )
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
    })
    .catch((err) => {
      console.log('FAILED...', err);
    });
  };

  
  // Add a new PickRequest
  const addRequest = async (name, contact, address, schedDay, schedTime) => {
    if(localStorage.getItem('userEmail') != null) {
      try {
        var email = localStorage.getItem('userEmail');
        const response = await axios.get(`http://localhost:9090/api/findUserByEmail/${email}`);
        
        const userData = response.data;
        const id = userData.id;

        id = "";
        id = contact;
        
        const dateObj = new Date();
        await axios.post('http://localhost:9090/api/addNewPickRequest', {
          'userId': id.toString(),
          "homeownerName": name.toString(),
          "postDate": dateObj.toISOString().split('T')[0],
          "postTime": dateObj.toTimeString().split(' ')[0],
          "scheduledDate": schedDay.toString(),
          "scheduledTime": schedTime.toString(),
          "address": address.toString(),
          "fruitType": "NA",
          "imageURL": "",
          "isCompleted": false
        });
        alert("Your request has been submitted!");
        //sendEmail(name.toString(), schedDay.toString(), schedTime.toString(), localStorage.getItem('userEmail'))
        window.location.reload()
        
        console.log('done');
      } catch (error) {
        console.error("Something went wrong:", error);
        alert("Something went wrong: " + error.message);
      }
    }
    else {
      //sendEmail('Arav', '7/22/2024', '3:45', 'aditya2008jha@gmail.com')
      alert('Please sign in to make a pick request')
    }
  };

  const closePopup = (close) => {
    // Remove the "request" parameter from the URL
    const url = new URL(window.location);
    url.searchParams.delete("request");
    window.history.replaceState(null, "", url.toString());
    // Close the popup
    close();
    setIsPopupOpen(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("request")) {
      setIsPopupOpen(true);
    }
  }, []);

  //
  //Past and ongoing request stuff
  //
  const getUserArchives = async (email) => {
    try {
        const response = await axios.get(`http://localhost:9090/api/findUserByEmail/${email}`);
        const h4Past = document.querySelector("h4.pastDonates");
        const h4Current = document.querySelector('h4.currentDonates');
        
        const userData = response.data;
        const id = userData.id;
        
        const pastRequests = await axios.get(`http://localhost:9090/api/getFinishedRequests/${id}`);
        const pastRequestData = pastRequests.data;
        
        const currentRequests = await axios.get(`http://localhost:9090/api/getUnfinishedRequests/${id}`);
        const currentRequestData = currentRequests.data;
        
        if (pastRequestData && pastRequestData.length > 0) {
            const pastRequestDisplay = pastRequestData.map((obj, index) => `${index + 1}. Date: ${obj.scheduledDate}. Time: ${obj.scheduledTime}`).join('\n');
            h4Past.innerText = pastRequestDisplay;
        } else {
            h4Past.innerText = "You do not have any past donations.";
        }

        if (currentRequestData && currentRequestData.length > 0) {
            const currentRequestDisplay = currentRequestData.map((obj, index) => `${index + 1}. Date: ${obj.scheduledDate}. Time: ${obj.scheduledTime}`).join('\n');
            h4Current.innerText = currentRequestDisplay;
        } else {
            h4Current.innerText = "You do not have any current donations, please submit a new pick request.";
        }
    } catch (error) {
        console.error('Error:', error);
    }
}


  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    const h4Current = document.querySelector("h4.currentDonates");
    const h4Past = document.querySelector('h4.pastDonates');
    if(email == null) {
      //tell the user to sign in to view their past and current donations
      h4Current.innerText = "Please sign in to view your current donations.";
      h4Past.innerText = "Please sign in to view your past donations."
    }
    else {
      getUserArchives(email);
    }
    
    
  }, []);

  return (
    <div className={`mainContent ${isPopupOpen ? 'shrink' : ''}`}>
      <Popup open={isPopupOpen} onClose={() => setIsPopupOpen(false)} modal nested>
        {close => (
          <form className={`popupContainer ${isPopupOpen ? 'open' : ''}`}>
            <div className='columnContainer'>
              <center><h3>Thanks for signing up!</h3></center>
              <div className='columnLeft2'>
              <label>
                  Your Name (Optional):
                  <input id="name" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} type="text" />
                </label>
                <label>
                  Email or Phone #:
                  <input id="contact" value={contactInfo} onChange={(e) => setContactInfo(e.target.value)} type="text" />
                </label>
                <label>
                  Street Name:
                  <input id="homeownerAddress" value={address} onChange={(e) => setAddress(e.target.value)} type="address" />
                </label>
              </div>
              <div className='columnRight2'>
                <label>
                  Enter a day for pickup (Optional):
                  <input id="scheduledDay" value={schedDay} onChange={(e) => setSchedDay(e.target.value)} type="date" />
                </label>
                <label>
                  Enter a time for pickup (Optional):
                  <input id="scheduledTime" value={schedTime} onChange={(e) => setSchedTime(e.target.value)} type="time" />
                </label>
              </div>
            </div>
            <div className='buttons'>
              <Button className='variant1' onClick={() => {
                addRequest(ownerName, address, phone, fruit, schedDay, schedTime);
                close();
              }}>
                Submit Request
              </Button>
              <button className='variant2' onClick={() => closePopup(close)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </Popup>

      <div className='myDonationsBodyContent'>
        <h2>Current Donation Registrations</h2>
        <h4 className = "currentDonates">This feature is currently under development, you should receive a confirmation email concerning your donation and additional information</h4>
        <br></br>
        <br></br>
        <br></br>

        <h2>Previous Donations</h2>
        <h4 className = 'pastDonates'>This feature is currently under development.</h4>
        <Link to='?request=new'>
          <center><Button className="variant1" onClick={() => setIsPopupOpen(true)}>Register to Have your Fruits Picked!</Button></center>
        </Link>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
      </div>
    </div>
  );
}

export default Donations;
