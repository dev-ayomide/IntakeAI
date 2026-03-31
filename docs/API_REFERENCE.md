# API Reference

## Endpoints

### POST /api/intake
Create a new lead and start the qualification process.

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "serviceInterest": "I need help with marketing strategy",
  "budget": "$2,000-$5,000"
}
```

**Response:**
```json
{
  "leadId": "uuid",
  "message": "Lead created successfully"
}
```

---

### GET /api/intake
Get all leads or a specific lead with messages.

**Query Parameters:**
- `id` (optional): Lead UUID

**Response (all leads):**
```json
{
  "leads": [
    {
      "id": "uuid",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "service_interest": "Marketing help",
      "budget": "$2,000-$5,000",
      "status": "new",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**Response (single lead with messages):**
```json
{
  "lead": {
    "id": "uuid",
    "name": "Jane Smith",
    ...
  },
  "messages": [
    {
      "id": "uuid",
      "lead_id": "uuid",
      "role": "assistant",
      "content": "Hi! Thanks for reaching out...",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### POST /api/chat
Send a message and get an AI response.

**Request Body:**
```json
{
  "leadId": "uuid",
  "message": "I need help with social media marketing"
}
```

**Response:**
```json
{
  "reply": "Great! What's your timeline for getting started?"
}
```

**Side Effects:**
- Saves user message to database
- Fetches conversation history
- Calls AI API (Claude or Grok)
- Saves AI response to database
- If qualification decision detected:
  - Updates lead status
  - Sends qualification email

---

## Database Schema

### leads table
```sql
id              uuid (primary key)
name            text
email           text
service_interest text
budget          text (optional)
status          text (new | qualified | not_fit | booked)
created_at      timestamptz
```

### messages table
```sql
id          uuid (primary key)
lead_id     uuid (foreign key → leads.id)
role        text (user | assistant)
content     text
created_at  timestamptz
```

---

## Email Functions

### sendQualifiedEmail(name, email, calLink)
Sends a booking link to qualified leads.

### sendNotFitEmail(name, email, reason)
Sends a polite decline to non-fit leads.

---

## AI Decision Format

The AI is instructed to append a decision to its final message:

```
[DECISION: {"qualified": true, "reason": "good budget and clear timeline"}]
```

or

```
[DECISION: {"qualified": false, "reason": "budget too low"}]
```

The API route parses this, updates the lead status, sends the appropriate email, and removes the decision block before showing the message to the user.

---

## Status Flow

```
new → qualified → booked
  ↘ not_fit
```

- **new**: Just submitted the form
- **qualified**: AI determined they're a good fit, booking email sent
- **not_fit**: AI determined they're not a fit, polite decline sent
- **booked**: They booked a call (manual update for now)
