import React from "react";
function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media\largestBroker.svg" alt="" />
        </div>
        <div className="col-6 p-5">
          <h1 className="mt-3">Largest stock broker in India</h1>
          <p className="mb-5">2+ million Zerodha contribute to over 15% of all the volumes in India daily by trading and investing in:</p>
          <div className="row">
            <div className="col-6"> 
            <ul>
            <li><p>Futures and Options</p></li>
            <li><p>Commodity derivatives</p></li>
            <li> currency derivates</li>
          </ul>
            </div>
            <div className="col-6">
            <ul>
            <li><p>stocks and IPOS</p></li>
            <li><p>Direct mutual funds</p></li>
            <li> <p>Bonds and Govt. Securites</p></li>
          </ul>
            </div>

          </div>
         <img src="media\pressLogos.png" alt="presslogo" style={{width:"90%"}} />
        </div>
      </div>
    </div>
  )
}

export default Awards;
