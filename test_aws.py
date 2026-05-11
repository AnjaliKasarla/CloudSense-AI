import boto3

ce = boto3.client("ce")

response = ce.get_cost_and_usage(
    TimePeriod={
        "Start": "2025-05-01",
        "End": "2025-05-31"
    },
    Granularity="MONTHLY",
    Metrics=["UnblendedCost"]
)

print(response)