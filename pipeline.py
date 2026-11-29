
import pandas as pd
import duckdb

# STEP 1: LOG INGESTION
print("STEP 1: Reading security logs")

data = pd.read_csv(
    "security_logs.csv",
    sep=",",
    encoding="utf-8-sig"
)

# Clean column names
data.columns = (
    data.columns
    .str.replace("\ufeff", "", regex=False)
    .str.replace('"', "", regex=False)
    .str.strip()
    .str.lower()
)

print("Detected columns:", data.columns.tolist())

data.columns = data.columns.str.strip().str.strip('"')

print("Original records:", len(data))


# STEP 2: DATA CLEANING
# Remove records with missing essential fields
# Remove duplicate security log entries
print("\nSTEP 2: Cleaning data")

data = data.dropna(
    subset=["log_id", "timestamp", "source_ip"]
)

data = data.drop_duplicates()

print("Records after cleaning:", len(data))


# STEP 3: DATA NORMALIZATION
print("\nSTEP 3: Normalizing data")

data["event_type"] = data["event_type"].str.upper()
data["severity"] = data["severity"].str.upper()

data["timestamp"] = pd.to_datetime(
    data["timestamp"],
    errors="coerce",
    dayfirst=True
)

data = data.dropna(subset=["timestamp"])


# STEP 4: SAVE PROCESSED DATA
print("\nSTEP 4: Saving processed logs")

data.to_csv("processed_logs.csv", index=False)

connection = duckdb.connect()

connection.register("security_logs", data)

connection.execute("""
    COPY security_logs
    TO 'processed_logs.parquet'
    (FORMAT PARQUET)
""")

print("Processed CSV and Parquet files created successfully!")


# STEP 5: DUCKDB ANALYTICS
# Store processed security logs in Parquet format
# Query processed security events using DuckDB
print("\nSTEP 5: Security log analytics")

connection = duckdb.connect()

connection.register("security_logs", data)

result = connection.execute("""
    SELECT event_type, COUNT(*) AS total_events
    FROM security_logs
    GROUP BY event_type
    ORDER BY total_events DESC
""").fetchdf()

print(result)

print("\nData Engineering Pipeline Completed!")
