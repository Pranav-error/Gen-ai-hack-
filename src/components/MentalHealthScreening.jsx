import React, { useState } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';
import Header from './Header';
import { Brain, Shield, CheckCircle, AlertCircle } from 'lucide-react';

const MentalHealthScreening = ({ user, onLogout }) => {
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});
  const [completed, setCompleted] = useState(false);
  const [results, setResults] = useState(null);

  const gad7Questions = [
    "Feeling nervous, anxious, or on edge",
    "Not being able to stop or control worrying",
    "Worrying too much about different things",
    "Trouble relaxing",
    "Being so restless that it's hard to sit still",
    "Becoming easily annoyed or irritable",
    "Feeling afraid as if something awful might happen"
  ];

  const phq8Questions = [
    "Little interest or pleasure in doing things",
    "Feeling down, depressed, or hopeless",
    "Trouble falling or staying asleep, or sleeping too much",
    "Feeling tired or having little energy",
    "Poor appetite or overeating",
    "Feeling bad about yourself or that you are a failure",
    "Trouble concentrating on things",
    "Moving or speaking slowly, or being fidgety or restless"
  ];

  const responseOptions = [
    { value: 0, label: "Not at all" },
    { value: 1, label: "Several days" },
    { value: 2, label: "More than half the days" },
    { value: 3, label: "Nearly every day" }
  ];

  const handleAssessmentSelect = (type) => {
    setSelectedAssessment(type);
    setCurrentQuestion(0);
    setResponses({});
    setCompleted(false);
    setResults(null);
  };

  const handleResponse = (value) => {
    setResponses({
      ...responses,
      [currentQuestion]: value
    });

    const questions = selectedAssessment === 'GAD-7' ? gad7Questions : phq8Questions;
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      completeAssessment();
    }
  };

  const completeAssessment = async () => {
    const totalScore = Object.values(responses).reduce((sum, value) => sum + value, 0);
    let severity = 'Minimal';
    
    if (selectedAssessment === 'GAD-7') {
      if (totalScore >= 15) severity = 'Severe';
      else if (totalScore >= 10) severity = 'Moderate';
      else if (totalScore >= 5) severity = 'Mild';
    } else {
      if (totalScore >= 20) severity = 'Severe';
      else if (totalScore >= 15) severity = 'Moderately Severe';
      else if (totalScore >= 10) severity = 'Moderate';
      else if (totalScore >= 5) severity = 'Mild';
    }

    try {
      const assessmentData = {
        assessment_type: selectedAssessment,
        responses: responses,
        score: totalScore,
        severity: severity
      };

      await axios.post('/api/assessments', assessmentData);
      
      setResults({ score: totalScore, severity });
      setCompleted(true);
    } catch (error) {
      console.error('Failed to save assessment:', error);
    }
  };

  const getScoreColor = (severity) => {
    switch (severity) {
      case 'Minimal': return 'text-green-600';
      case 'Mild': return 'text-yellow-600';
      case 'Moderate': return 'text-orange-600';
      case 'Moderately Severe': return 'text-red-500';
      case 'Severe': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  if (completed && results) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar user={user} onLogout={onLogout} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header user={user} />
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <div className="mb-6">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Assessment Complete</h2>
                  <p className="text-gray-600">Thank you for taking the {selectedAssessment} screening</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="text-3xl font-bold mb-2">
                    <span className={getScoreColor(results.severity)}>{results.score}</span>
                    <span className="text-gray-400 text-lg">/{selectedAssessment === 'GAD-7' ? '21' : '24'}</span>
                  </div>
                  <div className={`font-semibold ${getScoreColor(results.severity)}`}>
                    {results.severity} Level
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-800 mb-2">What This Means</h3>
                    <p className="text-blue-700 text-sm">
                      {results.severity === 'Minimal' && "Your responses suggest minimal symptoms. Continue practicing self-care."}
                      {results.severity === 'Mild' && "Your responses suggest mild symptoms. Consider exploring our resources and wellness tools."}
                      {results.severity === 'Moderate' && "Your responses suggest moderate symptoms. We recommend speaking with a counselor."}
                      {(results.severity === 'Moderately Severe' || results.severity === 'Severe') && "Your responses suggest significant symptoms. We strongly recommend professional support."}
                    </p>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="font-semibold text-green-800 mb-2">Recommended Next Steps</h3>
                    <ul className="text-green-700 text-sm space-y-1">
                      <li>• Explore our Resources Hub for helpful materials</li>
                      <li>• Chat with our AI Wellness Companion</li>
                      <li>• Connect with peers in our Community</li>
                      {(results.severity === 'Moderate' || results.severity === 'Moderately Severe' || results.severity === 'Severe') && 
                        <li>• Consider booking a counseling session</li>
                      }
                    </ul>
                  </div>
                </div>

                <div className="flex space-x-4 mt-8">
                  <button
                    onClick={() => window.location.href = '/resources'}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700"
                  >
                    Explore Resources
                  </button>
                  <button
                    onClick={() => {
                      setSelectedAssessment(null);
                      setCompleted(false);
                      setResults(null);
                    }}
                    className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-700"
                  >
                    Take Another Assessment
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (selectedAssessment) {
    const questions = selectedAssessment === 'GAD-7' ? gad7Questions : phq8Questions;
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar user={user} onLogout={onLogout} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header user={user} />
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-2xl mx-auto">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-semibold text-gray-900">{selectedAssessment} Assessment</h2>
                  <span className="text-sm text-gray-600">
                    {currentQuestion + 1} of {questions.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Question */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center mb-8">
                  <Brain className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Over the last 2 weeks, how often have you been bothered by:
                  </h3>
                  <p className="text-xl font-semibold text-gray-800">
                    {questions[currentQuestion]}
                  </p>
                </div>

                <div className="space-y-3">
                  {responseOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleResponse(option.value)}
                      className="w-full p-4 text-left border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-gray-300 rounded-full mr-3"></div>
                        <span className="font-medium">{option.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <Brain className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Mental Health Screening</h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                आपकी मानसिकता हमारी प्राथमिकता है। This anonymous screening combines GAD-7 and PHQ-8 assessments.
              </p>
            </div>

            {/* Privacy Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <div className="flex items-start space-x-3">
                <Shield className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-blue-800 mb-2">Complete Privacy Protection</h3>
                  <p className="text-blue-700 text-sm">
                    Your responses are anonymous and encrypted. No personal information is stored or shared.
                  </p>
                </div>
              </div>
            </div>

            {/* Assessment Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* GAD-7 */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center mb-6">
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-8 w-8 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">GAD-7</h2>
                  <p className="text-gray-600">Anxiety Assessment</p>
                </div>

                <div className="text-center mb-6">
                  <div className="bg-blue-600 text-white rounded-full px-4 py-2 inline-block mb-4">
                    7 Questions
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    This screening takes approximately 5-7 minutes. Answer honestly for the most accurate results.
                  </p>
                </div>

                <button
                  onClick={() => handleAssessmentSelect('GAD-7')}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Start Screening
                </button>
              </div>

              {/* PHQ-8 */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center mb-6">
                  <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="h-8 w-8 text-purple-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">PHQ-8</h2>
                  <p className="text-gray-600">Depression Screening</p>
                </div>

                <div className="text-center mb-6">
                  <div className="bg-purple-600 text-white rounded-full px-4 py-2 inline-block mb-4">
                    8 Questions
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    This screening takes approximately 5-7 minutes. Answer honestly for the most accurate results.
                  </p>
                </div>

                <button
                  onClick={() => handleAssessmentSelect('PHQ-8')}
                  className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Start Screening
                </button>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-gray-500">
                This screening takes approximately 5-7 minutes. Answer honestly for the most accurate results.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MentalHealthScreening;