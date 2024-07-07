import React from 'react'
import '../../App.css'
import './Home.css'
import fpfi from '../images/fruitfestPlaceholder.png'

function Home () {
    return (
        <>
            <div className='bodyContainer'>
                <div className='leftColumn'>
                    <h2>We don't let any fruits go to waste!</h2>
                    <h4>Hi there! We are two high schoolers with a unique idea to improve our community. Throughout our lives, we have noticed that many homeowners have fruit trees that produce high volumes of fruit that either go unpicked or fall to the ground and go bad. Our solution to this issue is Fruit Distribution; without free service, homeowners with a surplus of fruits can register to have their fruit picked and keep a portion for themselves. The rest is donated to food-realted organizations and put to good use. We aim to take fresh, tasty fruit that would otherwise get wasted and give it to communities that need it.</h4>
                </div>
                
                <div className='rightColumn'>
                    <img src = {fpfi} alt="Cool Image"></img>
                </div>
            </div>
        </>
    )
}

export default Home;