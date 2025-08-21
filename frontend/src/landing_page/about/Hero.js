import React from "react";
function Hero() {
  return (
    <div className="container" style={{ width: "70%" }}>
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          Precision in trading, backed by cutting-edge technology. <br />
          Welcome to BullZee.
        </h1>
      </div>
      <div className="row p-5 mt-5 border-top text-muted" style={{ lineHeight: "1.8", fontSize: "1.2em" }}>
        <div className="col-6 p-5">
          <p>
            BullZee began as a personalized project aimed at simplifying the stock trading experience.
            With a focus on <strong>real-time data, trading APIs, and portfolio management</strong>, BullZee breaks down the
            complexities of modern finance, empowering individual investors with the tools and insights they need.
          </p>
          <p>
            Combining the power of <strong>React.js</strong> on the frontend and <strong>Node.js, Express.js, and MongoDB</strong> on the backend,
            BullZee ensures a seamless and secure trading experience.
          </p>
          <p>
            Our platform integrates advanced <strong>data visualization (Chart.js)</strong> and real-time synchronization using <strong>WebSockets</strong>.
            It also features strong <strong>user authentication</strong> using OAuth and JWT, maintaining both data integrity and security.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            BullZee is more than just a project. It's a step forward in financial technology, designed to help users
            make informed trading decisions, manage portfolios, and stay updated with market trends.
          </p>
          <p>
            I’ve integrated **cloud services (AWS)** and built **CI/CD pipelines** to streamline deployment and ensure BullZee scales effortlessly.
          </p>
          <p>
            Stay tuned for updates on new features and insights into finance tech through our <a href="#" style={{ textDecoration: "none" }}>blog</a>.
            Learn more about the latest in trading, stock markets, and financial regulations as we continue to grow.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
