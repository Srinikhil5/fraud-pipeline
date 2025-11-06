import { Kafka } from "kafkajs";
export function createConsumer({brokers, groupId}){
  const kafka = new Kafka({ brokers: Array.isArray(brokers)?brokers:[brokers] });
  return kafka.consumer({ groupId });
}
export function createProducer({brokers}){
  const kafka = new Kafka({ brokers: Array.isArray(brokers)?brokers:[brokers] });
  return kafka.producer();
}
