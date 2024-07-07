import React from 'react'
import '../../App.css'
import './Home.css'
import fpfi from '../images/fruitfestPlaceholder.png'

function Home () {
    return (
        <>
            <div className='bodyContainer'>
                <div className='columnLeft'>
                    <h1>We don't let any fruits go to waste</h1>
                    <h4>Join our mission to link homeowners with a surpluss of fruits to communities and organizations that could benefit from extra food. 
                        By allowing our volunteers to come to your house and collect unpicked fruits, feel the satisfaction of knowing that your own garden 
                        is a source of food for hundreds of other people. </h4>
                    
                    <button className='registerButton'>Donate</button>
                    <button className='contactButton'>Contact</button>
                </div>
                
                <div className='columnRight'>
                    <img className="mainImage" src = {fpfi} alt="Cool Image"></img>
                </div>
            </div>
        </>
    )
}

export default Home;