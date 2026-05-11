def generate_recommendations(data):
    recommendations = []

    for i, d in enumerate(data):
        recommendations.append({
            "id": str(i),
            "provider": d["provider"],
            "resource": "Cloud Resource",
            "issue": d["issue"],
            "action": d["action"],
            "savings": d["savings"],
            "severity": "high" if d["savings"] > 4000 else "medium"
        })

    return recommendations