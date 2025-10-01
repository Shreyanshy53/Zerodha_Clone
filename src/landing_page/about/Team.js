import React from "react";

function Team() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h3 className="text-muted">People</h3>
      </div>

      {/* Row banani hogi columns ke liye */}
      <div className="row align-items-center mt-4">
        {/* Left side image */}
        <div className="col-6 d-flex justify-content-center">
          <img
            src="media/images/nithinKamath.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
            className="img-fluid"
            alt="Nithin Kamath"
          />
        </div>

        {/* Right side text */}
        <div className="col-6 text-start">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC). Playing
            basketball is his zen.
          </p>
          <p>Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> / <a href="">Twitter</a></p>
        </div>
      </div>
    </div>
  );
}

export default Team;
