# Leap Year Checker API

Check if a year is a leap year.

## Endpoint

### GET `/check`

**Parameters:**
- `year` (required): Year to check

**Example Request:**
```
http://localhost:3016/check?year=2024
```

**Example Response:**
```json
{
  "year": 2024,
  "isLeapYear": true
}
```
