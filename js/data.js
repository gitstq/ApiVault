/* =========================================================================
 * ApiVault - Free Public API Dataset
 * -------------------------------------------------------------------------
 * A curated collection of real, publicly documented free APIs.
 * Each entry follows the shape:
 *   {
 *     id, name, description, category,
 *     auth, https, cors,
 *     baseUrl, docs, sample
 *   }
 *  - auth : "No" | "apiKey" | "OAuth" | "User-Agent" | "X-Mashape-Key"
 *  - cors : "yes" | "no" | "unknown"
 * ========================================================================= */
const APIS = [
  // ---------------------------------------------------------------- Animals
  {
    id: "dog-ceo", name: "Dog CEO", category: "Animals",
    description: "Ridiculously cute dog photos, plus breeds and random dog image streams.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://dog.ceo/api", docs: "https://dog.ceo/dog-api/",
    sample: "curl https://dog.ceo/api/breeds/image/random"
  },
  {
    id: "cat-api", name: "The Cat API", category: "Animals",
    description: "Pictures of cats from Tumblr. Also supports breed and category filters.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://api.thecatapi.com/v1", docs: "https://thecatapi.com/",
    sample: "curl https://api.thecatapi.com/v1/images/search"
  },
  {
    id: "cat-as-a-service", name: "Cataas", category: "Animals",
    description: "Cat as a service. Kitties, gifs and captions that cat enthusiasts can enjoy.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://cataas.com", docs: "https://cataas.com/#/",
    sample: "curl https://cataas.com/cat?json=true"
  },
  {
    id: "petfinder", name: "Petfinder", category: "Animals",
    description: "Adoption data and pet shelter information, with a focus on dogs and cats.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://api.petfinder.com/v2", docs: "https://www.petfinder.com/developers/",
    sample: "curl -H 'Authorization: Bearer $TOKEN' https://api.petfinder.com/v2/animals"
  },
  {
    id: "shibe", name: "Shibe.Online", category: "Animals",
    description: "Random pictures of Shiba Inu, cats or birds as a quick image stream.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://shibe.online/api", docs: "https://shibe.online/",
    sample: "curl https://shibe.online/api/shibes?count=5"
  },
  {
    id: "fish-watch", name: "FishWatch", category: "Animals",
    description: "U.S. National Oceanic and Atmospheric Administration data on U.S. seafood.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://www.fishwatch.gov/api", docs: "https://www.fishwatch.gov/developers",
    sample: "curl https://www.fishwatch.gov/api/species"
  },

  // ----------------------------------------------------------------- Anime
  {
    id: "jikan", name: "Jikan", category: "Anime",
    description: "Unofficial MyAnimeList API. Anime, manga, characters, people and search.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.jikan.moe/v4", docs: "https://jikan.moe/",
    sample: "curl https://api.jikan.moe/v4/top/anime"
  },
  {
    id: "anilist", name: "AniList", category: "Anime",
    description: "Anime and manga discovery platform with a rich GraphQL API.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://graphql.anilist.co", docs: "https://anilist.gitbook.io/anilist-apiv2-docs/",
    sample: "curl -X POST https://graphql.anilist.co -H 'Content-Type: application/json' -d '{ \"query\": \"{ Page { media(type: ANIME) { title { romaji } } } }\" }'"
  },
  {
    id: "kitsu", name: "Kitsu", category: "Anime",
    description: "Anime discovery and tracking platform, with JSON:API-compliant endpoints.",
    auth: "OAuth", https: true, cors: "yes",
    baseUrl: "https://kitsu.io/api", docs: "https://kitsu.docs.apiary.io/",
    sample: "curl https://kitsu.io/api/edge/anime?page[limit]=5"
  },

  // ----------------------------------------------------------------- Books
  {
    id: "open-library", name: "Open Library", category: "Books",
    description: "Catalog of millions of books. Search, cover images and edition data.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://openlibrary.org", docs: "https://openlibrary.org/developers/api",
    sample: "curl https://openlibrary.org/search.json?q=the+lord+of+the+rings"
  },
  {
    id: "google-books", name: "Google Books", category: "Books",
    description: "Search the Google Books catalogue, metadata and full-text search.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://www.googleapis.com/books/v1", docs: "https://developers.google.com/books",
    sample: "curl 'https://www.googleapis.com/books/v1/volumes?q=flowers'"
  },
  {
    id: "gutendex", name: "Gutendex", category: "Books",
    description: "Public domain books from Project Gutenberg, served as clean JSON.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://gutendex.com", docs: "https://gutendex.com/",
    sample: "curl https://gutendex.com/books"
  },
  {
    id: "bible-api", name: "Bible API", category: "Books",
    description: "A free API for accessing the Bible, with multiple translations.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://bible-api.com", docs: " ",
    sample: "curl https://bible-api.com/john+3:16"
  },

  // ---------------------------------------------------------------- Currency
  {
    id: "frankfurter", name: "Frankfurter", category: "Currency",
    description: "Exchange rates and currency conversion, tracking data from the ECB.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.frankfurter.app", docs: "https://frankfurter.app/",
    sample: "curl https://api.frankfurter.app/latest?from=USD&to=EUR"
  },
  {
    id: "exchangerate-api", name: "ExchangeRate-API", category: "Currency",
    description: "Exchange rates for 160+ currencies with a generous free tier.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://open.er-api.com/v6", docs: "https://www.exchangerate-api.com/docs/overview",
    sample: "curl https://open.er-api.com/v6/latest/USD"
  },
  {
    id: "currency-api", name: "Currency-api", category: "Currency",
    description: "Free currency conversion API supporting many world currencies.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1", docs: "https://github.com/fawazahmed0/currency-api",
    sample: "curl https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json"
  },

  // -------------------------------------------------------------------- Data
  {
    id: "ipify", name: "ipify", category: "Data",
    description: "A simple public IP address API. Reliable, fast and free.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.ipify.org", docs: "https://www.ipify.org/",
    sample: "curl https://api.ipify.org?format=json"
  },
  {
    id: "ip-api", name: "IP-API", category: "Data",
    description: "IP geolocation data, including country, city, ISP and timezone.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "http://ip-api.com/json", docs: "https://ip-api.com/docs/",
    sample: "curl http://ip-api.com/json/8.8.8.8"
  },
  {
    id: "ipwhois", name: "IPWHOIS", category: "Data",
    description: "IP address location and network information with a clean JSON response.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://ipwho.is", docs: "https://ipwho.is/",
    sample: "curl https://ipwho.is/8.8.8.8"
  },
  {
    id: "genderize", name: "Genderize.io", category: "Data",
    description: "Predict the gender of a first name based on global statistics.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.genderize.io", docs: "https://genderize.io/",
    sample: "curl https://api.genderize.io/?name=peter"
  },
  {
    id: "nationalize", name: "Nationalize.io", category: "Data",
    description: "Predict the nationality of a person given a first name.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.nationalize.io", docs: "https://nationalize.io/",
    sample: "curl https://api.nationalize.io/?name=nathaniel"
  },
  {
    id: "agify", name: "Agify.io", category: "Data",
    description: "Predict the age of a person given a first name.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.agify.io", docs: "https://agify.io/",
    sample: "curl https://api.agify.io/?name=meelad"
  },
  {
    id: "open-brewery", name: "Open Brewery DB", category: "Data",
    description: "Breweries, cideries and brewpubs across the United States.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.openbrewerydb.org", docs: "https://www.openbrewerydb.org/documentation",
    sample: "curl https://api.openbrewerydb.org/v1/breweries?by_state=colorado"
  },

  // ------------------------------------------------------------ Development
  {
    id: "github", name: "GitHub", category: "Development",
    description: "GitHub REST API for repositories, issues, users and the rest of GitHub.",
    auth: "OAuth", https: true, cors: "yes",
    baseUrl: "https://api.github.com", docs: "https://docs.github.com/rest",
    sample: "curl -H 'Accept: application/vnd.github+json' https://api.github.com/repos/gitstq/apivault"
  },
  {
    id: "gitlab", name: "GitLab", category: "Development",
    description: "GitLab REST API covering projects, CI/CD, issues and user data.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://gitlab.com/api/v4", docs: "https://docs.gitlab.com/ee/api/",
    sample: "curl https://gitlab.com/api/v4/projects"
  },
  {
    id: "bitbucket", name: "Bitbucket", category: "Development",
    description: "Bitbucket Cloud REST API for repositories, pipelines and pull requests.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://api.bitbucket.org/2.0", docs: "https://developer.atlassian.com/cloud/bitbucket/rest/",
    sample: "curl https://api.bitbucket.org/2.0/repositories"
  },
  {
    id: "bitly", name: "Bitly", category: "Development",
    description: "URL shortening and link management, with rich analytics.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://api-ssl.bitly.com/v4", docs: "https://dev.bitly.com/",
    sample: "curl -H 'Authorization: Bearer $TOKEN' https://api-ssl.bitly.com/v4/user"
  },
  {
    id: "semaphore", name: "Semaphore CI", category: "Development",
    description: "CI/CD pipelines, jobs and builds management via a REST API.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.semaphoreci.com/v2", docs: "https://docs.semaphoreci.com/",
    sample: "curl -H 'Authorization: Token $TOKEN' https://api.semaphoreci.com/v2/projects"
  },

  // ------------------------------------------------------------ Dictionaries
  {
    id: "dictionary-api", name: "Free Dictionary API", category: "Dictionaries",
    description: "Definitions, phonetics and examples for English words, no key needed.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.dictionaryapi.dev/api/v2", docs: "https://dictionaryapi.dev/",
    sample: "curl https://api.dictionaryapi.dev/api/v2/entries/en/hello"
  },
  {
    id: "datamuse", name: "Datamuse", category: "Dictionaries",
    description: "Word-finding queries: rhyme, synonym, related words and more.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.datamuse.com/words", docs: "https://www.datamuse.com/api/",
    sample: "curl 'https://api.datamuse.com/words?rel_rhy=funny'"
  },
  {
    id: "wordnik", name: "Wordnik", category: "Dictionaries",
    description: "Dictionary data, words, definitions, pronunciations and examples.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.wordnik.com/v4", docs: "https://developer.wordnik.com/",
    sample: "curl 'https://api.wordnik.com/v4/word.json/hello/definitions?api_key=$KEY'"
  },
  {
    id: "words-api", name: "Words API", category: "Dictionaries",
    description: "Definitions, synonyms, antonyms and usage for English words.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.wordsapi.com/word", docs: "https://www.wordsapi.com/",
    sample: "curl -H 'X-RapidAPI-Key: $KEY' https://api.wordsapi.com/word/hello"
  },
  {
    id: "urban-dictionary", name: "Urban Dictionary", category: "Dictionaries",
    description: "Unofficial API for searching slang definitions on Urban Dictionary.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.urbandictionary.com/v0", docs: "https://github.com/zdict/zdict/wiki/Urban-Dictionary-API-documentation",
    sample: "curl https://api.urbandictionary.com/v0/define?term=hello"
  },

  // -------------------------------------------------------------- Environment
  {
    id: "airnow", name: "AirNow", category: "Environment",
    description: "U.S. EPA air quality index data for the United States.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://www.airnowapi.org/aq", docs: "https://docs.airnowapi.org/",
    sample: "curl 'https://www.airnowapi.org/aq/observation/latLong/current/?format=application/json&latitude=40.7&longitude=-73.9&distance=25&API_KEY=$KEY'"
  },
  {
    id: "open-meteo", name: "Open-Meteo", category: "Environment",
    description: "Open-source weather API with no API key and free for non-commercial use.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.open-meteo.com", docs: "https://open-meteo.com/en/docs",
    sample: "curl 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true'"
  },
  {
    id: "pm25", name: "PM2.5 Open Data", category: "Environment",
    description: "Air quality and PM2.5 measurements from a global monitoring network.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.pm25.in", docs: "https://pm25.in/api_doc",
    sample: "curl 'https://api.pm25.in/api/querys/station_names.json?token=$TOKEN'"
  },

  // ---------------------------------------------------------------- Finance
  {
    id: "coinbase", name: "Coinbase", category: "Finance",
    description: "Cryptocurrency prices, exchange rates and currency conversion.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.coinbase.com/v2", docs: "https://docs.cloud.coinbase.com/sign-in-with-coinbase/docs",
    sample: "curl https://api.coinbase.com/v2/prices/spot?currency=USD"
  },
  {
    id: "coingecko", name: "CoinGecko", category: "Finance",
    description: "Cryptocurrency market data: prices, volume, market cap and trends.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.coingecko.com/api/v3", docs: "https://www.coingecko.com/en/api",
    sample: "curl https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
  },
  {
    id: "binance", name: "Binance", category: "Finance",
    description: "Public market data for spot trading: klines, tickers and order books.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.binance.com/api/v3", docs: "https://binance-docs.github.io/apidocs/spot/en/",
    sample: "curl https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT"
  },
  {
    id: "melega-space", name: "Melega Space", category: "Finance",
    description: "Public beta read API for the Melega Space platform catalogue and status. Published attribution and non-commercial polling terms apply.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://melega.space/api/public", docs: "https://www.melega.space/developers",
    sample: "curl https://melega.space/api/public/platform/catalogue"
  },
  {
    id: "alpha-vantage", name: "Alpha Vantage", category: "Finance",
    description: "Stock, FX, crypto and economic data with a free API key tier.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://www.alphavantage.co/query", docs: "https://www.alphavantage.co/documentation/",
    sample: "curl 'https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=IBM&apikey=$KEY'"
  },
  {
    id: "finnhub", name: "Finnhub", category: "Finance",
    description: "Real-time stock and forex data, plus company fundamentals.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://finnhub.io/api/v1", docs: "https://finnhub.io/docs/api",
    sample: "curl 'https://finnhub.io/api/v1/quote?symbol=AAPL&token=$KEY'"
  },
  {
    id: "iex", name: "IEX Cloud", category: "Finance",
    description: "Stock market data and trading insights with a pay-as-you-go model.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://cloud.iexapis.com/stable", docs: "https://iexcloud.io/docs/api/",
    sample: "curl 'https://cloud.iexapis.com/stable/stock/aapl/quote?token=$KEY'"
  },

  // ------------------------------------------------------------- Food & Drink
  {
    id: "themealdb", name: "TheMealDB", category: "Food & Drink",
    description: "Recipes, ingredients and meal categories, with images.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://www.themealdb.com/api/json/v1/1", docs: "https://www.themealdb.com/api.php",
    sample: "curl https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
  },
  {
    id: "thecocktaildb", name: "TheCocktailDB", category: "Food & Drink",
    description: "Cocktail recipes with ingredients, instructions and images.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://www.thecocktaildb.com/api/json/v1/1", docs: "https://www.thecocktaildb.com/api.php",
    sample: "curl https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita"
  },
  {
    id: "spoonacular", name: "Spoonacular", category: "Food & Drink",
    description: "Recipe search, meal planning and food nutrition analysis.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.spoonacular.com", docs: "https://spoonacular.com/food-api",
    sample: "curl 'https://api.spoonacular.com/recipes/random?apiKey=$KEY'"
  },
  {
    id: "foodish", name: "Foodish", category: "Food & Drink",
    description: "Random pictures of food dishes to brighten up any app.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://foodish-api.com", docs: "https://github.com/surhud004/Foodish",
    sample: "curl https://foodish-api.com/api/"
  },

  // ------------------------------------------------------------------ Games
  {
    id: "pokeapi", name: "PokéAPI", category: "Games",
    description: "Comprehensive Pokémon database: species, moves, abilities and more.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://pokeapi.co/api/v2", docs: "https://pokeapi.co/docs/v2",
    sample: "curl https://pokeapi.co/api/v2/pokemon/ditto"
  },
  {
    id: "swapi", name: "SWAPI", category: "Games",
    description: "The Star Wars API — people, planets, starships and films data.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://swapi.dev/api", docs: "https://swapi.dev/documentation",
    sample: "curl https://swapi.dev/api/people/1/"
  },
  {
    id: "rick-morty", name: "Rick and Morty", category: "Games",
    description: "All characters, locations and episodes from the TV show.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://rickandmortyapi.com/api", docs: "https://rickandmortyapi.com/documentation",
    sample: "curl https://rickandmortyapi.com/api/character"
  },
  {
    id: "age-of-empires", name: "Age of Empires", category: "Games",
    description: "Data on units, structures, technologies and civilizations in AoE II.",
    auth: "No", https: true, cors: "no",
    baseUrl: "https://age-of-empires-2-api.vercel.app/api", docs: "https://age-of-empires-2-api.vercel.app/",
    sample: "curl https://age-of-empires-2-api.vercel.app/api/v1/civilizations"
  },
  {
    id: "opentdb", name: "Open Trivia DB", category: "Games",
    description: "Trivia questions with categories, difficulties and types.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://opentdb.com/api.php", docs: "https://opentdb.com/api_config.php",
    sample: "curl 'https://opentdb.com/api.php?amount=10'"
  },
  {
    id: "jikan-trivia", name: "Anime Facts", category: "Games",
    description: "Random anime facts delivered as simple JSON.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://chandan-verma.github.io/anime-facts-rest-api/", docs: "https://github.com/chandan-verma/anime-facts-rest-api",
    sample: "curl https://chandan-verma.github.io/anime-facts-rest-api/endpoints/naruto.json"
  },

  // -------------------------------------------------------------- Geography
  {
    id: "restcountries", name: "REST Countries", category: "Geography",
    description: "Country data: names, capitals, currencies, languages and flags.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://restcountries.com/v3.1", docs: "https://restcountries.com/",
    sample: "curl https://restcountries.com/v3.1/name/india"
  },
  {
    id: "countries", name: "Countries", category: "Geography",
    description: "ISO country codes, capitals, currencies and phone dial codes.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://restcountries.com/v3.1", docs: "https://restcountries.com/",
    sample: "curl https://restcountries.com/v3.1/all"
  },
  {
    id: "openstreetmap", name: "OpenStreetMap", category: "Geography",
    description: "Open map data, geocoding and places via OSM and Overpass.",
    auth: "User-Agent", https: true, cors: "unknown",
    baseUrl: "https://nominatim.openstreetmap.org", docs: "https://nominatim.org/release-docs/latest/api/Overview/",
    sample: "curl -H 'User-Agent: ApiVault/1.0' 'https://nominatim.openstreetmap.org/search?q=Berlin&format=json'"
  },

  // ----------------------------------------------------------------- Health
  {
    id: "nasa-open", name: "NASA", category: "Health",
    description: "NASA imagery and data: APOD, Mars photos, NEO and more.",
    auth: "apiKey", https: true, cors: "no",
    baseUrl: "https://api.nasa.gov", docs: "https://api.nasa.gov/",
    sample: "curl 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY'"
  },
  {
    id: "covid19", name: "COVID-19 Data", category: "Health",
    description: "Global COVID-19 statistics, historical timelines and country data.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://disease.sh/v3/covid-19", docs: "https://disease.sh/docs/",
    sample: "curl https://disease.sh/v3/covid-19/all"
  },
  {
    id: "openfda", name: "openFDA", category: "Health",
    description: "U.S. FDA drug, device and food recall data for developers.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.fda.gov", docs: "https://open.fda.gov/apis/",
    sample: "curl 'https://api.fda.gov/drug/event.json?limit=1'"
  },
  {
    id: "medic", name: "Medic (Symptom Checker)", category: "Health",
    description: "Symptom checker and medical condition data (trial access).",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://priaid-symptom-checker.p.rapidapi.com", docs: "https://rapidapi.com/priaid/api/symptom-checker",
    sample: "curl -H 'X-RapidAPI-Key: $KEY' 'https://priaid-symptom-checker.p.rapidapi.com/symptoms?format=json&language=en-gb'"
  },

  // -------------------------------------------------------- Machine Learning
  {
    id: "clarifai", name: "Clarifai", category: "Machine Learning",
    description: "Computer vision: image tagging, face detection and recognition.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.clarifai.com/v2", docs: "https://docs.clarifai.com/",
    sample: "curl -X POST https://api.clarifai.com/v2/models/aaa03c23b3724a16a56b629203963c43/outputs -H 'Authorization: Key $KEY'"
  },
  {
    id: "cloudmersive", name: "Cloudmersive", category: "Machine Learning",
    description: "100+ AI APIs: OCR, image processing, natural language and security.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.cloudmersive.com", docs: "https://api.cloudmersive.com/",
    sample: "curl -H 'Apikey: $KEY' https://api.cloudmersive.com/image/ocr/image/to-text"
  },
  {
    id: "wolfram", name: "Wolfram Alpha", category: "Machine Learning",
    description: "Computational knowledge engine answers to factual queries.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.wolframalpha.com/v1", docs: "https://products.wolframalpha.com/api/",
    sample: "curl 'https://api.wolframalpha.com/v1/result?appid=$KEY&i=What+is+the+population+of+Tokyo%3F'"
  },

  // ------------------------------------------------------------------ Music
  {
    id: "itunes-search", name: "iTunes Search", category: "Music",
    description: "Search iTunes/App Store content: music, podcasts, movies and apps.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://itunes.apple.com/search", docs: "https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/index.html",
    sample: "curl 'https://itunes.apple.com/search?term=beatles&media=music'"
  },
  {
    id: "deezer", name: "Deezer", category: "Music",
    description: "Deezer catalog: tracks, albums, artists and playlists.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://api.deezer.com", docs: "https://developers.deezer.com/api",
    sample: "curl https://api.deezer.com/search?q=eminem"
  },
  {
    id: "lastfm", name: "Last.fm", category: "Music",
    description: "Music metadata, artists, albums, tags and listening charts.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://ws.audioscrobbler.com/2.0", docs: "https://www.last.fm/api",
    sample: "curl 'https://ws.audioscrobbler.com/2.0/?method=chart.gettopartists&api_key=$KEY&format=json'"
  },
  {
    id: "audd", name: "AudD", category: "Music",
    description: "Music recognition from audio samples (Shazam-style).",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.audd.io", docs: "https://docs.audd.io/",
    sample: "curl -F 'file=@song.mp3' -F 'api_token=$KEY' https://api.audd.io/"
  },

  // ------------------------------------------------------------------- News
  {
    id: "hackernews", name: "Hacker News", category: "News",
    description: "Stories, comments and users from Hacker News, searchable.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://hacker-news.firebaseio.com/v0", docs: "https://github.com/HackerNews/API",
    sample: "curl https://hacker-news.firebaseio.com/v0/topstories.json"
  },
  {
    id: "newsapi", name: "NewsAPI", category: "News",
    description: "Live headline news from over 150,000 sources worldwide.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://newsapi.org/v2", docs: "https://newsapi.org/docs",
    sample: "curl 'https://newsapi.org/v2/top-headlines?country=us&apiKey=$KEY'"
  },
  {
    id: "spaceflight-news", name: "Spaceflight News", category: "News",
    description: "Spaceflight news articles, launches and events.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.spaceflightnewsapi.net/v4", docs: "https://spaceflightnewsapi.net/",
    sample: "curl https://api.spaceflightnewsapi.net/v4/articles/?limit=5"
  },
  {
    id: "guardian", name: "The Guardian", category: "News",
    description: "Guardian news articles, tags and sections with a free tier.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://content.guardianapis.com", docs: "https://open-platform.theguardian.com/",
    sample: "curl 'https://content.guardianapis.com/search?q=technology&api-key=$KEY'"
  },

  // --------------------------------------------------------------- Open Data
  {
    id: "data-gov", name: "data.gov", category: "Open Data",
    description: "United States open government data across thousands of datasets.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.data.gov", docs: "https://api.data.gov/",
    sample: "curl 'https://api.data.gov/v2/api-docs'"
  },
  {
    id: "world-bank", name: "World Bank", category: "Open Data",
    description: "World Bank open data on countries, economies and development.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.worldbank.org/v2", docs: "https://datahelpdesk.worldbank.org/knowledgebase/topics/125589",
    sample: "curl 'https://api.worldbank.org/v2/country/ind?format=json'"
  },

  // ------------------------------------------------------------ Photography
  {
    id: "picsum", name: "Lorem Picsum", category: "Photography",
    description: "Placeholder images from Unsplash, with size control.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://picsum.photos", docs: "https://picsum.photos/",
    sample: "curl https://picsum.photos/200/300"
  },
  {
    id: "unsplash", name: "Unsplash", category: "Photography",
    description: "High-quality photos and search, with hotlinking support.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://api.unsplash.com", docs: "https://unsplash.com/developers",
    sample: "curl -H 'Authorization: Client-ID $KEY' 'https://api.unsplash.com/photos?per_page=2'"
  },
  {
    id: "flickr", name: "Flickr", category: "Photography",
    description: "Flickr photo search, metadata and upload (free tier).",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.flickr.com/services/rest", docs: "https://www.flickr.com/services/api/",
    sample: "curl 'https://api.flickr.com/services/rest/?method=flickr.photos.search&api_key=$KEY&format=json&nojsoncallback=1'"
  },
  {
    id: "pixabay", name: "Pixabay", category: "Photography",
    description: "Over 2 million free photos, illustrations and vector images.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://pixabay.com/api", docs: "https://pixabay.com/api/docs/",
    sample: "curl 'https://pixabay.com/api/?key=$KEY&q=yellow+flowers&image_type=photo'"
  },

  // ------------------------------------------------------------- Programming
  {
    id: "programming-quotes", name: "Programming Quotes", category: "Programming",
    description: "Random programming quotes to inspire developers.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://programming-quotes-api.herokuapp.com", docs: "https://github.com/skolakoda/programming-quotes-api",
    sample: "curl https://programming-quotes-api.herokuapp.com/quotes/random"
  },
  {
    id: "chuck-norris", name: "Chuck Norris Jokes", category: "Programming",
    description: "Random Chuck Norris jokes with categories and search.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.chucknorris.io/jokes", docs: "https://api.chucknorris.io/",
    sample: "curl https://api.chucknorris.io/jokes/random"
  },
  {
    id: "icanhazdadjoke", name: "icanhazdadjoke", category: "Programming",
    description: "A large selection of dad jokes, with search and categories.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://icanhazdadjoke.com", docs: "https://icanhazdadjoke.com/api",
    sample: "curl -H 'Accept: application/json' https://icanhazdadjoke.com/"
  },
  {
    id: "json-jsonplaceholder", name: "JSONPlaceholder", category: "Programming",
    description: "Fake online REST API for testing and prototyping.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://jsonplaceholder.typicode.com", docs: "https://jsonplaceholder.typicode.com/",
    sample: "curl https://jsonplaceholder.typicode.com/todos/1"
  },
  {
    id: "reqres", name: "ReqRes", category: "Programming",
    description: "A hosted REST API for testing front-end against real interactions.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://reqres.in/api", docs: "https://reqres.in/",
    sample: "curl https://reqres.in/api/users?page=2"
  },
  {
    id: "httpbin", name: "httpbin", category: "Programming",
    description: "HTTP request and response testing: headers, IPs, delays and more.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://httpbin.org", docs: "https://httpbin.org/",
    sample: "curl https://httpbin.org/headers"
  },

  // ---------------------------------------------------------------- Science
  {
    id: "nasa-images", name: "NASA Image & Video Library", category: "Science",
    description: "NASA media assets: images, audio and video from space missions.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://images-api.nasa.gov", docs: "https://images.nasa.gov/docs/images.html",
    sample: "curl 'https://images-api.nasa.gov/search?q=apollo%2011'"
  },
  {
    id: "spacex", name: "SpaceX", category: "Science",
    description: "Open data for SpaceX launches, rockets, ships and capsules.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.spacexdata.com/v4", docs: "https://github.com/r-spacex/SpaceX-API",
    sample: "curl https://api.spacexdata.com/v4/launches/latest"
  },
  {
    id: "numbers", name: "Numbers API", category: "Science",
    description: "Interesting facts about numbers, dates, years and math.",
    auth: "No", https: true, cors: "no",
    baseUrl: "http://numbersapi.com", docs: "http://numbersapi.com/",
    sample: "curl 'http://numbersapi.com/42?json'"
  },
  {
    id: "exoplanet", name: "Exoplanet Archive", category: "Science",
    description: "Confirmed exoplanet data from NASA's Exoplanet Archive.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://exoplanetarchive.ipac.caltech.edu/TAP/sync", docs: "https://exoplanetarchive.ipac.caltech.edu/docs/TAP/usingTAP.html",
    sample: "curl 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+top+1+pl_name+from+ps&format=json'"
  },

  // --------------------------------------------------------------- Security
  {
    id: "haveibeenpwned", name: "Have I Been Pwned", category: "Security",
    description: "Check if an account or password has been exposed in breaches.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://haveibeenpwned.com/api/v3", docs: "https://haveibeenpwned.com/API/v3",
    sample: "curl -H 'hibp-api-key: $KEY' https://haveibeenpwned.com/api/v3/breachedaccount/test@example.com"
  },
  {
    id: "virustotal", name: "VirusTotal", category: "Security",
    description: "Malware and URL scanning with a free community API tier.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://www.virustotal.com/api/v3", docs: "https://developers.virustotal.com/reference",
    sample: "curl -H 'x-apikey: $KEY' https://www.virustotal.com/api/v3/ip_addresses/8.8.8.8"
  },
  {
    id: "shodan", name: "Shodan", category: "Security",
    description: "Search engine for internet-connected devices and services.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.shodan.io", docs: "https://developer.shodan.io/",
    sample: "curl 'https://api.shodan.io/shodan/host/8.8.8.8?key=$KEY'"
  },
  {
    id: "abuseipdb", name: "AbuseIPDB", category: "Security",
    description: "IP address abuse reports and reputation scoring.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.abuseipdb.com/api/v2", docs: "https://docs.abuseipdb.com/",
    sample: "curl -H 'Key: $KEY' 'https://api.abuseipdb.com/api/v2/check?ipAddress=8.8.8.8'"
  },

  // ---------------------------------------------------------------- Shopping
  {
    id: "walmart", name: "Walmart", category: "Shopping",
    description: "Walmart product search, reviews and pricing (limited access).",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://developer.walmart.com", docs: "https://developer.walmart.com/",
    sample: "curl 'https://developer.walmart.com/api/rest/items?apiKey=$KEY'"
  },
  {
    id: "bestbuy", name: "Best Buy", category: "Shopping",
    description: "Best Buy product catalog, stores and order status.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.bestbuy.com/v1", docs: "https://bestbuyapis.github.io/api-documentation/",
    sample: "curl 'https://api.bestbuy.com/v1/products?format=json&apiKey=$KEY'"
  },

  // ----------------------------------------------------------------- Social
  {
    id: "reddit", name: "Reddit", category: "Social",
    description: "Reddit posts, comments and subreddit data (JSON endpoints).",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://www.reddit.com", docs: "https://www.reddit.com/dev/api/",
    sample: "curl -A 'apivault/1.0' https://www.reddit.com/r/programming/top.json?limit=5"
  },
  {
    id: "instagram", name: "Instagram Graph", category: "Social",
    description: "Instagram media, insights and comment management via Meta Graph API.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://graph.instagram.com", docs: "https://developers.facebook.com/docs/instagram-platform",
    sample: "curl 'https://graph.instagram.com/me/media?fields=id,caption&access_token=$TOKEN'"
  },
  {
    id: "discord", name: "Discord", category: "Social",
    description: "Discord bot API for messages, guilds, channels and interactions.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://discord.com/api/v10", docs: "https://discord.com/developers/docs/intro",
    sample: "curl -H 'Authorization: Bot $TOKEN' https://discord.com/api/v10/users/@me"
  },
  {
    id: "telegram", name: "Telegram Bot", category: "Social",
    description: "Telegram Bot API for sending and receiving messages.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.telegram.org/bot", docs: "https://core.telegram.org/bots/api",
    sample: "curl https://api.telegram.org/bot$TOKEN/getMe"
  },
  {
    id: "slack", name: "Slack", category: "Social",
    description: "Slack API for channels, messages and workspace interactions.",
    auth: "OAuth", https: true, cors: "unknown",
    baseUrl: "https://slack.com/api", docs: "https://api.slack.com/web",
    sample: "curl -H 'Authorization: Bearer $TOKEN' https://slack.com/api/users.list"
  },

  // ----------------------------------------------------------------- Sports
  {
    id: "balldontlie", name: "balldontlie", category: "Sports",
    description: "NBA data: teams, players, games and statistics.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://www.balldontlie.io/api/v1", docs: "https://www.balldontlie.io/",
    sample: "curl https://www.balldontlie.io/api/v1/players"
  },
  {
    id: "openligadb", name: "OpenLigaDB", category: "Sports",
    description: "German football league data: matches, teams and standings.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.openligadb.de", docs: "https://www.openligadb.de/",
    sample: "curl 'https://api.openligadb.de/getmatchdata/bl1/2024/34'"
  },
  {
    id: "f1", name: "Ergast F1", category: "Sports",
    description: "Formula 1 race results, driver standings and circuit data.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://ergast.com/api/f1", docs: "https://ergast.com/mrd/",
    sample: "curl 'https://ergast.com/api/f1/current.json'"
  },

  // --------------------------------------------------------------- Test Data
  {
    id: "randomuser", name: "Random User", category: "Test Data",
    description: "Random user profiles with names, photos and addresses.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://randomuser.me/api", docs: "https://randomuser.me/",
    sample: "curl 'https://randomuser.me/api/?results=5'"
  },
  {
    id: "dummyjson", name: "DummyJSON", category: "Test Data",
    description: "Rich fake data for products, carts, users, quotes and more.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://dummyjson.com", docs: "https://dummyjson.com/docs",
    sample: "curl https://dummyjson.com/products/1"
  },
  {
    id: "fakerapi", name: "Faker API", category: "Test Data",
    description: "Generates fake data for entities like persons, companies and images.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://fakerapi.it/api/v1", docs: "https://fakerapi.it/",
    sample: "curl 'https://fakerapi.it/api/v1/persons?_quantity=3'"
  },
  {
    id: "json-generator", name: "JSON Generator", category: "Test Data",
    description: "Generates large sets of JSON data from a template schema.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.json-generator.com", docs: "https://json-generator.com/",
    sample: "curl -H 'Authorization: Bearer $TOKEN' 'https://api.json-generator.com/templates/$ID/data'"
  },

  // ------------------------------------------------------------ Text Analysis
  {
    id: "meaningcloud", name: "MeaningCloud", category: "Text Analysis",
    description: "Sentiment analysis, topic extraction and language detection.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.meaningcloud.com", docs: "https://www.meaningcloud.com/developer/documentation",
    sample: "curl -d 'key=$KEY&lang=en&txt=I+love+this+project' 'https://api.meaningcloud.com/sentiment-2.1'"
  },
  {
    id: "textrazor", name: "TextRazor", category: "Text Analysis",
    description: "Named entity extraction, topic tagging and text analysis.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.textrazor.com", docs: "https://www.textrazor.com/docs/rest",
    sample: "curl -d 'apiKey=$KEY&text=Barack+Obama+visited+Berlin' 'https://api.textrazor.com/'"
  },
  {
    id: "language-tool", name: "LanguageTool", category: "Text Analysis",
    description: "Grammar and style checking for 20+ languages.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.languagetool.org/v2", docs: "https://dev.languagetool.org/http-api",
    sample: "curl -d 'text=A+test+phrase.&language=en-US' 'https://api.languagetool.org/v2/check'"
  },

  // ----------------------------------------------------------- Transportation
  {
    id: "transport-tz", name: "Transport for Times", category: "Transportation",
    description: "UK public transport times and routes (TfL).",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.tfl.gov.uk", docs: "https://api.tfl.gov.uk/",
    sample: "curl https://api.tfl.gov.uk/Line/central/Route"
  },
  {
    id: "openrailwaymap", name: "OpenRailwayMap", category: "Transportation",
    description: "Open railway infrastructure map data as vector tiles.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.openrailwaymap.org", docs: "https://www.openrailwaymap.org/",
    sample: "curl 'https://api.openrailwaymap.org/v2/styles.json'"
  },

  // ------------------------------------------------------------------ Travel
  {
    id: "tripadvisor", name: "TripAdvisor", category: "Travel",
    description: "Location content and reviews for hotels, restaurants and attractions.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.content.tripadvisor.com/api/v1", docs: "https://developers.tripadvisor.com/",
    sample: "curl 'https://api.content.tripadvisor.com/api/v1/location/search?searchQuery=Paris&key=$KEY'"
  },
  {
    id: "open-notify", name: "Open Notify", category: "Travel",
    description: "Live data about people in space and the ISS position.",
    auth: "No", https: true, cors: "no",
    baseUrl: "http://api.open-notify.org", docs: "http://open-notify.org/Open-Notify-API/",
    sample: "curl 'http://api.open-notify.org/astros.json'"
  },
  {
    id: "restcountries-travel", name: "Country ISD Codes", category: "Travel",
    description: "International dialing codes and country phone data.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://restcountries.com/v3.1", docs: "https://restcountries.com/",
    sample: "curl https://restcountries.com/v3.1/all?fields=name,idd"
  },

  // ----------------------------------------------------------- URL Shorteners
  {
    id: "goqr", name: "GoQR.me", category: "URL Shorteners",
    description: "Generate QR codes from a simple query string.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://api.qrserver.com/v1", docs: "https://goqr.me/api/",
    sample: "curl 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://github.com'"
  },
  {
    id: "rebrandly", name: "Rebrandly", category: "URL Shorteners",
    description: "Custom-domain link shortener with branding and analytics.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.rebrandly.com/v1", docs: "https://developers.rebrandly.com/",
    sample: "curl -X POST https://api.rebrandly.com/v1/links -H 'apikey: $KEY' -H 'Content-Type: application/json' -d '{\"destination\":\"https://example.com\"}'"
  },
  {
    id: "isgd", name: "is.gd", category: "URL Shorteners",
    description: "Simple free URL shortening service with JSON support.",
    auth: "No", https: true, cors: "unknown",
    baseUrl: "https://is.gd", docs: "https://is.gd/developers.php",
    sample: "curl 'https://is.gd/create.php?format=json&url=https://example.com'"
  },

  // ------------------------------------------------------------------- Video
  {
    id: "youtube", name: "YouTube Data", category: "Video",
    description: "Search videos, channels and playlists on YouTube.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://www.googleapis.com/youtube/v3", docs: "https://developers.google.com/youtube/v3",
    sample: "curl 'https://www.googleapis.com/youtube/v3/search?part=snippet&q=hello&key=$KEY'"
  },
  {
    id: "tmdb", name: "The Movie Database (TMDB)", category: "Video",
    description: "Movies, TV shows and actor data with images and ratings.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://api.themoviedb.org/3", docs: "https://developers.themoviedb.org/3",
    sample: "curl 'https://api.themoviedb.org/3/movie/550?api_key=$KEY'"
  },
  {
    id: "omdb", name: "OMDb", category: "Video",
    description: "Movie data from the Open Movie Database.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://www.omdbapi.com", docs: "https://www.omdbapi.com/",
    sample: "curl 'https://www.omdbapi.com/?t=inception&apikey=$KEY'"
  },
  {
    id: "tvmaze", name: "TVmaze", category: "Video",
    description: "TV show schedules, episodes and search across networks.",
    auth: "No", https: true, cors: "yes",
    baseUrl: "https://api.tvmaze.com", docs: "https://www.tvmaze.com/api",
    sample: "curl 'https://api.tvmaze.com/search/shows?q=game%20of%20thrones'"
  },

  // ----------------------------------------------------------------- Weather
  {
    id: "openweather", name: "OpenWeatherMap", category: "Weather",
    description: "Current weather, forecasts and historical data worldwide.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.openweathermap.org/data/2.5", docs: "https://openweathermap.org/api",
    sample: "curl 'https://api.openweathermap.org/data/2.5/weather?q=London&appid=$KEY'"
  },
  {
    id: "weatherapi", name: "WeatherAPI", category: "Weather",
    description: "Weather, air quality and astronomy data with a free tier.",
    auth: "apiKey", https: true, cors: "yes",
    baseUrl: "https://api.weatherapi.com/v1", docs: "https://www.weatherapi.com/docs/",
    sample: "curl 'https://api.weatherapi.com/v1/current.json?key=$KEY&q=Tokyo'"
  },
  {
    id: "tomorrow", name: "Tomorrow.io", category: "Weather",
    description: "Hyperlocal weather forecasts and historical weather data.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://api.tomorrow.io/v4", docs: "https://docs.tomorrow.io/",
    sample: "curl 'https://api.tomorrow.io/v4/timelines?location=40.75,-73.98&fields=temperature&apikey=$KEY'"
  },
  {
    id: "met-office", name: "Met Office", category: "Weather",
    description: "UK national weather service data: forecasts and observations.",
    auth: "apiKey", https: true, cors: "unknown",
    baseUrl: "https://data.hub.api.metoffice.gov.uk", docs: "https://www.metoffice.gov.uk/services/data/datapoint",
    sample: "curl -H 'apikey: $KEY' 'https://data.hub.api.metoffice.gov.uk/forecast_sites'"
  }
];
