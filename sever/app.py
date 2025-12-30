import pandas as pd
import numpy as np
import re
from flask import Flask, request, jsonify
from flask_cors import CORS

# Flask App
app = Flask(__name__)
CORS(app)

# Load datasets
df = pd.read_csv("full_india_places_distance_duration.csv")
travel_data = pd.read_csv("indian_cities_real_travel_dataset.csv")


### 💡 TravelChatbot Class
class TravelChatbot:
    def __init__(self, data):
        self.data = data

    def find_routes(self, start=None, destination=None):
        """Find routes matching start and/or destination locations"""
        results = self.data.copy()

        if start:
            results = results[results['Start Location'].str.contains(start, case=False)]
        if destination:
            results = results[results['Destination'].str.contains(destination, case=False)]

        return results

    def get_response(self, query):
        """Generate response based on user query"""
        distance_match = re.search(r'distance (?:from|between) (.+?) (?:to|and) (.+)', query, re.IGNORECASE)
        if distance_match:
            start, destination = distance_match.groups()
            routes = self.find_routes(start.strip(), destination.strip())
            if not routes.empty:
                distance = routes.iloc[0]['Distance (km)']
                return f"The distance between {start.strip()} and {destination.strip()} is approximately {distance} km."
            else:
                return f"I couldn't find route information between {start.strip()} and {destination.strip()}."

        time_match = re.search(r'travel time (?:from|between) (.+?) (?:to|and) (.+)', query, re.IGNORECASE)
        if time_match:
            start, destination = time_match.groups()
            routes = self.find_routes(start.strip(), destination.strip())
            if not routes.empty:
                time = routes.iloc[0]['Estimated Travel Time (hours)']
                duration = routes.iloc[0]['Duration (HH:MM)']
                return f"The estimated travel time between {start.strip()} and {destination.strip()} is about {time} hours ({duration})."
            else:
                return f"I couldn't find travel time information between {start.strip()} and {destination.strip()}."

        return "I can help with travel distance and time information. Try asking things like:\n- 'What is the distance from [start] to [destination]?'\n- 'What is the travel time between [start] and [destination]?'"


### 🚀 Markov Chain Simulator Functions

def build_transition_matrix(data):
    """Builds a transition matrix from the travel dataset"""
    places = list(set(data['Start'].tolist() + data['End'].tolist()))
    n = len(places)

    transition_matrix = np.zeros((n, n))
    place_index = {place: i for i, place in enumerate(places)}

    for _, row in data.iterrows():
        start, end = row['Start'], row['End']
        if start in place_index and end in place_index:
            transition_matrix[place_index[start], place_index[end]] += 1

    for i in range(n):
        row_sum = np.sum(transition_matrix[i])
        if row_sum > 0:
            transition_matrix[i] /= row_sum
        else:
            transition_matrix[i] = np.ones(n) / n

    return transition_matrix, place_index, places


def simulate_path(start, duration, end, transition_matrix, place_index, places):
    """Simulates a travel path using the Markov chain model"""
    if start not in place_index or end not in place_index:
        raise ValueError("Invalid start or end location")

    current_place = start
    path = [current_place]

    for _ in range(duration):
        current_index = place_index[current_place]

        if np.sum(transition_matrix[current_index]) == 0:
            next_index = np.random.choice(len(places))
        else:
            next_index = np.random.choice(range(len(places)), p=transition_matrix[current_index])

        next_place = places[next_index]

        path.append(next_place)
        current_place = next_place

        if next_place == end:
            break

    if path[-1] != end:
        path.append(end)

    return path


### 🔥 Endpoints

# Chatbot endpoint
model = TravelChatbot(df)

@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message")
    if not user_message:
        return jsonify({"error": "No message provided"}), 400

    try:
        bot_response = model.get_response(user_message)
        return jsonify({"response": bot_response})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Path simulation endpoint
@app.route("/simulate", methods=["POST"])
def simulate():
    data = request.json
    start = data.get("from")
    duration = int(data.get("duration", 5))
    end = data.get("to")

    if not (start and end):
        return jsonify({"error": "Start and end locations are required"}), 400

    try:
        transition_matrix, place_index, places = build_transition_matrix(travel_data)
        path = simulate_path(start, duration, end, transition_matrix, place_index, places)
        return jsonify({"path": " ➝ ".join(path)})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
