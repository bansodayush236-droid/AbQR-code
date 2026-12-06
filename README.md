# Full-Stack QR Code Generator

A simple QR code generator with a separate frontend and Python Flask backend.

## Project structure

```text
qr_code_fullstack/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── app.py
│   └── requirements.txt
└── README.md
```

## Requirements

- Python 3.9 or newer
- pip

## Setup and run (Windows)

1. Extract the ZIP file.
2. Open the extracted `qr_code_fullstack` folder in VS Code.
3. Open the terminal in VS Code.
4. Install backend packages:

   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```

5. Start the server:

   ```bash
   python app.py
   ```

6. Open this address in your browser:

   http://127.0.0.1:5000

## Linux / macOS

From the project root:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000

## API details

- **Method:** POST
- **Endpoint:** `/api/generate`
- **Content-Type:** `application/json`
- **Request body:**

  ```json
  {"text": "https://example.com"}
  ```

- **Success response:** JSON containing an `image` field with a PNG data URL.
- **Validation:** Empty input and text longer than 2000 characters are rejected.

## How it works

1. User enters text or a URL in the frontend.
2. JavaScript sends the content to the Flask API.
3. Flask uses the Python `qrcode` library to create a PNG.
4. Backend returns the image as a Base64 data URL.
5. Frontend displays the QR code and enables PNG download.


## Interface theme

The frontend uses a modern dark theme with a deep navy background, gradient accents, dark input panels, and a high-contrast QR preview area.
