from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.cost_routes import router as cost_router
from routes.optimize_routes import router as optimize_router

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(cost_router)
app.include_router(optimize_router)

# Home route
@app.get("/")
def home():
    return {"message": "CloudSense AI Backend Running 🚀"}