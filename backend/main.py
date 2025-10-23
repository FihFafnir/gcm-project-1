import json
import os

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class User(BaseModel):
    email: str
    password: str


@app.post("/api/auth/login", status_code=status.HTTP_200_OK)
async def login(user: User):
    base_dir = os.path.dirname(os.path.abspath(__file__))
    config_path = os.path.join(base_dir, "config.json")

    with open(config_path) as config:
        parsed_config = json.loads(config.read())

        if (
            parsed_config["credentials"]["email"] != user.email
            or parsed_config["credentials"]["password"] != user.password
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials."
            )

        return {"access_token": "access_token"}
