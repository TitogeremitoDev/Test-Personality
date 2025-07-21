import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { UserProvider } from "./components/UserContext";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import Question from "./components/Question";
import Results from "./components/Results";

import "./App.css";


const questions = [
  { question: "¿Qué color te representa más?", options: ["Rojo 🔴", "Azul 🔵", "Verde 🟢", "Amarillo 🟡"] },
  { question: "¿Qué tipo de clima prefieres?", options: ["Calor 🌞", "Frío ❄️", "Templado 🍂", "Viento 🌬️"] },
  { question: "¿Qué animal te inspira?", options: ["León 🦁", "Delfín 🐬", "Águila 🦅", "Lobo 🐺"] },
  { question: "¿Qué elemento elegirías?", options: ["Fuego 🔥", "Agua 💧", "Tierra 🌱", "Aire 🌪️"] },
];


const elements = {
  "Rojo 🔴": "Fuego",
  "Azul 🔵": "Agua",
  "Verde 🟢": "Tierra",
  "Amarillo 🟡": "Aire",
  "Calor 🌞": "Fuego",
  "Frío ❄️": "Agua",
  "Templado 🍂": "Tierra",
  "Viento 🌬️": "Aire",
  "León 🦁": "Fuego",
  "Delfín 🐬": "Agua",
  "Águila 🦅": "Aire",
  "Lobo 🐺": "Tierra",
  "Fuego 🔥": "Fuego",
  "Agua 💧": "Agua",
  "Tierra 🌱": "Tierra",
  "Aire 🌪️": "Aire",
};

const keywords = {
  Fuego: "fire",
  Agua: "water",
  Tierra: "earth",
  Aire: "air",
};

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  }

  function determineElement(answers) {
    const counts = {};
    answers.forEach((answer) => {
      const elem = elements[answer];
      counts[elem] = (counts[elem] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b));
  }

async function fetchArtwork(keyword) {
  const res = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?q=${keyword}`);
  const data = await res.json();
  const validIds = data.objectIDs?.slice(0, 50) || [];

  for (let i = 0; i < validIds.length; i++) {
    const randomId = validIds[Math.floor(Math.random() * validIds.length)];
    const artRes = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomId}`);
    const artData = await artRes.json();
    if (artData.primaryImage) {
      setArtwork(artData);
      break;
    }
  }
}

  useEffect(() => {
    if (currentQuestionIndex === questions.length) {
      const result = determineElement(answers);
      setElement(result);
      fetchArtwork(keywords[result]);
    }
  }, [currentQuestionIndex]);

  return (
    <UserProvider>
      <Header />
      <Routes>
        <Route path="/" element={<UserForm />} />
        <Route
          path="/quiz"
          element={
            currentQuestionIndex < questions.length ? (
              <Question
                question={questions[currentQuestionIndex].question}
                options={questions[currentQuestionIndex].options}
                onAnswer={handleAnswer}
              />
            ) : (
              <Results element={element} artwork={artwork} />
            )
          }
        />
      </Routes>
    </UserProvider>
  );
}