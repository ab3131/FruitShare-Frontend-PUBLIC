import React from 'react'
import "../pages/VolunteerResources.css";

import PickingPDF from '../PDFs/PickingGuide.pdf';
import NextdoorPostPDF from '../PDFs/NextdoorPosts.pdf';

function VolunteerResources() {
  return (
    <>
        <br />
        <br />
        <br />
        <center><h2>Volunteer Resources</h2></center>

        <div className="contentContainer">
            <h4>Picking Guide</h4>
            <object data={PickingPDF} type="application/pdf" className="PDFContainer">
                <p>Picking Guide for Volunteers</p>
            </object>

            <h4>Nextdoor Post Guide</h4>
            <object data={NextdoorPostPDF} type="application/pdf" className="PDFContainer">
                <p>Nextdoor Post Guide for Volunteers</p>
            </object>
        </div>
    </>
  )
}

export default VolunteerResources