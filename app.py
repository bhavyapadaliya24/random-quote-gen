from pathlib import Path
from flask import Flask, make_response, render_template
import requests

BASE_DIR = Path(__file__).resolve().parent

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "templates"),
    static_folder=str(BASE_DIR / "static"),
)

QUOTE_API_URL = "https://dummyjson.com/quotes/random"


@app.route("/")
def home():
    """Fetch a random quote from DummyJSON and render the home page."""
    try:
        data = requests.get(QUOTE_API_URL, timeout=5).json()
        quote = data.get("quote")
        author = data.get("author") or "Unknown"
        if not isinstance(quote, str) or not quote.strip():
            raise ValueError("Empty quote payload")
        response = make_response(
            render_template("index.html", quote=quote.strip(), author=author.strip())
        )
        response.headers["Cache-Control"] = "no-store"
        return response
    except (requests.RequestException, ValueError):
        response = make_response(
            render_template(
                "index.html",
                error="Could not reach the quote service right now. Hit New Quote to try again.",
            ),
            502,
        )
        response.headers["Cache-Control"] = "no-store"
        return response


if __name__ == "__main__":
    app.run(debug=True)
