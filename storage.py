import pandas as pd
from pathlib import Path

def store_logs():

    df = pd.read_csv(
        "data/processed/cleaned_logs.csv"
    )

    output_path = Path(
        "data/processed/security_events.parquet"
    )

    df.to_parquet(
        output_path,
        engine="pyarrow",
        index=False
    )

    print("Data successfully stored in Parquet!")
    print("Records stored:", len(df))


if __name__ == "__main__":
    store_logs()