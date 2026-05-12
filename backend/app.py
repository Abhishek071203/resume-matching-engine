from fastapi import FastAPI

from routes.matcher import router

app = FastAPI(
    title="Resume Matching Engine",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Resume Matching Engine API Running"
    }


app.include_router(router)