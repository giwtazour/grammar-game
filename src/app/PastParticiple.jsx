"use client";

import { useState, useEffect } from "react";
import { FaLightbulb } from "react-icons/fa";

import checkMistakes from "./checkMistakes";

function PastParticiple({ handleWrongAnswerCount }) {
  const [round, setRound] = useState(0);
  const [data, setData] = useState(null);
  const [value, setValue] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const [message, setMessage] = useState("");
  const roundData = data && data[round];
  const [showHelp, setShowHelp] = useState(false);
  const [hintMessage, setHintMessage] = useState("");
  const [showButton, setShowButton] = useState(true);
  const [wrongAnswerCount, setWrongAnswerCount] = useState(0);

  function handleWrongAnswerCount() {
    setWrongAnswerCount((prev) => prev + 1);
  }

useEffect(() => {
  if (wrongAnswerCount >= 3) {
    setShowHelp(true);
    setWrongAnswerCount(0);
  } 
}, [wrongAnswerCount]);

  function nextRound() {
    setRound((prev) => (prev === 19 ? 0 : prev + 1));
    setValue("");
    setHintMessage("");
    setShowHelp (false);
  }
  const test = () => {
    setHintMessage(roundData.pastParticiple);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      checkValue();
      setValue("");
    }
  };

  function getAnswer(e) {
    setValue(e.target.value);
    setIsWrong(false);
  }

  function checkValue() {
    if (
      value.trim().toLowerCase() === roundData?.pastParticiple?.toLowerCase()
    ) {
      nextRound();
      setIsWrong(false);
      setMessage("");
      setValue("");
    } else {
      setIsWrong(true);
      setValue("");
      handleWrongAnswerCount();
      const messageWrongAnswer = checkMistakes(
        value,

        roundData?.pastParticiple,
      );
      setMessage(messageWrongAnswer || "");
      setTimeout(() => setIsWrong(false), 1000);
      setTimeout(() => setMessage(""), 1000);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const localData = localStorage.getItem("gameData");
    if (localData) {
      setData(JSON.parse(localData));
      return;
    }

    const res = await fetch("http://localhost:3000/api/chat");
    const responseData = await res.json();
    setData(responseData?.verbs);
    localStorage.setItem("gameData", JSON.stringify(responseData?.verbs));
  };

  return (
    <>
      <div>
        <p className="flex justify-end text-red-600 ">
          You are in round {round + 1}/20
        </p>
      </div>
      <div className="flex flex-row justify-between ">
        <p className="text-red-500 text-xl font-medium">
          {roundData?.irregular}
        </p>

        <button onClick={nextRound} className="bg-amber-500 p-3 rounded-lg">
          {">>"}
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-medium text-green-700">
          Find the Past Participle Form of this Verb!
        </h3>
        <input
          autoFocus
          value={value}
          onKeyDown={handleKeyDown}
          onChange={getAnswer}
          className={`border rounded-lg px-3 py-2 
    text-gray-800 placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-green-400
    ${isWrong ? "border-red-500 text-red-500" : "border-green-400"}
  `}
          placeholder="Past participle..."
        />
      </div>
      <div className="flex justify-between  ">
        <button
          onClick={checkValue}
          className=" bg-green-500 text-white px-6 py-2 rounded-lg  self-start hover:bg-green-600 transition m-1.5 cursor-pointer"
        >
          check
        </button>

        {message && <p className="text-red-500 font-medium mt-2">{message}</p>}
        {hintMessage && (
          <p className="text-red-500 font-medium mt-2">Hint: {hintMessage}</p>
        )}
        {showHelp && showButton && (
          <button
            className="flex items-center gap-2 cursor-pointer"
            onClick={test}
          >
            <FaLightbulb />
            hint
          </button>
        )}
      </div>
    </>
  );
}
export default PastParticiple;
