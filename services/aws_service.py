import boto3

# COST EXPLORER
ce = boto3.client("ce", region_name="us-east-1")


# =========================
# AWS REGIONS
# =========================
REGIONS = [
    "us-east-1",
    "us-west-1",
    "us-west-2"
]


# =========================
# INSTANCE SAVINGS MAP
# =========================
INSTANCE_SAVINGS = {
    "t2.micro": 8,
    "t3.micro": 10,
    "t3.small": 18,
    "t3.medium": 35,
    "m5.large": 80,
    "m5.xlarge": 160
}


# =========================
# GET AWS BILLING
# =========================
def get_aws_cost():

    response = ce.get_cost_and_usage(
        TimePeriod={
            "Start": "2025-05-01",
            "End": "2025-05-31"
        },
        Granularity="MONTHLY",
        Metrics=["UnblendedCost"]
    )

    amount = response["ResultsByTime"][0]["Total"]["UnblendedCost"]["Amount"]

    return round(float(amount), 2)


# =========================
# SCAN EC2 INSTANCES
# =========================
def scan_ec2_instances():

    recommendations = []

    for region in REGIONS:

        ec2 = boto3.client(
            "ec2",
            region_name=region
        )

        response = ec2.describe_instances()

        reservations = response["Reservations"]

        for reservation in reservations:

            for instance in reservation["Instances"]:

                state = instance["State"]["Name"]
                instance_id = instance["InstanceId"]
                instance_type = instance["InstanceType"]

                if state == "stopped":

                    estimated_saving = INSTANCE_SAVINGS.get(
                        instance_type,
                        20
                    )

                    recommendations.append({
                        "resource": instance_id,
                        "region": region,
                        "type": instance_type,
                        "issue": "Stopped EC2 instance",
                        "saving": estimated_saving
                    })

    return recommendations


# =========================
# SCAN EBS VOLUMES
# =========================
def scan_ebs_volumes():

    recommendations = []

    for region in REGIONS:

        ec2 = boto3.client(
            "ec2",
            region_name=region
        )

        response = ec2.describe_volumes()

        for volume in response["Volumes"]:

            volume_id = volume["VolumeId"]

            # UNUSED VOLUME
            if len(volume["Attachments"]) == 0:

                recommendations.append({
                    "resource": volume_id,
                    "region": region,
                    "issue": "Unused EBS volume",
                    "saving": 10
                })

    return recommendations


# =========================
# MAIN AWS DATA FUNCTION
# =========================
def get_aws_data():

    aws_cost = get_aws_cost()

    resources = []

    for region in REGIONS:

        ec2 = boto3.client(
            "ec2",
            region_name=region
        )

        response = ec2.describe_instances()

        reservations = response["Reservations"]

        for reservation in reservations:

            for instance in reservation["Instances"]:

                resources.append({
                    "instance_id": instance["InstanceId"],
                    "instance_type": instance["InstanceType"],
                    "state": instance["State"]["Name"],
                    "region": region
                })

    return {
        "aws_cost": aws_cost,
        "resources": resources
    }