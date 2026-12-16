# Credits to GeeksforGeeks for the base code for this backend, modified to fit the needs of this project
# https://www.geeksforgeeks.org/python/python-build-a-rest-api-using-flask/
from flask import Flask, request
from flask_restful import Resource, Api
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})
api = Api(app)

class get_challenges(Resource):
    def get(self):
        with open("challenges.json", "r") as file:
            data = json.load(file)

        chal_list = []
        for challenges in data["challenges"]:
            # Append challenge name and first 8 words of description to display in clickable boxes on platform 
            chal_list.append({
                "id": challenges["id"].strip(),
                "name": challenges["name"],
                "description": " ".join(challenges["description"].split()[:8]) + "..."
            })
        return chal_list

# After clicking box open full challenge in context box
class get_challenge(Resource):
    def get(self, id):
        with open("challenges.json", "r") as file:
            data = json.load(file)
        challenge = data["challenges"][int(id) - 1]
        return {
            "name": challenge["name"],
            "description": challenge["description"]
        }

# Submit and check flag against backend
def check_flag(flag, id):
        with open("challenges.json", "r") as file:
                    data = json.load(file);
        if flag == data["challenges"][int(id) - 1]["flag"]:
            return {"success": True}
        else:
            return {"success": False}
    
api.add_resource(get_challenges, '/api/challenges')
api.add_resource(get_challenge, '/api/challenges/<int:id>')

@app.route('/api/submit_flag', methods=['POST'])
def process_flag():
    content_type = request.headers.get('Content-Type')
    if (content_type == 'application/json'):
        data = request.get_json()
        id = data.get("id")
        flag = data.get("flag")
        return check_flag(flag, id)
    return 'Content-Type not supported!'

if __name__ == '__main__':
    app.run(debug=False)