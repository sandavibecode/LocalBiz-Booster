from flask import Flask, render_template, request, jsonify
from outscraper_client import OutscraperClient
from v0_client import V0Client

app = Flask(__name__, template_folder='../../frontend/templates', static_folder='../../frontend/static')

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        query = request.form.get('query')
        if query:
            try:
                client = OutscraperClient()
                businesses = client.search_businesses(query)
                # We're interested in businesses without a website
                businesses_without_site = [b for b in businesses if not b.get('site')]
                return render_template('index.html', businesses=businesses_without_site, query=query)
            except ValueError as e:
                # This will catch the error if the API key is missing.
                return render_template('index.html', error=str(e))
    return render_template('index.html', businesses=[], query=None)

@app.route('/generate-demo', methods=['POST'])
def generate_demo():
    data = request.get_json()
    prompt = data.get('prompt')
    business_name = data.get('businessName')

    print(f"Received request to generate demo for: {business_name}")

    try:
        v0_client = V0Client()
        generated_html = v0_client.generate_page(prompt)
        return jsonify({"status": "success", "html": generated_html})
    except (ValueError, RuntimeError) as e:
        # Catches V0_API_KEY missing error and API call errors
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
