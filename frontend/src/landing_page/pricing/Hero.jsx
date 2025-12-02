import React from "react";
function Hero() {
  return (
    <div className="container mt-5">
      <div className="row text-center border-bottom">
        <h1>Pricing</h1>
        <p className="fs-4 text-muted mb-5 mt-3">
          Free equity investments and flat ₹20 traday and F&O trades
        </p>
      </div>
      <div
        className="row p-5 mt-5 text-center"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "nowrap",
        }}
      >
        <div className="col-4 p-5 ml-5">
          <img src="media/images/pricingEquity.svg" />
          <h1 className="fs-2">Free equity delivery</h1>
          <p className="fs-5 text-muted mb-5 mt-3">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 p-4">
          <img src="media/images/intradayTrades.svg" />
          <h1 className="fs-2">Intraday and F&O trades</h1>
          <p className="fs-5 text-muted mb-5 mt-3">
            Flat ₹ 20 or 0.03% (whichever is lower) <br /> per executed order on
            intraday trades <br /> across equity, currency, and commodity <br />{" "}
            trades. Flat ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 p-5">
          <img src="media/images/pricing0.svg" />
          <h1 className="fs-2">Free direct MF</h1>
          <p className="fs-5 text-muted mb-5 mt-3">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
