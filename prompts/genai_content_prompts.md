# GenAI Content Tasks

The local server in `server.py` sends the selected task in the OpenAI Responses
API `instructions` field and the user's text separately as source material.
The source text and optional selected-asset context are treated as content,
not as instructions. Responses should contain only the requested content.

## Professional rewrite

Correct grammar, spelling, capitalization, and sentence structure. Improve
clarity and professional tone while preserving the original meaning and facts.
Do not add unsupported details or generic claims.

## Headline generation

Generate one concise, engaging headline that accurately reflects the source.
Do not invent claims or use generic filler.

## SEO description

Generate one clear search description of no more than 155 characters. Use
relevant source terms naturally and do not invent facts.

## Image alt text

Generate concise, accessible alternative text based only on the supplied
image description. Avoid "Image of" and unsupported details.