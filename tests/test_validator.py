
import pandas as pd

from python.content_validator import validate_content


def test_missing_metadata():
    data = pd.DataFrame([
        {
            "id": "GTM001",
            "title": "Test Content",
            "category": "Marketing",
            "description": "",
            "owner": "Marketing Team",
            "status": "Draft",
            "image_alt": "",
            "url": ""
        }
    ])

    result = validate_content(data)

    assert result.iloc[0]["qa_status"] == "Needs Review"
    assert "Missing description" in result.iloc[0]["qa_issues"]
    assert "Missing image alt" in result.iloc[0]["qa_issues"]
    assert "Missing url" in result.iloc[0]["qa_issues"]


def test_valid_content():
    data = pd.DataFrame([
        {
            "id": "GTM002",
            "title": "Valid Test Content",
            "category": "Research",
            "description": "A complete description",
            "owner": "Research Team",
            "status": "Published",
            "image_alt": "Research report illustration",
            "url": "https://example.com/report"
        }
    ])

    result = validate_content(data)

    assert result.iloc[0]["qa_status"] == "Passed"
    assert result.iloc[0]["qa_issues"] == "None"