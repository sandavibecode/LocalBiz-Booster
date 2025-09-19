import os
from outscraper import ApiClient
from dotenv import load_dotenv

class OutscraperClient:
    def __init__(self):
        load_dotenv()
        api_key = os.getenv("OUTSCRAPER_API_KEY")
        if not api_key:
            raise ValueError("No OUTSCRAPER_API_KEY found in environment variables. Please add it to the backend/.env file.")
        self.client = ApiClient(api_key=api_key)

    def search_businesses(self, query, limit=20, language='en', region='us'):
        """
        Searches for businesses using the Outscraper API.
        """
        try:
            results = self.client.google_maps_search(
                [query],
                limit=limit,
                language=language,
                region=region
            )
            # The result is a list of lists, so we take the first element.
            return results[0] if results else []
        except Exception as e:
            print(f"An error occurred while searching with Outscraper: {e}")
            return []

if __name__ == '__main__':
    # Example usage:
    client = OutscraperClient()
    businesses = client.search_businesses("plumbers in London")
    for business in businesses:
        print(f"Name: {business.get('name')}")
        print(f"Website: {business.get('site')}")
        print("-" * 20)
