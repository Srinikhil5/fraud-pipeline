# Nimbus Automated Fraud Detection (Local Offline)

## What’s inside
- Redpanda (Kafka-compatible) for streaming
- MongoDB for persistence
- Feature Extractor (Node.js + KafkaJS + Mongoose)
- ML Scorer (FastAPI) placeholder
- API (Express) with login and alert endpoints
- React Analyst Console with login page

## Quickstart
```bash
# 1) From this folder
docker-compose up -d --build

# 2) Seed 10 transactions (from host)
#   uses localhost:19092 (Redpanda host listener)
cd services/feature-extractor
npm ci
node seed-data.js
cd ../../

# 3) Open apps
# API:      http://localhost:3001
# Frontend: http://localhost:3000
# ML:       http://localhost:8000/docs
```

### Login
- Username: `analyst`
- Password: `nimbus123`

### Notes
- Topics are auto-created by Redpanda when the producer sends messages.
- If Docker is heavy on your Mac, stop all containers and start only `redpanda`, `mongo`, `ml-scorer`, `feature-extractor`, `api`, `frontend` as needed.
