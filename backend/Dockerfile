FROM python:3.13-alpine

WORKDIR /app

COPY requirements.txt requirements.txt
RUN apk add --no-cache musl-dev gcc cargo
RUN apk add --no-cache ca-certificates && update-ca-certificates
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD uvicorn main:app --host 0.0.0.0 --port 8000
