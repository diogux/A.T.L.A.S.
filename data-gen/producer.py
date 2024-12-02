from kafka import KafkaProducer
import json
import random
import time
# import os
from datetime import datetime, timezone

topic = 'sensor-data'
topic1 = 'vital-signs'
# bootstrap_servers = os.getenv('KAFKA_BROKER_URL', 'kafka:9092')
bootstrap_servers = "localhost:29092"

def generate_spaceship_data():
    return {
        "spaceship_id": 1,
        "cabinTemperature": round(random.uniform(15.0, 30.0), 2),
        "cabinPressure": round(random.uniform(0.9, 1.2), 2),
        "co2Level": round(random.uniform(300.0, 500.0), 2),
        "ppo2Level": round(random.uniform(19.5, 23.5), 2),
        "intTemperature": round(random.uniform(10.0, 35.0), 2),
        "extTemperature": round(random.uniform(-100.0, 50.0), 2),
        "humidity": round(random.uniform(20.0, 80.0), 2),
        "battery": round(random.uniform(20.0, 100.0), 2),
        "velocity": round(random.uniform(1000.0, 8000.0), 2),
        "altitude": round(random.uniform(200.0, 400000.0), 2),
        "apogee": round(random.uniform(300.0, 500000.0), 2),
        "perigee": round(random.uniform(200.0, 300000.0), 2),
        "inclination": round(random.uniform(0.0, 180.0), 2),
        "range": round(random.uniform(100.0, 5000.0), 2),
        "timestamp": datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S')
    }

def generate_astronaut_data(id):
    return {
        "astronaut_id": id,
        "heartRate": round(random.uniform(50.0, 100.0), 2),
        "bloodPressure": round(random.uniform(80.0, 120.0), 2),
        "bodyTemperature": round(random.uniform(36.0, 39.0), 2),
        "oxygenLevel": round(random.uniform(90.0, 100.0), 2),
        "lastUpdate": datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S')
    }
    


producer = KafkaProducer(
    bootstrap_servers=bootstrap_servers,
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

try:
    while True:
        sensor_data_message = generate_spaceship_data()
        producer.send(topic, value=sensor_data_message)
        print(f"Sent: {sensor_data_message}")
        vital_signs = generate_astronaut_data(1)
        producer.send(topic1, value=vital_signs)
        print(f"Sent: {vital_signs}")
        
        time.sleep(3)
finally:
    producer.close()
