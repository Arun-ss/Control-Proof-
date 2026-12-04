# ControlProof – Data Engineering Module

## Overview
The Data Engineering module processes security logs to prepare clean and structured data for cybersecurity analytics.

## Technologies Used
- Python
- Pandas
- DuckDB
- CSV
- Apache Parquet

## Pipeline Operations

1. **Log Ingestion:** Reads raw security logs from `security_logs.csv`.
2. **Data Cleaning:** Handles missing values and removes duplicate records.
3. **Data Normalization:** Standardizes timestamps, event types and severity levels.
4. **Data Storage:** Saves processed logs in CSV and Parquet formats.
5. **Analytics:** Uses DuckDB to calculate security event counts.

## Output Files
- `processed_logs.csv`
- `processed_logs.parquet`

## Execution

Run the pipeline using:

```bash
python pipeline.py
```

## Jira Reference
SCRUM-13 – Develop Security Log Processing Pipeline