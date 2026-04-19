import React, { useState } from 'react';
import { BookOpen, MessageSquare, Headphones, Mic, CheckCircle2, XCircle, RotateCcw, ArrowRight, Volume2 } from 'lucide-react';
import { useLearningStore } from '../stores/useLearningStore';
import { englishWords, grammarQuestions, listeningAudios } from '../data/mockData';

type LearningMode = 'vocabulary' | 'grammar' | 'speaking' | 'listening';

export const Learn: React.FC = () => {
  const { selectedLanguage, progress, updateProgress } = useLearningStore();
  const [mode, setMode] = useState<LearningMode>('vocabulary');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(0);

  const vocabularyWords = englishWords;

  const learningModes = [
    { id: 'vocabulary', icon: BookOpen, label: 'Vocabulary', color: 'from-blue-400 to-blue-600' },
    { id: 'grammar', icon: MessageSquare, label: 'Grammar', color: 'from-green-400 to-green-600' },
    { id: 'speaking', icon: Mic, label: 'Speaking', color: 'from-purple-400 to-purple-600' },
    { id: 'listening', icon: Headphones, label: 'Listening', color: 'from-orange-400 to-orange-600' },
  ];

  const handleVocabularyComplete = () => {
    setCompleted(prev => prev + 1);
    if (currentIndex < vocabularyWords.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowAnswer(false);
    } else {
      updateProgress(10, 5);
    }
  };

  const handleGrammarAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    const correct = optionIndex === grammarQuestions[currentIndex].correct;
    setIsCorrect(correct);
    if (correct) {
      setCompleted(prev => prev + 1);
    }
  };

  const handleGrammarNext = () => {
    if (currentIndex < grammarQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      updateProgress(10, 3);
    }
  };

  const handleListeningAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    const correct = optionIndex === listeningAudios[currentIndex].correct;
    setIsCorrect(correct);
    if (correct) {
      setCompleted(prev => prev + 1);
    }
  };

  const handleListeningNext = () => {
    if (currentIndex < listeningAudios.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      updateProgress(10, 2);
    }
  };

  const currentWord = vocabularyWords[currentIndex];
  const currentGrammar = grammarQuestions[currentIndex];
  const currentListening = listeningAudios[currentIndex];

  return (
    <div className="min-h-screen bg-cream-50 pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center mb-6">
            <h1 className="font-playfair text-3xl font-bold text-accent-500 mb-2">
              Learning Mode
            </h1>
            <p className="text-gray-600">
              {selectedLanguage ? `Practicing ${selectedLanguage.name}` : 'Select a language to begin'}
            </p>
          </div>

          {/* Mode Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {learningModes.map((m) => {
              const Icon = m.icon;
              const isActive = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    setMode(m.id as LearningMode);
                    setCurrentIndex(0);
                    setShowAnswer(false);
                    setSelectedOption(null);
                    setIsCorrect(null);
                  }}
                  className={`flex flex-col items-center space-y-2 p-4 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-br ' + m.color + ' text-white shadow-lg'
                      : 'bg-white hover:bg-cream-50 text-gray-700 border border-gray-200'
                  }`}
                >
                  <Icon size={28} />
                  <span className="font-semibold">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              {mode.charAt(0).toUpperCase() + mode.slice(1)} Progress
            </span>
            <span className="text-sm font-bold text-primary-600">
              {completed} / {mode === 'vocabulary' ? vocabularyWords.length : mode === 'grammar' ? grammarQuestions.length : listeningAudios.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
              style={{
                width: `${(completed / (mode === 'vocabulary' ? vocabularyWords.length : mode === 'grammar' ? grammarQuestions.length : listeningAudios.length)) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Vocabulary Mode */}
        {mode === 'vocabulary' && currentWord && (
          <div className="animate-slide-up">
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
              <div className="text-center">
                <div className="mb-8">
                  <span className="text-6xl md:text-7xl font-bold text-accent-500 font-playfair">
                    {currentWord.term}
                  </span>
                </div>

                {currentWord.pronunciation && (
                  <div className="flex items-center justify-center space-x-2 mb-6 text-gray-500">
                    <Volume2 size={20} />
                    <span className="text-lg">{currentWord.pronunciation}</span>
                  </div>
                )}

                {!showAnswer ? (
                  <button
                    onClick={() => setShowAnswer(true)}
                    className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    Show Translation
                  </button>
                ) : (
                  <div className="space-y-6 animate-slide-up">
                    <div className="py-6">
                      <p className="text-3xl md:text-4xl font-semibold text-primary-600 mb-4">
                        {currentWord.translation}
                      </p>
                      {currentWord.example && (
                        <p className="text-gray-600 text-lg italic max-w-lg mx-auto">
                          "{currentWord.example}"
                        </p>
                      )}
                    </div>
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => setShowAnswer(false)}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <RotateCcw size={20} />
                        <span>Review</span>
                      </button>
                      <button
                        onClick={handleVocabularyComplete}
                        className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                      >
                        <CheckCircle2 size={20} />
                        <span>Got it!</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Word Cards Navigation */}
            <div className="flex justify-center mt-8 space-x-2">
              {vocabularyWords.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary-500 w-6'
                      : index < currentIndex
                      ? 'bg-green-400'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Grammar Mode */}
        {mode === 'grammar' && currentGrammar && (
          <div className="animate-slide-up">
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-accent-500 mb-4">
                  Question {currentIndex + 1}
                </h3>
                <p className="text-xl text-gray-700">{currentGrammar.question}</p>
              </div>

              <div className="space-y-3">
                {currentGrammar.options.map((option, index) => {
                  let buttonClass = 'border-gray-300 hover:bg-cream-50 text-gray-700';
                  if (selectedOption !== null) {
                    if (index === currentGrammar.correct) {
                      buttonClass = 'border-green-500 bg-green-50 text-green-700';
                    } else if (index === selectedOption && !isCorrect) {
                      buttonClass = 'border-red-500 bg-red-50 text-red-700';
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => selectedOption === null && handleGrammarAnswer(index)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 ${buttonClass} ${
                        selectedOption === null ? 'hover:border-primary-400' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-lg">{option}</span>
                        {selectedOption === index && isCorrect && <CheckCircle2 size={24} className="text-green-500" />}
                        {selectedOption === index && !isCorrect && <XCircle size={24} className="text-red-500" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-8 text-center animate-slide-up">
                  {!isCorrect && (
                    <p className="text-red-600 mb-4 font-medium">
                      Not quite! The correct answer is highlighted above.
                    </p>
                  )}
                  <button
                    onClick={handleGrammarNext}
                    className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2 mx-auto"
                  >
                    <span>{currentIndex < grammarQuestions.length - 1 ? 'Next Question' : 'Complete Lesson'}</span>
                    <ArrowRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Speaking Mode */}
        {mode === 'speaking' && (
          <div className="animate-slide-up">
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce-subtle">
                <Mic className="text-white" size={64} />
              </div>
              <h3 className="text-2xl font-bold text-accent-500 mb-4">
                Speaking Practice
              </h3>
              <p className="text-gray-600 text-lg mb-8 max-w-lg mx-auto">
                Click the microphone and repeat the phrase to practice your pronunciation
              </p>
              <div className="bg-cream-50 rounded-2xl p-6 mb-8">
                <p className="text-xl font-medium text-accent-500">
                  "Hello, nice to meet you!"
                </p>
              </div>
              <button className="px-12 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
                Start Recording
              </button>
            </div>
          </div>
        )}

        {/* Listening Mode */}
        {mode === 'listening' && currentListening && (
          <div className="animate-slide-up">
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Headphones className="text-white" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-accent-500 mb-4">
                  {currentListening.title}
                </h3>
                <button className="px-8 py-3 bg-gray-100 text-accent-500 rounded-xl font-semibold hover:bg-gray-200 transition-colors duration-200 flex items-center space-x-2 mx-auto">
                  <Volume2 size={20} />
                  <span>Play Audio</span>
                </button>
              </div>

              <div className="mt-8">
                <p className="text-lg font-medium text-gray-700 mb-4 text-center">
                  {currentListening.question}
                </p>

                <div className="space-y-3">
                  {currentListening.options.map((option, index) => {
                    let buttonClass = 'border-gray-300 hover:bg-cream-50 text-gray-700';
                    if (selectedOption !== null) {
                      if (index === currentListening.correct) {
                        buttonClass = 'border-green-500 bg-green-50 text-green-700';
                      } else if (index === selectedOption && !isCorrect) {
                        buttonClass = 'border-red-500 bg-red-50 text-red-700';
                      }
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => selectedOption === null && handleListeningAnswer(index)}
                        disabled={selectedOption !== null}
                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 ${buttonClass} ${
                          selectedOption === null ? 'hover:border-primary-400' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-lg">{option}</span>
                          {selectedOption === index && isCorrect && <CheckCircle2 size={24} className="text-green-500" />}
                          {selectedOption === index && !isCorrect && <XCircle size={24} className="text-red-500" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-8 text-center animate-slide-up">
                    <button
                      onClick={handleListeningNext}
                      className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2 mx-auto"
                    >
                      <span>{currentIndex < listeningAudios.length - 1 ? 'Next' : 'Complete'}</span>
                      <ArrowRight size={20} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
