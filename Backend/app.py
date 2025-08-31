from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route('/api/form', methods=['POST'])
def handle_form():
    data = request.get_json() 
    name = data.get('name')
    email = data.get('email')

    if not name or not email:
        return jsonify({'message': 'Missing name or email'}), 400

    print(f"Received: name={name}, email={email}")
    return jsonify({'message': f'Thank you {name}, email received: {email}'})



if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
