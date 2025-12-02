from flask import Flask, request, jsonify
# from flask_cors import CORS
from flask_cors import CORS, cross_origin
import base64
import cv2
import numpy as np
import requests
import os
from dotenv import load_dotenv
app = Flask(__name__)

CORS(app, origins=["http://localhost:3000"])

VISION_ENDPOINT = os.getenv("VISION_ENDPOINT")
VISION_KEY = os.getenv("VISION_KEY")


def readb64(uri):
    encoded_data = uri.split(',')[1]
    nparr = np.fromstring(base64.b64decode(encoded_data), np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    return img

def analyze_image(image):
    headers = {
        'Ocp-Apim-Subscription-Key': VISION_KEY,
        'Content-Type': 'application/octet-stream'
    }
    _, buffer = cv2.imencode('.jpg', image)
    response = requests.post(VISION_ENDPOINT + "vision/v3.1/analyze?visualFeatures=Objects", headers=headers, data=buffer.tobytes())
    return response.json()

@app.route('/predict_people', methods=['POST'])
def predict():
    data = request.get_json(force=True)
    image = readb64(data['img'])
    analysis_result = analyze_image(image)

    warning = ""
    suspicious_objects = ["phone", "book", "paper"]
    detected_objects = []

    for obj in analysis_result.get('objects', []):
        if obj['object'] == 'person' and obj['confidence'] > 0.5:
            warning = "Warning: Multiple people detected!"
        if obj['object'] in suspicious_objects and obj['confidence'] > 0.5:
            detected_objects.append(obj['object'])

    _, buffer = cv2.imencode('.jpg', image)
    processed_image = base64.b64encode(buffer).decode('utf-8')

    return jsonify({'image': processed_image, 'warning': warning, 'suspicious_objects': detected_objects})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)