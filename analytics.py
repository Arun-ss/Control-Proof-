import duckdb

con = duckdb.connect(
    "data/processed/controlproof.db"
)

# Load Parquet dataset
con.execute("""
CREATE OR REPLACE VIEW security_logs AS
SELECT *
FROM read_parquet(
    'data/processed/security_events.parquet'
)
""")

# 1. Total security events
total = con.execute("""
SELECT COUNT(*)
FROM security_logs
""").fetchone()

print("Total Events:", total[0])


# 2. Events by category
category = con.execute("""
SELECT
    event_category,
    COUNT(*) AS total_events
FROM security_logs
GROUP BY event_category
ORDER BY total_events DESC
""").df()

print("\nEvents by Category:")
print(category)


# 3. Events by source
sources = con.execute("""
SELECT
    source,
    COUNT(*) AS total_events
FROM security_logs
GROUP BY source
""").df()

print("\nEvents by Source:")
print(sources)


# 4. High severity events
high_severity = con.execute("""
SELECT *
FROM security_logs
WHERE rule_level >= 12
""").df()

print("\nHigh Severity Events:")
print(high_severity.head(10))


# Export analytical results
category.to_csv(
    "data/reports/event_summary.csv",
    index=False
)

print("\nAnalytics completed!")