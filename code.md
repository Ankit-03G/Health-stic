// ============================================
// PROJECT STRUCTURE
// ============================================

/*
health-dashboard/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── HealthContainer.jsx
│   │   ├── FeatureViewer.jsx
│   │   └── feature-files/
│   │       ├── vision-voice-feature.jsx     (to be created)
│   │       ├── rag-doctor-feature.jsx       (to be created)
│   │       ├── diet-recommendations-feature.jsx (created)
│   │       ├── blood-bank-feature.jsx       (created)
│   │       ├── medicine-finder-feature.jsx  (to be created)
│   │       ├── appointment-booking-feature.jsx (created)
│   │       ├── medicine-reminder-feature.jsx   (created)
│   │       ├── ocr-prescription-feature.jsx    (created)
│   │       └── finding-nearest-doctor-feature.jsx (to be created)
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── public/
│   └── index.html
└── package.json


Main App Flow:
App.jsx
└── Dashboard.jsx
    ├── Navbar.jsx
    ├── HealthContainer.jsx (multiple instances)
    └── FeatureViewer.jsx
        └── features-files/ (imported data)


*/

// ============================================
// src/components/Navbar.jsx
import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="text-2xl mr-3">🏥</div>
            <h1 className="text-xl font-bold">Health Dashboard</h1>
          </div>
          <div className="flex space-x-4">
            <span className="text-emerald-200">Care • Connect • Heal</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// ============================================
// src/components/HealthContainer.jsx
import React from 'react';

const HealthContainer = ({ feature, isActive, onClick }) => {
  const getIcon = (featureName) => {
    const icons = {
      'Vision + Voice': '👁️‍🗨️',
      'RAG Based Doctor': '🤖',
      'Health & Diet Recommendations': '🥗',
      'Blood Bank Automation': '🩸',
      'Cheapest Medicine Finder': '💊',
      'Call to Book Appointment': '📞',
      'Call to Remind Medicine': '⏰',
      'OCR Prescription Scanning': '📋'
    };
    return icons[featureName] || '🏥';
  };

  const getColor = (featureName) => {
    const colors = {
      'Vision + Voice': 'from-purple-400 to-indigo-500',
      'RAG Based Doctor': 'from-blue-400 to-cyan-500',
      'Health & Diet Recommendations': 'from-green-400 to-emerald-500',
      'Blood Bank Automation': 'from-red-400 to-pink-500',
      'Cheapest Medicine Finder': 'from-orange-400 to-amber-500',
      'Call to Book Appointment': 'from-teal-400 to-cyan-500',
      'Call to Remind Medicine': 'from-violet-400 to-purple-500',
      'OCR Prescription Scanning': 'from-slate-400 to-gray-500'
    };
    return colors[featureName] || 'from-gray-400 to-gray-600';
  };

  const getDescription = (featureName) => {
    const descriptions = {
      'Vision + Voice': 'AI-powered visual and voice assistance',
      'RAG Based Doctor': 'Intelligent medical consultation system',
      'Health & Diet Recommendations': 'Personalized wellness guidance',
      'Blood Bank Automation': 'Streamlined blood donation management',
      'Cheapest Medicine Finder': 'Find affordable medication options',
      'Call to Book Appointment': 'Easy appointment scheduling system',
      'Call to Remind Medicine': 'Automated medication reminders',
      'OCR Prescription Scanning': 'Digital prescription processing'
    };
    return descriptions[featureName] || 'Health feature';
  };

  return (
    <div
      onClick={onClick}
      className={`relative p-6 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
        isActive 
          ? `bg-gradient-to-br ${getColor(feature)} text-white shadow-2xl` 
          : 'bg-white hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
      }`}
    >
      <div className="text-center">
        <div className="text-4xl mb-3">{getIcon(feature)}</div>
        <h3 className={`text-lg font-semibold mb-2 ${isActive ? 'text-white' : 'text-gray-800'}`}>
          {feature}
        </h3>
        <p className={`text-sm ${isActive ? 'text-white opacity-90' : 'text-gray-600'}`}>
          {getDescription(feature)}
        </p>
      </div>
      {isActive && (
        <div className="absolute top-2 right-2">
          <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
        </div>
      )}
    </div>
  );
};

export default HealthContainer;

// ============================================
// src/components/FeatureViewer.jsx
import React, { useState } from 'react';

// Demo Component for Interactive Features
const DemoComponent = ({ demoType, demoContent }) => {
  const [demoState, setDemoState] = useState('');

  const handleDemo = () => {
    setDemoState('Demo activated! Feature coming soon...');
    setTimeout(() => setDemoState(''), 3000);
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg overflow-hidden border border-blue-200">
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3">
        <span className="text-sm text-white font-medium uppercase tracking-wide">{demoType} Demo</span>
        <button
          onClick={handleDemo}
          className="px-4 py-2 bg-white text-blue-600 rounded-full text-xs font-medium hover:bg-blue-50 transition-colors shadow-sm"
        >
          Try Demo
        </button>
      </div>
      <div className="p-4">
        <div className="bg-white rounded-lg p-4 border border-blue-100">
          <div className="text-gray-700 text-sm leading-relaxed">
            {demoContent}
          </div>
          {demoState && (
            <div className="mt-3 p-2 bg-green-100 text-green-700 rounded text-sm font-medium">
              {demoState}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FeatureViewer = ({ feature }) => {
  if (!feature) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">🏥</div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome to Health Dashboard</h2>
        <p className="text-gray-600 mb-6">
          Select a health feature from the containers above to explore its capabilities, documentation, and interactive demos.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-500">
          <div>🔍 Explore features</div>
          <div>💻 Try interactive demos</div>
          <div>📖 Read documentation</div>
          <div>🚀 Quick implementation guides</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6">
        <h1 className="text-3xl font-bold mb-2">{feature.title}</h1>
        <p className="text-emerald-100">{feature.description}</p>
      </div>
      
      <div className="p-6">
        {feature.sections?.map((section, index) => (
          <div key={index} className="mb-8 last:mb-0">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                {index + 1}
              </span>
              {section.title}
            </h2>
            <p className="text-gray-600 mb-4">{section.content}</p>
            
            {section.demo && (
              <DemoComponent 
                demoType={section.title} 
                demoContent={section.demo}
              />
            )}
            
            {section.benefits && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {section.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                    <div className="flex items-start">
                      <div className="text-emerald-500 text-xl mr-3">✓</div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">{benefit.title}</h4>
                        <p className="text-gray-600 text-sm">{benefit.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureViewer;

// ============================================
// src/components/Dashboard.jsx
import React, { useState } from 'react';
import Navbar from './Navbar';
import HealthContainer from './HealthContainer';
import FeatureViewer from './FeatureViewer';

const Dashboard = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);
  
  const healthFeatures = [
    'Vision + Voice',
    'RAG Based Doctor', 
    'Health & Diet Recommendations',
    'Blood Bank Automation',
    'Cheapest Medicine Finder',
    'Call to Book Appointment',
    'Call to Remind Medicine',
    'OCR Prescription Scanning'
  ];
  
  // Function to get feature content for each health feature
  const getFeatureContent = (feature) => {
    // This will be populated with actual feature data from feature-files
    // For now, returning null as feature files need to be created
    switch(feature) {
      case 'Vision + Voice':
        // return visionVoiceFeature; // Will be imported from feature-files
        return null;
      case 'RAG Based Doctor':
        // return ragDoctorFeature; // Will be imported from feature-files
        return null;
      case 'Health & Diet Recommendations':
        // return dietRecommendationsFeature; // Will be imported from feature-files
        return null;
      case 'Blood Bank Automation':
        // return bloodBankFeature; // Will be imported from feature-files
        return null;
      case 'Cheapest Medicine Finder':
        // return medicineFinderFeature; // Will be imported from feature-files
        return null;
      case 'Call to Book Appointment':
        // return appointmentBookingFeature; // Will be imported from feature-files
        return null;
      case 'Call to Remind Medicine':
        // return medicineReminderFeature; // Will be imported from feature-files
        return null;
      case 'OCR Prescription Scanning':
        // return ocrPrescriptionFeature; // Will be imported from feature-files
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Health Feature Containers Grid */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Healthcare Solutions at Your Fingertips
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            Explore our comprehensive suite of AI-powered healthcare tools designed to enhance patient care, 
            streamline medical processes, and improve health outcomes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthFeatures.map((feature) => (
              <HealthContainer
                key={feature}
                feature={feature}
                isActive={selectedFeature === feature}
                onClick={() => setSelectedFeature(feature)}
              />
            ))}
          </div>
        </div>

        {/* Feature Viewer */}
        <div className="mb-8">
          <FeatureViewer 
            feature={selectedFeature ? getFeatureContent(selectedFeature) : null} 
          />
        </div>

        {/* Status Message for Upcoming Features */}
        {selectedFeature && !getFeatureContent(selectedFeature) && (
          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-amber-400 text-xl mr-3">🚧</div>
              <div>
                <h3 className="text-amber-800 font-semibold">Feature Under Development</h3>
                <p className="text-sm text-amber-700 mt-1">
                  <strong>{selectedFeature}</strong> is currently being developed. 
                  Our team is working hard to bring you this amazing healthcare solution soon!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <div className="text-3xl font-bold text-emerald-600 mb-2">8</div>
            <div className="text-gray-600">Healthcare Features</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">24/7</div>
            <div className="text-gray-600">AI Assistance</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <div className="text-3xl font-bold text-cyan-600 mb-2">100%</div>
            <div className="text-gray-600">Privacy Protected</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// ============================================
// src/App.jsx
import React from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <div className="App">
      <Dashboard />
    </div>
  );
}

export default App;

// ============================================
// src/App.css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar for feature content */
.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #374151;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #6b7280;
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}

/* Animation classes */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}

/* Custom gradient animations */
.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
}

/* Smooth transitions for health containers */
.health-container-transition {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Custom focus styles for accessibility */
.focus\:ring-emerald-500:focus {
  --tw-ring-color: #10b981;
}

/* Custom hover effects */
.hover\:shadow-emerald-200:hover {
  --tw-shadow-color: #a7f3d0;
  --tw-shadow: var(--tw-shadow-colored);
}