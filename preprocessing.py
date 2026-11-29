import pandas as pd

def preprocess_logs():

    df = pd.read_csv(
        "data/processed/combined_logs.csv"
    )

    # Standardize column names
    df.columns = (
        df.columns.str.lower()
        .str.strip()
        .str.replace(" ", "_")
    )

    # Standardize timestamps
    if "timestamp" in df.columns:
        df["timestamp"] = pd.to_datetime(
            df["timestamp"],
            errors="coerce",
            utc=True
        )

    # Handle missing values
    df = df.dropna(
        subset=["timestamp"],
        how="any"
    )

    # Remove duplicate records
    df = df.drop_duplicates()

    # Extract Wazuh alert severity
    if "rule_level" in df.columns:
        df["rule_level"] = pd.to_numeric(
            df["rule_level"],
            errors="coerce"
        ).fillna(0)

    else:
        df["rule_level"] = 0

    # Initial event classification
    df["event_category"] = "Normal"

    df.loc[
        df["rule_level"] >= 7,
        "event_category"
    ] = "Suspicious"

    df.loc[
        df["rule_level"] >= 12,
        "event_category"
    ] = "High Severity"

    # Save processed dataset
    df.to_csv(
        "data/processed/cleaned_logs.csv",
        index=False
    )

    print("Preprocessing completed!")
    print("Clean records:", len(df))


if __name__ == "__main__":
    preprocess_logs()