import "./App.css";
import image from "./images/react.png";

function App() {
  let userName = "Rahna";

  console.log("React app started");

  return (

    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card text-center p-4">
            <h1 style={{color: "orange", fontSize: "30px"}}>
              Welcome to React Learning, {userName}
            </h1>

            <img src={image} alt="Internal" className="img-fluid mx-auto mt-3" style={{ width: "200px" }}/>

            <img src="https://files.ably.io/ghost/prod/2024/01/how-to-build-a-realtime-chart-with-react.png" alt="External" className="img-fluid mx-auto mt-3" style={{ width: "200px" }}/>

            <p className="text-primary mt-3">
              This is your first card with images and styles!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;