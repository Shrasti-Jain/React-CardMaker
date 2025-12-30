import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = ({companyinfo}) => {
   let {company,level,location,logo,posted,role,salary,saved,type}=companyinfo; 
  return (
    <>
     <div className="card">
        <div className="top">
            <div className="left">
                <img src={logo} alt="" />
            </div>

            <div className="ri">
                <button> Save <Bookmark /></button></div>
        </div>

         <div className="center">
            <h3>{company}<span>{posted}</span></h3>

            <h5>{role}</h5>

            <div className="butn">
                <button>{type}</button>

                <button>{level}</button>
                </div>       
            </div>

        <div className="line"></div>

            <div className="bottom">
               
                 <div className="l">
                   <h4>{salary}</h4>

                   <h6>{location}</h6> 
                </div>

                <div className="r">
                    <button id='apply'>Apply now</button>
                </div>
              
            </div>
        </div> 
    </>
  )
}

export default Card
