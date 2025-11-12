import React, { useState, useEffect } from "react";
import styled from "styled-components";

const MathsQuiz = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");

  // 🎲 Generate random question
  const generateQuestion = () => {
    const a = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    setNum1(a);
    setNum2(b);
    setUserAnswer("");
    setFeedback("");
  };

 
  useEffect(() => {
    generateQuestion();
  }, []);


  const checkAnswer = () => {
    const correct = num1 + num2;
    if (parseInt(userAnswer) === correct) {
      setFeedback("✅ Correct!");
      setScore(score + 1);
    } else {
      setFeedback(`❌ Wrong! Correct answer: ${correct}`);
    }

    // Show next question after short delay
    setTimeout(() => {
      generateQuestion();
    }, 1200);
  };

  return (
    <Container>
      <Title>🧮 Math Quiz Game</Title>
      <Question>
        {num1} + {num2} = ?
      </Question>

      <Input
        type="number"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Enter your answer"
      />

      <Button onClick={checkAnswer}>Submit</Button>

      <Feedback>{feedback}</Feedback>
      <Score>Score: {score}</Score>
    </Container>
  );
};

export default MathsQuiz;

// 🎨 Styled Components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f1f5f9;
  gap: 15px;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: #333;
`;

const Question = styled.h2`
  font-size: 2rem;
  color: #222;
`;

const Input = styled.input`
  padding: 10px;
  width: 180px;
  font-size: 1rem;
  text-align: center;
  border-radius: 8px;
  border: 2px solid #ccc;
  outline: none;

  &:focus {
    border-color: #000;
  }
`;

const Button = styled.button`
  background-color: #000;
  color: #fff;
  border: none;
  padding: 10px 25px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #444;
    transform: scale(1.05);
  }
`;

const Feedback = styled.p`
  font-size: 1.2rem;
  height: 30px;
  color: #222;
`;

const Score = styled.h3`
  font-size: 1.3rem;
  color: #555;
`;
