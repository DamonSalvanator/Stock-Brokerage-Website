import React from "react";
function Universe() {
  return (
    <div className="container">
      <div className="row text-center">
        <h1 className="mb-4">The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3 mt-5">
          <img className="mb-3"style={{width:"30%"}}  src="media\streakLogo.png" alt="" />
          <p className="text-small text-muted mb-5">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>

          <img className="mb-3"src="media\smallcaseLogo.png" alt="" />
          <p className="text-small text-muted mb-5">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-4 mt-5">
          <img className="mb-3 mt-4"style={{width:"43%"}} src="media\sensibullLogo.svg" alt="" />
          <p  className="text-small text-muted mb-5">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>

          <img className="mb-4 "style={{width:"40%"}} src="media\zerodhaFundhouse.png" alt="" />
          <p className="text-small text-muted mb-5">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-4 mt-5">
          <img className="mb-3"style={{width:"30%"}} src="media\dittoLogo.png" alt="" />
          <p className="text-small text-muted mb-5 ">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
          
          <img className="mb-3"src="media\goldenpiLogo.png" alt="" />
          <p className="text-small text-muted mb-5">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <button className='p-2 fs-5 btn btn-primary mb-5' style={{width:"20%",margin:"0 auto"}}>Signup Now</button>

      </div>
    </div>
  );
}

export default Universe;
