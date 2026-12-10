from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import qrcode
import io
import base64
import os


app = Flask(__name__, static_folder="../frontend", static_url_path="")
CORS(app)

@app.get("/")
def home():
    return send_from_directory(app.static_folder, "index.html")

@app.post("/api/generate")
def generate_qr():
    data = request.get_json(silent=True) or {}
    text = str(data.get("text", "")).strip()

    if not text:
        return jsonify({"error": "Text or URL is required."}), 400
    if len(text) > 2000:
        return jsonify({"error": "Please enter no more than 2000 characters."}), 400

    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4
    )
    qr.add_data(text)
    qr.make(fit=True)
    image = qr.make_image(fill_color="black", back_color="white")

    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    encoded = base64.b64encode(buffer.getvalue()).decode("utf-8")
    return jsonify({"image": f"data:image/png;base64,{encoded}"})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
