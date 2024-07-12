import React from 'react'
import '../../App.css'
import './Home.css'
import fpfi from '../images/fruitfestPlaceholder.png'
import vsketch from '../images/volunteersketch.jpg'
import fsketch from '../images/fruitsketch.jpg'
import hsketch from '../images/homesketch.jpg'
import Button from '../Button'
import { Link } from 'react-router-dom'
import CountUp from 'react-countup';
import Card from 'react-bootstrap/Card';


function Home () {
    return (
        <>
            <div className='bodyContainer'>
                <div className='columnLeft'>
                    <h1>We don't let any fruits go to waste</h1>
                    <h4>Join our mission to link homeowners who have a surplus of fruits to communities and organizations that could benefit from that extra produce. </h4>
                    
                    <Link to='/Donations?request=new'>
                        <Button className='variant1'>Donate</Button>
                    </Link>
                    <Link to='/Homeowners'>
                        <Button className='variant2'>Learn More</Button>
                    </Link>
                </div>
                
                <div className='columnRight'>
                    <img className="mainImage" src = {fpfi} alt="Cool Image"></img>
                </div>
            </div>
            <center>
                <div className = 'stats'>
                    <div className = 'volunteerStats'>
                        <img className="vimage" src = {vsketch} alt="Volunteer Image"></img>
                        <h2><CountUp end = {2} duration={3} className = "vstats"></CountUp></h2>
                        <h4 className = 'volunteerss'>Volunteers</h4>
                        

                    </div>
                    <div className = 'homeownersStats'>
                        <img className="himage" src = {hsketch} alt="Home Image"></img>
                        <h2><CountUp end = {3} duration={3}></CountUp></h2>
                        <h4 className = 'volunteerss'>Homeowners</h4>
                        
                    </div>
                    <div className = 'fruitStats'>
                        <img className="fimage" src = {fsketch} alt="Fruit Image"></img>
                        <h2><CountUp end = {50} duration={4}></CountUp></h2>
                        <h4 className = 'volunteerss'>Lbs of fruit donated</h4>
                    </div>
                </div>
            </center>
            <br></br>
            <br></br>
            <br></br>
            <div className = "blogs">
                <center>
                    <Card className = 'firstblog' style={{ width: '18rem' }}>
                        <Card.Img variant="top" src={hsketch} />
                        <Card.Body>
                            <Card.Title>Get Started</Card.Title>
                            <Card.Text>
                            Do you want to sign up for Frooty Tooties? Click here to learn more:
                            </Card.Text>
                            <Button className="variant1">Read More</Button>
                        </Card.Body>
                    </Card>
                    <Card className = 'secondblog' style={{ width: '18rem' }}>
                        <Card.Img variant="top" src={vsketch} />
                        <Card.Body>
                            <Card.Title>Get Started</Card.Title>
                            <Card.Text>
                            Do you want to sign up for Frooty Tooties? Click here to learn more:
                            </Card.Text>
                            <Button className="variant1">Read More</Button>
                        </Card.Body>
                    </Card>
                </center>
            </div>
        </>
    )
}

export default Home;