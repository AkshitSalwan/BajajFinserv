# BajajFinserv BFHL API - Postman Test Guide

## Base URL
```
https://bajaj-finserv-one-pi.vercel.app
```

---

## 1. HEALTH CHECK ENDPOINT

### Request
- **Method:** GET
- **URL:** `{{base_url}}/health`
- **Headers:** None
- **Body:** None

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in"
}
```

---

## 2. FIBONACCI OPERATION

### Test 1: Valid Request (n=5)
- **Method:** POST
- **URL:** `{{base_url}}/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "fibonacci": 5
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3]
}
```

---

### Test 2: Edge Case (n=0)
- **Body:**
```json
{
  "fibonacci": 0
}
```

### Expected Response
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": []
}
```

---

### Test 3: Valid Large Number (n=10)
- **Body:**
```json
{
  "fibonacci": 10
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
}
```

---

### Test 4: Invalid (Negative Number)
- **Body:**
```json
{
  "fibonacci": -5
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "fibonacci value must be a non-negative integer"
}
```

---

### Test 5: Invalid (Exceeds Limit)
- **Body:**
```json
{
  "fibonacci": 101
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "fibonacci value must not exceed 100"
}
```

---

## 3. PRIME NUMBERS OPERATION

### Test 1: Valid Request (1-10)
- **Method:** POST
- **URL:** `{{base_url}}/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": [2, 3, 5, 7]
}
```

---

### Test 2: Large Numbers (97-101)
- **Body:**
```json
{
  "prime": [97, 98, 99, 100, 101]
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": [97, 101]
}
```

---

### Test 3: Invalid (Empty Array)
- **Body:**
```json
{
  "prime": []
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "prime array cannot be empty"
}
```

---

### Test 4: Invalid (Contains Negative)
- **Body:**
```json
{
  "prime": [-1, 2, 3]
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "all values in prime array must be positive integers"
}
```

---

## 4. LCM OPERATION

### Test 1: Valid Request (4, 6, 8)
- **Method:** POST
- **URL:** `{{base_url}}/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "lcm": [4, 6, 8]
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": 24
}
```

---

### Test 2: Valid Request (12, 18)
- **Body:**
```json
{
  "lcm": [12, 18]
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": 36
}
```

---

### Test 3: Invalid (Empty Array)
- **Body:**
```json
{
  "lcm": []
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "lcm array cannot be empty"
}
```

---

### Test 4: Invalid (Contains Zero)
- **Body:**
```json
{
  "lcm": [0, 2, 3]
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "all values in lcm array must be positive integers"
}
```

---

## 5. HCF OPERATION

### Test 1: Valid Request (12, 18, 24)
- **Method:** POST
- **URL:** `{{base_url}}/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "hcf": [12, 18, 24]
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": 6
}
```

---

### Test 2: Valid Request (100, 50, 25)
- **Body:**
```json
{
  "hcf": [100, 50, 25]
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": 25
}
```

---

### Test 3: Invalid (Empty Array)
- **Body:**
```json
{
  "hcf": []
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "hcf array cannot be empty"
}
```

---

### Test 4: Invalid (Contains Negative)
- **Body:**
```json
{
  "hcf": [-5, 10, 15]
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "all values in hcf array must be positive integers"
}
```

---

## 6. AI OPERATION

### Test 1: Capital Question
- **Method:** POST
- **URL:** `{{base_url}}/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "ai": "What is the capital of France?"
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": "paris"
}
```

---

### Test 2: Math Question
- **Body:**
```json
{
  "ai": "What is 2 plus 2?"
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": "four"
}
```

---

### Test 3: Yes/No Question
- **Body:**
```json
{
  "ai": "Is Python a programming language?"
}
```

### Expected Response (200 OK)
```json
{
  "is_success": true,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "data": "yes"
}
```

---

### Test 4: Invalid (Empty String)
- **Body:**
```json
{
  "ai": ""
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "ai string cannot be empty"
}
```

---

## 7. ERROR HANDLING TESTS

### Test 1: Multiple Keys
- **Method:** POST
- **URL:** `{{base_url}}/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "fibonacci": 5,
  "prime": [1, 2, 3]
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "Request body must contain exactly one key"
}
```

---

### Test 2: No Keys
- **Body:**
```json
{}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "Request body must contain exactly one key"
}
```

---

### Test 3: Invalid Operation Key
- **Body:**
```json
{
  "invalid": 5
}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "Invalid operation"
}
```

---

### Test 4: Invalid JSON
- **Body:**
```
{malformed json}
```

### Expected Response (400 Bad Request)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "Invalid JSON in request body"
}
```

---

### Test 5: Unknown Endpoint
- **Method:** GET
- **URL:** `{{base_url}}/unknown`
- **Headers:** None
- **Body:** None

### Expected Response (404 Not Found)
```json
{
  "is_success": false,
  "official_email": "akshit1684.be23@chitkara.edu.in",
  "error": "Endpoint not found"
}
```

---

## POSTMAN SETUP STEPS

1. **Import Collection**
   - File: `postman_collection.json`
   - Click Import → Upload Files

2. **Set Environment Variable**
   - Go to Collections → Variables
   - Set `base_url = https://bajaj-finserv-one-pi.vercel.app`

3. **Run Tests**
   - Click any request → Send
   - Or Run collection (right-click on collection name)

4. **View Results**
   - Test results in Tests tab
   - ✅ = Passed
   - ❌ = Failed

---

**Total Test Cases: 30+**
**Coverage: All endpoints, success cases, error cases, edge cases**
