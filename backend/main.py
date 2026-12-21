"""API FastAPI : diffuse l'avancement du graphe (une ligne JSON par étape)."""
import json, tempfile
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from .graph import build_graph

load_dotenv()
ROOT = Path(__file__).parent.parent
app, graph = FastAPI(title="Aurelia Graph"), build_graph()

class Request(BaseModel):
    portfolio: list
    query: str = "Analyse complète du portefeuille"

@app.get("/api/sample")
def sample():
    return json.loads((ROOT / "data/sample_portfolio.json").read_text(encoding="utf-8"))

@app.post("/api/analyze")
def analyze(req: Request):
    def events():
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "portfolio.json"
            path.write_text(json.dumps(req.portfolio), encoding="utf-8")
            for step in graph.stream({"query": req.query, "path": str(path)}, stream_mode="updates"):
                for node, update in step.items():
                    yield json.dumps({"node": node, "update": update}) + "\n"
    return StreamingResponse(events(), media_type="application/x-ndjson")

app.mount("/", StaticFiles(directory=ROOT / "static", html=True))
