from pydantic import BaseModel

class Recommendation(BaseModel):
    id: str
    provider: str
    resource: str
    issue: str
    action: str
    savings: int
    severity: str