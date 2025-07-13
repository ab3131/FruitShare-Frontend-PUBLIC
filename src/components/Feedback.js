import React, {useState, useEffect } from 'react'
import './Feedback.css'
import Carousel from '../components/Carousel'

function Feedback() {
    const [show, setShow] = useState(3);

    const handleResize = () => {
        if (window.innerWidth < 700) {
            setShow(1);
        } else if(window.innerWidth < 1000) {
            setShow(2);
        } else {
            setShow(3);
        }
    };

    useEffect(() => {
        handleResize(); // Set initial value
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

  return (
    <>
        <div className='feedbackContainer'>
            <Carousel className='feedbackCarousel' show={show}>
                <div className='feedback'>
                    <h3 className='name'>Arleen G.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>What a great team and service!! Arrived on time with all the needed equipment. Were super respectful and polite, were quick, and appreciative. My trees had a lot of fruit, So I’m very happy this is going to a good cause. I never could’ve done this myself. Thank you so much for offering this wonderful service!!! I highly recommend!!!</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Stephanie J.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>I'm so happy to have found out about this organization through Nextdoor. They did an excellent job picking my abundance of persimmons from my tree for donation. Will look forward to having them come again next year. They were prompt and very kind. Great organization-highly recommend!</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Marilyn</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>A nice high school student and his father came to pick my fruit, including a huge quantity of grapefruit and some tangerines and lemons. They were on time and cleaned up the yard afterward. I was very impressed by their work!</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Armando</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>FruitShare, is an Excellent program! They are doing a great service for all . Hoping whoever receives the oranges they picked from my tree provide love and Vitamin C to the recipients 🙂 Great Job & program. (5 Stars )!</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Kindel L.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>This year was a banner year for our kumquat tree and FruitShare really helped us - both with picking and with getting fruit to families in need.</h4>
                </div>
                
                <div className='feedback'>
                    <h3 className='name'>Cass K.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>Excellent communication and clarity. Clarified which trees needed to be picked, whether any fruit was to be retained for the homeowner, and they picked carefully and cleaned up afterwards.</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Carol E.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>The crew was wonderful. They were careful, efficient, and thorough! We have a lot of fruit trees and it was a very big task! I will call on FruitShare again for help!</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Kathleen B.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>They were great and prompt. Made sure to inquire how much I wanted picked. Very professional and careful with the tree. I will use them again!</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Edith T.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>The staff arrived promptly, picked the fruit with impressive efficiency, and even took care to clean up most of the fallen fruit.</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Laura D.</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>These guys are so awesome. They came by and picked all the plums even cleaned up the ones that were on the ground! I am so glad to have something like this in the neighborhood to do good for others </h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>Anonymous</h3>
                    <h4 className='ref'>FruitSharer</h4>
                    <h4 className='longcontent'>The persons picking the fruit were efficient and friendly. They cleaned up the area nicely.</h4>
                </div>
                <div className='feedback'>
                    <h3 className='name'>MaryAnn W.</h3>
                    <h4 className='ref'>Nextdoor.com</h4>
                    <h4 className='longcontent'>Please allow me to Compliment your Wonderful, Thoughtful, Caring, Compassionate idea to reach out to our Communities to help them!</h4>
                </div>

                <div className='feedback'>
                    <h3 className='name'>Sharon S.</h3>
                    <h4 className='ref'>Nextdoor.com</h4>
                    <h4 className='longcontent'>That is a great service that you are providing!  Many people benefit!</h4>
                </div>
                
                <div className='feedback'>
                    <h3 className='name'>Mary F.</h3>
                    <h4 className='ref'>Nextdoor.com</h4>
                    <h4 className='longcontent'>Thank you for doing this. Something I’ve always thought about doing. So many homeowners just ignore their fruit trees.</h4>
                </div>

                <div className='feedback'>
                    <h3 className='name'>Denise H.</h3>
                    <h4 className='ref'>Nextdoor.com</h4>
                    <h4 className='longcontent'>Thank you for doing this</h4>
                </div>

                <div className='feedback'>
                    <h3 className='name'>Nima K.</h3>
                    <h4 className='ref'>Nextdoor.com</h4>
                    <h4 className='content'>What an amazing idea you kids have come up with🙏</h4>
                </div>
                
            </Carousel>
        </div>
    </>
  )
}

export default Feedback