from fastapi import APIRouter

from services.aws_service import (
    scan_ec2_instances,
    scan_ebs_volumes
)

from services.azure_service import (
    scan_azure_vms
)

router = APIRouter()


@router.get("/optimize")
def optimize_cloud():

    aws_ec2 = scan_ec2_instances()

    aws_ebs = scan_ebs_volumes()

    azure_vms = scan_azure_vms()

    return aws_ec2 + aws_ebs + azure_vms