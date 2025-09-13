import { useState } from "react";
import "./Game.scss";
import Button from "../Button/Button";

const choices = ["paper", "scissors", "rock"];

const Game = () => {
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [computerChoice, setComputerChoice] = useState<string | null>(null);
  const [ShadowWave, setShadowWave] = useState<boolean | null>(null)
  const [result, setResult] = useState<string>("");
  const [score, setScore] = useState<number>(0);
  const [showRules, setShowRules] = useState(false);

  const handleChoice = (choice: string) => {
    const computer = choices[Math.floor(Math.random() * 3)];
    setUserChoice(choice);
    setComputerChoice(computer);
    determineWinner(choice, computer);
  };

  const determineWinner = (user: string, computer: string) => {
    if (user === computer) {
      setResult("Draw!");
      setShadowWave(null);
    } else if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      setResult("You Win!");
      setScore(score + 1);
      setShadowWave(true);
    } else {
      setResult("You Lose!");
      setScore(score > 0 ? score - 1 : 0);
      setShadowWave(false)
    }
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
  };

  return (
    <div className="game-container">
        <header>
            <nav>
                <h1 className="title">ROCK PAPER SCISSORS</h1>
                <section className="scoreboard">
                    <h2 className="scoreboard__title">Score</h2>
                    <p className="scoreboard__score">{score}</p>
                </section>
            </nav>
        </header>
        <main>
            {!userChoice ? (
                <div className="choices">
                    {choices.map((c) => (
                        <Button key={c} choice={c} onClick={handleChoice} />
                    ))}
                </div>
            ) : (
                <div className="results">
                    <div className="cards">
                        <div className="card">
                            <p>You picked</p>
                            <div className={`choice-btn ${userChoice.toLowerCase()} ${ShadowWave === true ? "wave" : ""}`}>
                                <img src={`images/icon-${userChoice}.svg`} alt={userChoice} loading="lazy"/>
                            </div>
                        </div>
                        <div className="card">
                            <p>Computer picked</p>
                            <div className={`choice-btn ${computerChoice?.toLowerCase()} ${ShadowWave === false ? "wave" : ""}`}>
                                <img src={`images/icon-${computerChoice}.svg`} alt="icon" loading="lazy"/>
                            </div>
                        </div>
                    </div>
                    <h2>{result}</h2>
                    <button className="reset-btn" onClick={resetGame}>PLAY AGAIN</button>
                </div>
            )}
        </main>
        <footer>
            <button className="rules" type="button" aria-label="Rules" onClick={() => setShowRules(!showRules)}>RULES</button>
        </footer>
        <div className={`rules-body ${showRules ? "show" : ""}`}>
            <h2>RULES</h2>
            <img src="/images/image-rules.svg" alt="Rules image" />
        </div>
    </div>
  );
};

export default Game;
