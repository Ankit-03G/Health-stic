from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime
from langchain_groq import ChatGroq
from langchain.prompts import PromptTemplate

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

class LifestyleDietOptimizer:
    def __init__(self, api_key=None):
        """Initialize the optimizer with Groq API key"""
        # Try to get API key from environment first, then parameter
        groq_api_key = api_key or os.environ.get("GROQ_API_KEY")
        
        if not groq_api_key:
            raise ValueError("GROQ_API_KEY is required. Set it as environment variable or pass it as parameter.")
        
        os.environ["GROQ_API_KEY"] = groq_api_key
        self.llm = ChatGroq(
            model="llama3-70b-8192",
            temperature=0.7
        )

    def create_diet_chart_prompt(self):
        return PromptTemplate(
            input_variables=[
                "age", "gender", "activity_level", "health_goals", "dietary_restrictions",
                "bmi", "health_conditions", "allergies"
            ],
            template="""You are a certified nutritionist and lifestyle coach with 15+ years of experience.
            
            User Profile:
            - Age: {age} years
            - Gender: {gender}
            - Activity level: {activity_level}
            - Health goals: {health_goals}
            - Dietary restrictions: {dietary_restrictions}
            - BMI: {bmi}
            - Health conditions: {health_conditions}
            - Allergies: {allergies}

            Create a comprehensive 7-day diet plan that includes:

            **DAILY STRUCTURE (for each day):**
            - Early Morning: Hydration/detox drink
            - Breakfast: Main meal with calories
            - Mid-Morning Snack: Healthy option
            - Lunch: Balanced meal with calories  
            - Evening Snack: Light option
            - Dinner: Light but nutritious with calories
            - Before Bed: Optional light snack if needed

            **REQUIREMENTS:**
            1. Total daily calories appropriate for age, gender, and activity level
            2. Macro breakdown (protein, carbs, fats)
            3. Consider all dietary restrictions and health conditions
            4. Include portion sizes and preparation tips
            5. Suggest alternatives for variety
            6. Include hydration recommendations

            Format as:
            **DAY 1: [Day Name]**
            - Early Morning (6:00 AM): [drink/supplement]
            - Breakfast (7:30 AM): [meal] - [calories]
            - Mid-Morning (10:00 AM): [snack] - [calories]
            - Lunch (12:30 PM): [meal] - [calories]
            - Evening (4:00 PM): [snack] - [calories]
            - Dinner (7:00 PM): [meal] - [calories]
            - Before Bed (optional): [light snack if needed]
            
            Continue this format for all 7 days with variety and balance.
            """
        )

    def create_lifestyle_prompt(self):
        return PromptTemplate(
            input_variables=[
                "age", "gender", "activity_level", "health_goals", "stress_level", 
                "sleep_hours", "bmi", "health_conditions"
            ],
            template="""You are a certified lifestyle and wellness coach with expertise in holistic health.
            
            Client Profile:
            - Age: {age} years
            - Gender: {gender}
            - Current Activity level: {activity_level}
            - Health goals: {health_goals}
            - Stress level: {stress_level}/10
            - Average sleep: {sleep_hours} hours
            - BMI: {bmi}
            - Health conditions: {health_conditions}

            Create a comprehensive weekly lifestyle optimization plan with:

            **1. EXERCISE SCHEDULE:**
            - Weekly workout plan with specific days and activities
            - Duration and intensity for each session
            - Progressive improvement suggestions
            - Rest and recovery days

            **2. SLEEP OPTIMIZATION:**
            - Bedtime routine recommendations
            - Sleep environment improvements
            - Tips to improve sleep quality
            - Target sleep schedule

            **3. STRESS MANAGEMENT:**
            - Daily stress-reduction activities
            - Breathing exercises or meditation
            - Time management strategies
            - Relaxation techniques

            **4. HABIT BUILDING:**
            - 3-5 key habits to develop
            - Implementation strategies
            - Progress tracking methods
            - Motivation techniques

            **5. WEEKLY SCHEDULE TEMPLATE:**
            Monday through Sunday with specific activities, times, and goals.

            Make recommendations specific to their current fitness level and gradually progressive.
            """
        )

    def generate_diet_plan(self, user_data):
        chain = self.create_diet_chart_prompt() | self.llm
        return chain.invoke(user_data).content

    def generate_lifestyle_plan(self, user_data):
        chain = self.create_lifestyle_prompt() | self.llm
        return chain.invoke(user_data).content

    def generate_comprehensive_plan(self, user_data):
        try:
            diet_plan = self.generate_diet_plan(user_data)
            lifestyle_plan = self.generate_lifestyle_plan(user_data)

            return {
                "diet_plan": diet_plan,
                "lifestyle_plan": lifestyle_plan,
                "generated_date": datetime.now().strftime("%B %d, %Y at %I:%M %p"),
                "user_data": user_data
            }
        except Exception as e:
            raise Exception(f"Failed to generate plans: {str(e)}")

@app.route('/api/health/generate-plan', methods=['POST'])
def generate_health_plan():
    try:
        data = request.json
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data received in request'
            }), 400

        # Validate required fields (api_key is now optional if set in environment)
        required_fields = ['age', 'gender', 'activity_level', 'health_goals']
        missing_fields = []
        
        for field in required_fields:
            if field not in data or not str(data[field]).strip():
                missing_fields.append(field)
        
        if missing_fields:
            return jsonify({
                'success': False,
                'error': f'Missing required fields: {", ".join(missing_fields)}'
            }), 400

        # Extract and validate user data
        user_data = {
            'age': str(data.get('age', '30')).strip(),
            'gender': str(data.get('gender', 'Not specified')).strip(),
            'activity_level': str(data.get('activity_level', 'Moderate')).strip(),
            'health_goals': str(data.get('health_goals', 'General health improvement')).strip(),
            'dietary_restrictions': str(data.get('dietary_restrictions', 'None')).strip(),
            'stress_level': str(data.get('stress_level', '5')).strip(),
            'sleep_hours': str(data.get('sleep_hours', '7')).strip(),
            'bmi': str(data.get('bmi', 'Not calculated')).strip() if data.get('bmi') else 'Not provided',
            'health_conditions': str(data.get('health_conditions', 'None')).strip(),
            'allergies': str(data.get('allergies', 'None')).strip(),
            'weight': str(data.get('weight', 'Not provided')).strip() if data.get('weight') else 'Not provided',
            'height': str(data.get('height', 'Not provided')).strip() if data.get('height') else 'Not provided'
        }

        # Get API key from request or environment
        api_key = data.get('api_key') or os.environ.get('GROQ_API_KEY')
        
        if not api_key:
            return jsonify({
                'success': False,
                'error': 'GROQ_API_KEY is required. Please set it as environment variable or include in request.'
            }), 400

        # Initialize optimizer
        optimizer = LifestyleDietOptimizer(api_key)
        
        # Generate comprehensive plan
        plan_data = optimizer.generate_comprehensive_plan(user_data)
        
        return jsonify({
            'success': True,
            'data': plan_data,
            'message': 'Health plan generated successfully'
        })

    except ValueError as ve:
        return jsonify({
            'success': False,
            'error': f'Validation error: {str(ve)}'
        }), 400
    
    except Exception as e:
        print(f"Error generating plan: {str(e)}")  # Log for debugging
        return jsonify({
            'success': False,
            'error': f'Failed to generate health plan: {str(e)}'
        }), 500

@app.route('/api/health/status', methods=['GET'])
def health_status():
    """Health check endpoint"""
    try:
        # Check if GROQ_API_KEY is available
        has_api_key = bool(os.environ.get('GROQ_API_KEY'))
        
        return jsonify({
            'status': 'healthy',
            'message': 'Health optimizer API is running',
            'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            'api_key_configured': has_api_key
        })
    except Exception as e:
        return jsonify({
            'status': 'error',
            'error': str(e),
            'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }), 500

@app.route('/api/health/test', methods=['GET'])
def test_endpoint():
    """Simple test endpoint"""
    return jsonify({
        'message': 'API is working!',
        'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })

if __name__ == '__main__':
    print("Starting Health Optimizer API...")
    print("Make sure to set GROQ_API_KEY environment variable!")
    print("API will be available at: http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)