import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      Personne: {
        fullName: "Kouadio Menzan Abdoul Kader",
        bio: "Développeur web passionné par React, l'IA et le design.",
        imgSrc: "/image/IMG-20251026-WA0001.jpg", // <-- chemin vers ton image
        profession: "Développeur Full Stack",
      },
      montre: false,
      timeSinceMount: 0,
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prev) => ({ timeSinceMount: prev.timeSinceMount + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prev) => ({ montre: !prev.montre }));
  };

  render() {
    const { Personne, montre, timeSinceMount } = this.state;

    return (
      <div className="App">
        <div className="center-box">
          <h1 className="title">Profil d'une Personne</h1>

          <button className="btn" onClick={this.toggleShow}>
            {montre ? "Masquer le profil" : "Afficher le profil"}
          </button>

          {montre && (
            <div className="card">
              <div className="card-img">
                <img src={Personne.imgSrc} alt="Profil" />
              </div>
              <div className="card-body">
                <h2>{Personne.fullName}</h2>
                <h4>{Personne.profession}</h4>
                <p>{Personne.bio}</p>
              </div>
            </div>
          )}

          <p className="timer">
            ⏱ Temps écoulé depuis le montage : {timeSinceMount} secondes
          </p>
        </div>
      </div>
    );
  }
}

export default App;
