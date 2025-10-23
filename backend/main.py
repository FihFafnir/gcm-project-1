import json

from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel

app = FastAPI()


class User(BaseModel):
    email: str
    password: str


@app.post("/api/auth/login", status_code=status.HTTP_200_OK)
async def login(user: User):
    with open("./config.json") as config:
        parsed_config = json.loads(config.read())

        if (
            parsed_config["credentials"]["email"] != user.email
            or parsed_config["credentials"]["password"] != user.password
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials."
            )

        return {"access_token": "access_token"}
