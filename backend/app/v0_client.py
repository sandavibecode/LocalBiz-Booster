import os
import requests
from dotenv import load_dotenv

load_dotenv()

class V0Client:
    def __init__(self):
        self.api_key = os.getenv("V0_API_KEY")
        if not self.api_key:
            raise ValueError("V0_API_KEY not found in environment variables.")
        self.api_url = "https://api.v0.dev/v1/chat/completions"

    def generate_page(self, prompt: str) -> str:
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }

        payload = {
            "model": "v0-1.0-md",
            "messages": [
                {
                    "role": "user",
                    "content": prompt,
                }
            ]
        }

        try:
            response = requests.post(self.api_url, headers=headers, json=payload)
            response.raise_for_status()

            response_data = response.json()

            # Assuming OpenAI-compatible response structure
            generated_html = response_data['choices'][0]['message']['content']
            return generated_html

        except requests.exceptions.RequestException as e:
            print(f"Error calling V0 API: {e}")
            raise RuntimeError(f"Failed to generate page using V0 API: {e}") from e
