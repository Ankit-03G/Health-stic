from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime
from langchain_groq import ChatGroq
from langchain.prompts import PromptTemplate

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

class LifestyleDietOptimizer:
    def __init__(self, api_key):
        """Initialize the optimizer with Groq API key"""
        os.environ["GROQ_API_KEY"] = api_key
        self.llm = ChatGroq(
            model="llama3-70b-8192",
            temperature=0.7
        )

    def create_diet_chart_prompt(self):
        return PromptTemplate(
            input_variables=[
                "age", "gender", "activity_level", "health_goals", "dietary_restrictions"
            ],
            template="""You are a certified nutritionist and lifestyle coach. 
            Based on the following user details:
            - Age: {age}
            - Gender: {gender}
            - Activity level: {activity_level}
            - Health goals: {health_goals}
            - Dietary restrictions: {dietary_restrictions}

            Create a detailed 7-day diet plan with:
            - Breakfast, lunch, dinner, and 2 snacks per day
            - Calorie estimates
            - Nutritional balance explanation
            
            Format the response in a structured way with clear sections for each day.
            """
        )

    def create_lifestyle_prompt(self):
        return PromptTemplate(
            input_variables=[
                "age", "activity_level", "health_goals", "stress_level", "sleep_hours"
            ],
            template="""You are a certified lifestyle and wellness coach. 
            Based on:
            - Age: {age}
            - Activity level: {activity_level}
            - Health goals: {health_goals}
            - Stress level: {stress_level}/10
            - Average sleep: {sleep_hours} hours

            Give a weekly lifestyle improvement plan including:
            - Exercise schedule
            - Sleep improvement tips
            - Stress management activities
            - Habit building recommendations
            
            Format the response in a structured way with clear actionable steps.
            """
        )

    def generate_diet_plan(self, user_data):
        chain = self.create_diet_chart_prompt() | self.llm
        return chain.invoke(user_data).content

    def generate_lifestyle_plan(self, user_data):
        chain = self.create_lifestyle_prompt() | self.llm
        return chain.invoke(user_data).content

    def generate_comprehensive_plan(self, user_data):
        diet_plan = self.generate_diet_plan(user_data)
        lifestyle_plan = self.generate_lifestyle_plan(user_data)

        return {
            "diet_plan": diet_plan,
            "lifestyle_plan": lifestyle_plan,
            "generated_date": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "user_data": user_data
        }

@app.route('/api/health/generate-plan', methods=['POST'])
def generate_health_plan():
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['api_key', 'age', 'gender', 'activity_level', 'health_goals']
        for field in required_fields:
            if field not in data or not data[field]:
                return jsonify({
                    'error': f'Missing required field: {field}'
                }), 400

        # Extract user data
        user_data = {
            'age': data.get('age', '30'),
            'gender': data.get('gender', 'Not specified'),
            'activity_level': data.get('activity_level', 'Moderate'),
            'health_goals': data.get('health_goals', 'General health'),
            'dietary_restrictions': data.get('dietary_restrictions', 'None'),
            'stress_level': data.get('stress_level', '5'),
            'sleep_hours': data.get('sleep_hours', '7')
        }

        # Initialize optimizer with API key
        optimizer = LifestyleDietOptimizer(data['api_key'])
        
        # Generate comprehensive plan
        plan_data = optimizer.generate_comprehensive_plan(user_data)
        
        return jsonify({
            'success': True,
            'data': plan_data
        })

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health/status', methods=['GET'])
def health_status():
    return jsonify({
        'status': 'healthy',
        'message': 'Health optimizer API is running',
        'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)