import pandas as pd
import json
from pathlib import Path

RAW_PATH = Path("data/raw")

def read_wazuh_logs():
    file_path = RAW_PATH / "wazuh" / "alerts.json"

    records = []

    with open(file_path, "r", encoding="utf-8") as file:
        for line in file:
            if line.strip():
                records.append(json.loads(line))

    df = pd.json_normalize(records, sep="_")

    df["source"] = "Wazuh"

    return df


def read_sysmon_logs():
    file_path = RAW_PATH / "sysmon" / "events.csv"

    df = pd.read_csv(file_path)

    df = df.rename(columns={
    "UtcTime": "timestamp"
    })

    df["source"] = "Sysmon"

    return df


def ingest_logs():

    wazuh = read_wazuh_logs()
    sysmon = read_sysmon_logs()

    combined = pd.concat(
        [wazuh, sysmon],
        ignore_index=True,
        sort=False
    )

    Path("data/processed").mkdir(
        parents=True, exist_ok=True
    )

    combined.to_csv(
        "data/processed/combined_logs.csv",
        index=False
    )

    print("Data ingestion completed!")
    print("Total records:", len(combined))


if __name__ == "__main__":
    ingest_logs()