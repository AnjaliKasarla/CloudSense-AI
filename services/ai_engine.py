def analyze_resources(resources):
    results = []

    for r in resources:
        if r["cpu"] < 10:
            results.append({
                "provider": r["provider"],
                "issue": "Idle",
                "action": "Stop instance",
                "savings": 5000
            })
        else:
            results.append({
                "provider": r["provider"],
                "issue": "Overprovisioned",
                "action": "Downsize instance",
                "savings": 3000
            })

    return results