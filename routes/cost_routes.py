from fastapi import APIRouter
from services.aws_service import get_aws_data

router = APIRouter()


@router.get("/cost-data")
def get_cost_data():

    data = get_aws_data()

    return {
        "totals": {
            "aws": data["aws_cost"],
            "azure": 0
        },
        "resources": data["resources"]
    }