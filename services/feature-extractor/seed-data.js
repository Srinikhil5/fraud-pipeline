// Simple seeder to publish 10 transactions to Redpanda/Kafka
import { Kafka } from "kafkajs";

const brokers = process.env.KAFKA_BROKERS || "localhost:19092"; // host listener
const kafka = new Kafka({ brokers: [brokers] });
const producer = kafka.producer();

async function run(){
  await producer.connect();
  const accounts = ["acct-1001","acct-1002","acct-1003","acct-1004"];
  const merchants = ["m_Amazon","m_Walmart","m_LocalShop","m_TravelCo"];
  const now = Date.now();
  const messages = [];
  for(let i=0;i<10;i++){
    const tx = {
      transactionId: `tx-${now}-${i}`,
      accountId: accounts[i % accounts.length],
      amount: Math.floor(Math.random()*10000),
      merchant: merchants[i % merchants.length],
      timestamp: new Date(now + i*1000).toISOString()
    };
    messages.push({ value: JSON.stringify(tx) });
  }
  await producer.send({ topic: "transactions", messages });
  console.log("✅ Seeded", messages.length, "transactions");
  await producer.disconnect();
}
run().catch(e=>console.error(e));
