# Aurelia Graph (PortfolioGraph)
```
             team_supervisor
        ┌──────────┼───────────┐
 read_portfolio  search    doc_writer      (chaque agent revient au superviseur)
```
## Installation (Python 3.10+)
    python -m venv .venv
    source .venv/bin/activate        # Windows : .venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env             # Windows : copy .env.example .env
    uvicorn backend.main:app --reload
Ouvrir http://localhost:8000

Variables (facultatives) : OPENAI_API_KEY (rédaction LLM), TAVILY_API_KEY (recherche web).
Sans clés : mode démo, données de l'exemple fictives.

Requêtes : « lis … » (lecture seule), « cherche … » (recherche seule), autre : analyse complète.
Le superviseur route par règles sur ces mots, sans LLM.

## Interface
    static/index.html
    static/css/  theme, layout, components, topology
    static/js/   utils, topology, portfolio, report, api, main
