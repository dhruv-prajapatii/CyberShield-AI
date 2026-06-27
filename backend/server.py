from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# 🏠 HOME
@app.route("/")
def home():
    return "🛡️ CyberShield AI Backend Running"

# 🔍 URL CHECK
@app.route("/check-url", methods=["POST"])
def check_url():
    data = request.json
    url = data.get("url", "")

    score = 0

    if "http" in url:
        score += 30
    if "login" in url or "verify" in url:
        score += 30
    if len(url) > 40:
        score += 20
    if ".com" in url or ".net" in url:
        score += 10

    if score < 30:
        result = f"🟢 Safe URL ({score}/100)"
    elif score < 70:
        result = f"🟡 Medium Risk URL ({score}/100)"
    else:
        result = f"🔴 High Risk URL ({score}/100)"

    return jsonify({"result": result})


# 🔐 PASSWORD CHECK
@app.route("/check-password", methods=["POST"])
def check_password():
    data = request.json
    password = data.get("password", "")

    score = 0

    if len(password) >= 8:
        score += 25
    if any(c.isupper() for c in password):
        score += 20
    if any(c.isdigit() for c in password):
        score += 20
    if any(c in "!@#$%^&*" for c in password):
        score += 35

    if score < 40:
        result = f"🔴 Weak Password ({score}/100)"
    elif score < 70:
        result = f"🟡 Medium Password ({score}/100)"
    else:
        result = f"🟢 Strong Password ({score}/100)"

    return jsonify({"result": result})


# 🛡️ FILE SCANNER (FIXED POSITION)
@app.route("/scan-file", methods=["POST"])
def scan_file():
    data = request.json
    filename = data.get("filename", "").lower()

    score = 0

    if filename.endswith(".exe"):
        score += 50
    if filename.endswith(".bat"):
        score += 40
    if "crack" in filename or "hack" in filename:
        score += 50
    if len(filename) > 20:
        score += 20

    if score < 30:
        result = f"🟢 Safe File ({score}/100)"
    elif score < 70:
        result = f"🟡 Suspicious File ({score}/100)"
    else:
        result = f"🔴 Dangerous File ({score}/100)"

    return jsonify({"result": result})


# 🚀 RUN SERVER
if __name__ == "__main__":
    app.run(debug=True, port=5000)