
from pathlib import Path
from urllib.parse import urlparse

import pandas as pd


PROJECT_ROOT = Path(__file__).resolve().parent.parent
INPUT_FILE = PROJECT_ROOT / "data" / "sample_content.csv"
OUTPUT_FILE = PROJECT_ROOT / "data" / "content_quality_report.csv"

REQUIRED_COLUMNS = [
    "id",
    "title",
    "category",
    "description",
    "owner",
    "status",
    "image_alt",
    "url",
]


def validate_content(df):
    """Validate content records and return a DataFrame with QA results."""

    missing_columns = [
        column for column in REQUIRED_COLUMNS
        if column not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Missing required columns: {', '.join(missing_columns)}"
        )

    result = df.copy()
    all_issues = []

    for _, row in result.iterrows():
        issues = []

        for field in ["title", "description", "image_alt", "url"]:
            value = row[field]

            if pd.isna(value) or str(value).strip() == "":
                issues.append(f"Missing {field.replace('_', ' ')}")

        url = row["url"]

        if pd.notna(url) and str(url).strip():
            parsed_url = urlparse(str(url).strip())

            if (
                parsed_url.scheme not in ["http", "https"]
                or not parsed_url.netloc
            ):
                issues.append("Invalid URL format")

        all_issues.append(issues)

    result["qa_issues"] = [
        "; ".join(issues) if issues else "None"
        for issues in all_issues
    ]

    result["qa_status"] = [
        "Needs Review" if issues else "Passed"
        for issues in all_issues
    ]

    # Check duplicate content IDs
    duplicate_ids = result["id"].duplicated(keep=False)

    for index in result.index[duplicate_ids]:
        existing = result.at[index, "qa_issues"]

        duplicate_issue = "Duplicate content ID"

        if existing == "None":
            result.at[index, "qa_issues"] = duplicate_issue
        else:
            result.at[index, "qa_issues"] = (
                existing + "; " + duplicate_issue
            )

        result.at[index, "qa_status"] = "Needs Review"

    return result


def main():
    print("Starting content quality validation...")

    if not INPUT_FILE.exists():
        raise FileNotFoundError(
            f"Input CSV not found: {INPUT_FILE}"
        )

    df = pd.read_csv(INPUT_FILE)

    report = validate_content(df)

    report.to_csv(OUTPUT_FILE, index=False)

    total_records = len(report)
    passed_records = (report["qa_status"] == "Passed").sum()
    review_records = (report["qa_status"] == "Needs Review").sum()

    print("\nCONTENT QUALITY REPORT")
    print("----------------------")
    print(f"Total records: {total_records}")
    print(f"Passed: {passed_records}")
    print(f"Needs review: {review_records}")

    print("\nIndividual record results:")

    for _, row in report.iterrows():
        print(f"\n{row['title']}")
        print(f"Status: {row['qa_status']}")
        print(f"Issues: {row['qa_issues']}")

    print(f"\nReport saved to: {OUTPUT_FILE}")


if __name__ == "__main__":
    main()