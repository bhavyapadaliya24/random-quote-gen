import requests

while True:
    data = requests.get("https://dummyjson.com/quotes/random").json()

    print("\n" + data["quote"])
    print("-", data["author"])

    if input("\nPress Enter for another, or q to quit: ") == "q":
        break