import mongoose from "mongoose";
import axios from "axios";
import FeatureCache from "./featureCache.js";
import Alert from "./models/Alert.js";
import { createConsumer, createProducer } from "./kafka.js";

const KAFKA_BROKERS = process.env.KAFKA_BROKERS || "localhost:9092";
const GROUP_ID = process.env.KAFKA_GROUP_ID || "feature-extractor-group";
const TRANSACTIONS_TOPIC = process.env.TRANSACTIONS_TOPIC || "transactions";
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/nimbus";
const ML_SCORER_URL = process.env.ML_SCORER_URL || "http://localhost:8000/score";

(async () => {
  await mongoose.connect(MONGO_URI, {});
  console.log("✅ Feature: Connected to Mongo");

  const cache = new FeatureCache(5*60*1000);
  const consumer = createConsumer({brokers: KAFKA_BROKERS, groupId: GROUP_ID});
  const producer = createProducer({brokers: KAFKA_BROKERS});
  await consumer.connect();
  await producer.connect();
  await consumer.subscribe({ topic: TRANSACTIONS_TOPIC, fromBeginning: true });
  console.log("✅ Feature: Subscribed to", TRANSACTIONS_TOPIC);

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        const tx = JSON.parse(message.value.toString());
        const ts = tx.timestamp ? new Date(tx.timestamp).getTime() : Date.now();
        const velocity5m = cache.addTransaction(tx.accountId, ts);

        const features = {
          accountId: tx.accountId,
          transactionId: tx.transactionId,
          amount: tx.amount || 0,
          merchant: tx.merchant || "unknown",
          ts,
          velocity5m
        };

        let riskScore = 0;
        try {
          const resp = await axios.post(ML_SCORER_URL, { features });
          riskScore = resp.data.risk_score || 0;
        } catch(e){
          console.error("ML scorer error:", e.message);
        }

        const reasonCodes = [];
        if (riskScore > 80) reasonCodes.push("HIGH_RISK_SCORE");
        if (features.amount > 5000) reasonCodes.push("HIGH_AMOUNT");
        if (velocity5m > 10) reasonCodes.push("HIGH_VELOCITY");

        if (riskScore > 70 || (riskScore > 80 && features.amount > 5000)) {
          const alert = new Alert({
            accountId: features.accountId,
            transactionId: features.transactionId,
            transaction: tx,
            riskScore,
            reasonCodes,
            topFeatures: { amount: features.amount, velocity5m }
          });
          await alert.save();
          console.log("🚨 Alert created:", features.transactionId, "score", riskScore);
        }
      } catch (err){
        console.error("Process error:", err.message);
      }
    }
  });
})();
