import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5  border-top">
        <h1 className=" text-center"> People</h1>
      </div>
      <div
        className="row p-3   text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="./media/images/HenilBhuva.jpg"
            style={{ borderRadius: "100%", width: "50%", height:"60" }}
          />
          <h4 className="mt-5">Henil Bhuva</h4>
          <h6>UnderGrad</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            I am Henil Bhuva, a Computer Science student at BMSIT. I have worked
            on several projects, like creating a government institution website
            as part of DevCraft'24, and building BullZee," a personalized stock
            market trading platform. It's similar to Zerodha but tailored for
            learning finance, real-time stock data, and trading APIs.
          </p>
          <p>
            Currently, I interned at DELOAI as a Web Development Intern, where I
            learned new technologies and improved my skills in web development
            using MERN stack.
          </p>
          <p>
            You can connect with me on{" "}
            <a href="" style={{ textDecoration: "none" }}>
              LinkedIn
            </a>{" "}
            or check out my work on{" "}
            <a href="" style={{ textDecoration: "none" }}>
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
