from backend.graph import build_graph

graphe = build_graph()
etat = {"query": "Analyse complète", "path": "data/sample_portfolio.json"}

for etape in graphe.stream(etat, stream_mode="updates"):
    for noeud, maj in etape.items():
        print("->", noeud, "|", maj.get("next") or maj.get("error") or "OK")
        if "report" in maj:
            print("\n" + maj["report"])
