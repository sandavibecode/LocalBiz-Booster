from flask import Flask, render_template, request
from outscraper_client import OutscraperClient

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

if __name__ == '__main__':
    app.run(debug=True)
