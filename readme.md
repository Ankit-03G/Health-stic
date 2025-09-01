# Live Demo Link (Frontend Only , backend deployment in process)

Link - https://healthastic-dash.vercel.app/ 


# Health Dashboard Project Structure

## Frontend (React + Vite)

```
health-dashboard/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx              # Navigation with user profile
│   │   │   │   ├── Sidebar.jsx             # Side navigation for features
│   │   │   │   ├── Footer.jsx              # Footer component
│   │   │   │   └── LoadingSpinner.jsx      # Loading states
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── Dashboard.jsx           # Main dashboard with feature cards
│   │   │   │   ├── FeatureCard.jsx         # Individual feature card component
│   │   │   │   └── QuickStats.jsx          # Health statistics overview
│   │   │   │
│   │   │   ├── features/
│   │   │   │   ├── HealthRecommendations/
│   │   │   │   │   ├── HealthRecommendations.jsx
│   │   │   │   │   ├── DietPlanner.jsx
│   │   │   │   │   ├── ExerciseTracker.jsx
│   │   │   │   │   └── HealthMetrics.jsx
│   │   │   │   │
│   │   │   │   ├── RagDoctor/
│   │   │   │   │   ├── RagDoctor.jsx       # Main RAG doctor interface
│   │   │   │   │   ├── ChatInterface.jsx   # Chat UI component
│   │   │   │   │   ├── MessageBubble.jsx   # Individual message component
│   │   │   │   │   └── SymptomChecker.jsx  # Symptom input form
│   │   │   │   │
│   │   │   │   ├── VisionVoiceConsult/
│   │   │   │   │   ├── VisionVoiceConsult.jsx
│   │   │   │   │   ├── VideoCall.jsx       # Video consultation component
│   │   │   │   │   ├── VoiceRecorder.jsx   # Voice recording interface
│   │   │   │   │   └── ImageUploader.jsx   # Medical image upload
│   │   │   │   │
│   │   │   │   ├── BloodBank/
│   │   │   │   │   ├── BloodBank.jsx       # Blood bank main interface
│   │   │   │   │   ├── DonorRegistration.jsx
│   │   │   │   │   ├── BloodRequest.jsx
│   │   │   │   │   └── AvailabilityChecker.jsx
│   │   │   │   │
│   │   │   │   ├── MedicineFinder/
│   │   │   │   │   ├── MedicineFinder.jsx  # Medicine search interface
│   │   │   │   │   ├── PriceComparison.jsx
│   │   │   │   │   ├── PharmacyLocator.jsx
│   │   │   │   │   └── AlternativeSuggestions.jsx
│   │   │   │   │
│   │   │   │   ├── AppointmentBooking/
│   │   │   │   │   ├── AppointmentBooking.jsx
│   │   │   │   │   ├── DoctorList.jsx
│   │   │   │   │   ├── TimeSlotPicker.jsx
│   │   │   │   │   └── CallScheduler.jsx   # Voice call booking
│   │   │   │   │
│   │   │   │   ├── MedicineReminder/
│   │   │   │   │   ├── MedicineReminder.jsx
│   │   │   │   │   ├── ReminderSetup.jsx
│   │   │   │   │   ├── CallReminder.jsx    # Voice call reminder setup
│   │   │   │   │   └── ReminderHistory.jsx
│   │   │   │   │
│   │   │   │   └── PrescriptionScanner/
│   │   │   │       ├── PrescriptionScanner.jsx
│   │   │   │       ├── OCRUploader.jsx     # OCR document upload
│   │   │   │       ├── ExtractedData.jsx   # Display extracted prescription data
│   │   │   │       └── PrescriptionHistory.jsx
│   │   │   │
│   │   │   └── FeatureContainer.jsx        # Container for individual features
│   │   │
│   │   ├── services/
│   │   │   ├── api.js                      # Axios configuration
│   │   │   ├── healthService.js            # Health recommendations API calls
│   │   │   ├── ragDoctorService.js         # RAG doctor API calls
│   │   │   ├── visionVoiceService.js       # Vision/Voice API calls
│   │   │   ├── bloodBankService.js         # Blood bank API calls
│   │   │   ├── medicineService.js          # Medicine finder API calls
│   │   │   ├── appointmentService.js       # Appointment API calls
│   │   │   ├── reminderService.js          # Reminder API calls
│   │   │   └── ocrService.js               # OCR prescription API calls
│   │   │
│   │   ├── utils/
│   │   │   ├── constants.js                # App constants
│   │   │   ├── helpers.js                  # Helper functions
│   │   │   ├── validators.js               # Form validators
│   │   │   └── formatters.js               # Data formatters
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.js                  # Authentication hook
│   │   │   ├── useApi.js                   # Generic API hook
│   │   │   ├── useWebRTC.js                # WebRTC for video calls
│   │   │   └── useVoiceRecognition.js      # Voice recognition hook
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx             # Authentication context
│   │   │   ├── ThemeContext.jsx            # Theme management
│   │   │   └── HealthContext.jsx           # Global health data
│   │   │
│   │   ├── assets/
│   │   │   ├── images/                     # Images and icons
│   │   │   └── styles/                     # CSS files
│   │   │
│   │   ├── App.jsx                         # Main app component
│   │   ├── App.css                         # Global styles
│   │   └── main.jsx                        # Entry point (Vite)
│   │
│   ├── public/
│   │   └── vite.svg                        # Favicon
│   │
│   ├── .env                                # Environment variables
│   ├── .gitignore
│   ├── index.html                          # HTML template
│   ├── package.json                        # Dependencies
│   ├── vite.config.js                      # Vite configuration
│   └── README.md

## Backend (Flask)

├── backend/
│   ├── app/
│   │   ├── __init__.py                     # Flask app initialization
│   │   │
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── health_routes.py            # Health recommendations endpoints
│   │   │   ├── rag_doctor_routes.py        # RAG doctor endpoints
│   │   │   ├── vision_voice_routes.py      # Vision/Voice endpoints
│   │   │   ├── blood_bank_routes.py        # Blood bank endpoints
│   │   │   ├── medicine_routes.py          # Medicine finder endpoints
│   │   │   ├── appointment_routes.py       # Appointment booking endpoints
│   │   │   ├── reminder_routes.py          # Medicine reminder endpoints
│   │   │   └── ocr_routes.py               # OCR prescription endpoints
│   │   │
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── health_service.py           # Health recommendations logic
│   │   │   ├── rag_doctor_service.py       # RAG implementation
│   │   │   ├── vision_voice_service.py     # Vision/Voice processing
│   │   │   ├── blood_bank_service.py       # Blood bank automation
│   │   │   ├── medicine_service.py         # Medicine price comparison
│   │   │   ├── appointment_service.py      # Appointment scheduling
│   │   │   ├── reminder_service.py         # Reminder system
│   │   │   └── ocr_service.py              # OCR processing
│   │   │
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── health_model.py             # Health data models
│   │   │   ├── user_model.py               # User models
│   │   │   ├── appointment_model.py        # Appointment models
│   │   │   ├── medicine_model.py           # Medicine models
│   │   │   └── blood_bank_model.py         # Blood bank models
│   │   │
│   │   ├── utils/
│   │   │   ├── __init__.py
│   │   │   ├── api_keys.py                 # API key management
│   │   │   ├── validators.py               # Input validators
│   │   │   ├── formatters.py               # Response formatters
│   │   │   ├── ocr_processor.py            # OCR utilities
│   │   │   ├── voice_processor.py          # Voice processing utilities
│   │   │   └── rag_processor.py            # RAG utilities
│   │   │
│   │   ├── integrations/
│   │   │   ├── __init__.py
│   │   │   ├── openai_client.py            # OpenAI API integration
│   │   │   ├── twilio_client.py            # Twilio for calls/SMS
│   │   │   ├── google_vision_client.py     # Google Vision API
│   │   │   ├── webrtc_handler.py           # WebRTC handling
│   │   │   └── speech_recognition.py       # Speech-to-text
│   │   │
│   │   └── config/
│   │       ├── __init__.py
│   │       └── config.py                   # Configuration settings
│   │
│   ├── main.py                             # Main Flask entry point
│   ├── requirements.txt                    # Python dependencies
│   ├── .env                                # Environment variables
│   ├── .gitignore
│   └── README.md

## Root Level Files

├── .gitignore
├── README.md
└── setup.sh                                # Setup script for both frontend and backend
```

## Key Implementation Details

### Frontend Features Structure:
Each feature folder contains:
- Main feature component
- Sub-components for specific functionalities
- Feature-specific styles (if needed)

### Backend Class Structure (main.py):
```python
class HealthDashboardAPI:
    def __init__(self):
        self.app = Flask(__name__)
        self.setup_cors()
        self.setup_services()
        self.register_routes()
    
    def setup_services(self):
        self.health_service = HealthService()
        self.rag_doctor = RagDoctorService()
        self.vision_voice = VisionVoiceService()
        self.blood_bank = BloodBankService()
        self.medicine_finder = MedicineFinderService()
        self.appointment = AppointmentService()
        self.reminder = ReminderService()
        self.ocr_scanner = OCRService()
    
    def register_routes(self):
        # Register all API routes
        pass
    
    def run(self):
        self.app.run(debug=True, port=5000)
```

### Service Classes:
Each service follows a class-based structure:
```python
class HealthService:
    def __init__(self):
        self.api_key = os.getenv('HEALTH_API_KEY')
    
    def get_recommendations(self, user_data):
        # Implementation
        pass
    
    def analyze_health_metrics(self, metrics):
        # Implementation
        pass
```

### API Integration Points:
- OpenAI API for RAG doctor
- Twilio API for voice calls
- Google Vision API for OCR
- WebRTC for video consultations
- Speech recognition APIs
- Medicine pricing APIs
- SMS/Email notification services

This structure maintains separation of concerns, scalability, and follows the pattern established in your tech dashboard while accommodating the specific needs of a health dashboard.




health-dashboard/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx                    (✅ Updated - New tab functionality)
│   │   ├── HealthContainer.jsx
│   │   ├── FeatureViewer.jsx               (⚠️ Optional - Not used in Dashboard anymore)
│   │   ├── feature-files/
│   │   │   ├── vision-voice-feature.jsx           (✅ Created)
│   │   │   ├── rag-doctor-feature.jsx             (🔄 To be created)
│   │   │   ├── diet-recommendations-feature.jsx   (✅ Created)
│   │   │   ├── blood-bank-feature.jsx             (✅ Created)
│   │   │   ├── medicine-finder-feature.jsx        (🔄 To be created)
│   │   │   ├── appointment-booking-feature.jsx    (✅ Created)
│   │   │   ├── medicine-reminder-feature.jsx      (✅ Created)
│   │   │   ├── ocr-prescription-feature.jsx       (✅ Created)
│   │   │   └── finding-nearest-doctor-feature.jsx (✅ Created)
│   │   └── pages/                          (🆕 New - For standalone feature pages)
│   │       ├── FeaturePage.jsx             (🆕 New - Generic feature page wrapper)
│   │       ├── VisionVoicePage.jsx         (🆕 New - Standalone page)
│   │       ├── RAGDoctorPage.jsx           (🆕 New - Standalone page)
│   │       ├── DietRecommendationsPage.jsx (🆕 New - Standalone page)
│   │       ├── BloodBankPage.jsx           (🆕 New - Standalone page)
│   │       ├── MedicineFinderPage.jsx      (🆕 New - Standalone page)
│   │       ├── AppointmentBookingPage.jsx  (🆕 New - Standalone page)
│   │       ├── MedicineReminderPage.jsx    (🆕 New - Standalone page)
│   │       ├── OCRPrescriptionPage.jsx     (🆕 New - Standalone page)
│   │       ├── FindingDoctorPage.jsx       (🆕 New - Standalone page)
│   │       └── DevelopmentNoticePage.jsx   (🆕 New - For features under development)
│   ├── utils/                              (🆕 New - Utility functions)
│   │   ├── newTabHandler.js                (🆕 New - New tab opening logic)
│   │   └── featureUtils.js                 (🆕 New - Feature-related utilities)
│   ├── styles/                             (🆕 New - Custom styles)
│   │   ├── animations.css                  (🆕 New - Custom animations)
│   │   └── feature-pages.css               (🆕 New - Styles for feature pages)
│   ├── App.jsx                             (✅ May need routing updates)
│   ├── App.css
│   └── index.js
├── public/
│   ├── index.html
│   └── feature-templates/                  (🆕 New - HTML templates for new tabs)
│       ├── feature-template.html           (🆕 New - Base template)
│       └── development-template.html       (🆕 New - Development notice template)
└── package.json                           (May need new dependencies)
