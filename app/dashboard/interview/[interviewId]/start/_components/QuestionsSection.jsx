import { Lightbulb, Volume2 } from "lucide-react";
import React from "react";

function QuestionsSection({ mockInterviewQuestion, activeQuestionIndex }) {
const textToSpeach = (text) => {
  if ("speechSynthesis" in window) {
    const synth = window.speechSynthesis;
    const speech = new SpeechSynthesisUtterance(text);

    // Wait for voices to be loaded
    const setVoice = () => {
      const voices = synth.getVoices();

      // Example: Pick a female English voice (or any preferred variant)
      const preferredVoice = voices.find(voice =>
        voice.name.includes("Female") || (voice.lang === "en-US" && voice.name.includes("Google"))
      );

      // Fallback if preferred voice not found
      speech.voice = preferredVoice || voices[0];

      synth.speak(speech);
    };

    // Some browsers load voices asynchronously
    if (synth.getVoices().length === 0) {
      synth.onvoiceschanged = setVoice;
    } else {
      setVoice();
    }
  } else {
    alert("Sorry, Your browser does not support text to speech");
  }
};

  return (
    mockInterviewQuestion && (
      <div className="p-5 border rounded-lg my-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {mockInterviewQuestion&& mockInterviewQuestion.map((question, index) => (
  <h2
    key={index}
    className={`p-2 border rounded-full
    text-xs md:text-sm text-center cursor-pointer
    ${activeQuestionIndex == index && 'bg-primary text-white'}`}
  >
    Question #{index + 1}
  </h2>
))}
        </div>
        <h2 className="my-5 text-md md:text-lg">
          {mockInterviewQuestion[activeQuestionIndex]?.question}
        </h2>
        <Volume2
          className="cursor-pointer"
          onClick={() =>
            textToSpeach(mockInterviewQuestion[activeQuestionIndex]?.question)
          }
        />

        <div className="border rounded-lg p-5 bg-blue-100 mt-20 ">
          <h2 className="flex gap-2 items-center text-primary">
            <Lightbulb />
            <strong>Note:</strong>
          </h2>
          <h2 className="text-sm text-primary my-2">
            {process.env.NEXT_PUBLIC_QUESTION_NOTE}
          </h2>
        </div>
      </div>
    )
  );
}

export default QuestionsSection;
