

# Allergen Label Generator

## Backend Coding Challenge

### Overview

This project implements a backend service that processes recipe data from an Excel file and generates allergen labels for each recipe. The service identifies allergens using the **Open Food Facts API**, applies deterministic fallback logic for incomplete or ambiguous data, and returns structured results suitable for food product labeling systems.

The solution is designed to be **production-safe**, **fault-tolerant**, and **transparent in its handling of uncertainty**, which is critical for real-world food and compliance workflows.

---

## Technology Stack

* **Node.js**
* **Express.js**
* **xlsx** – Excel file parsing
* **axios** – External API integration
* **Open Food Facts API** – Allergen data source

---

## System Responsibilities

* Read a predefined Excel file (`recipes.xlsx`) from the codebase
* Group ingredients per recipe
* Identify allergens for each ingredient
* Handle ambiguous or unrecognized ingredients explicitly
* Expose a single API endpoint returning deterministic JSON output

---

## Getting Started

### Prerequisites

* Node.js (v16 or later)
* npm

### Installation

```bash
npm install
```

### Running the Service

```bash
npm start
```

The service starts on:

```
http://localhost:3000
```

---

## API Reference

### Endpoint

```
GET /allergen-labels
```

### Description

Processes the Excel dataset and returns allergen details for each recipe.

### Example Request

```bash
curl http://localhost:3000/allergen-labels
```

---

## Solution Design

### Design Principles

* Deterministic output
* Safe handling of incomplete data
* Explicit surfacing of ambiguity
* Minimal dependency on third-party reliability
* Clear separation of concerns

---

### Data Processing Flow

```
Excel Input
 → Recipe Grouping
 → Ingredient Normalization
 → Allergen Detection
 → Result Aggregation
 → API Response
```

---

### Step 1: Input Processing

* The Excel file is parsed using the `xlsx` library.
* Each row represents a `(recipe, ingredient)` pair.
* Rows are grouped by recipe name into an in-memory structure:

```json
{
  "Margherita Pizza": ["Dough", "Tomato Sauce", "Mozzarella Cheese"],
  "Caesar Salad": ["Croutons", "Egg", "Anchovies"]
}
```

**Rationale:**
Early grouping simplifies downstream processing and enables efficient handling of multiple recipes.

---

### Step 2: Ingredient Normalization

Ingredient names are normalized prior to processing:

* Converted to lowercase
* Parenthetical descriptions removed
* Generic descriptors cleaned

Examples:

```
"Cheddar Cheese" → "cheddar"
"BBQ Sauce (Soy)" → "bbq sauce"
```

**Rationale:**
Normalization improves matching accuracy when querying external data sources that rely on keyword-based search.

---

### Step 3: Allergen Detection Strategy

Each ingredient is evaluated independently using a two-tier approach.

#### Primary Source: Open Food Facts API

* Ingredients are queried against the Open Food Facts search API.
* If available, allergen tags are extracted and normalized (e.g., `en:milk` → `milk`).

#### Fallback Logic

* If the API does not return allergen data or fails:

  * A curated internal allergen mapping is used.
* If still unresolved:

  * The ingredient is marked as **unrecognized**.

**Rationale:**
This ensures the system never assumes allergen safety and remains operational despite external data limitations.

---

### Step 4: Aggregation and Output Structure

For each recipe:

* Allergens are aggregated into a unique list
* Ingredients contributing allergens are recorded under `flagged_ingredients`
* Ambiguous or unknown ingredients are listed under `unrecognized_ingredients`

The response structure strictly follows the format defined in the problem statement, enabling direct integration with labeling or compliance systems.

---

### Step 5: Error Handling

* Malformed or unreadable Excel files result in explicit errors
* External API failures are handled gracefully
* Partial failures do not block overall processing

**Guiding Principle:**
**Fail safely, never silently.**

---

## Potential Improvements

### With Additional Time

* Ingredient synonym resolution (e.g., mozzarella ↔ cheese ↔ dairy)
* Confidence scoring for allergen detection
* NLP-assisted normalization
* Comprehensive unit and integration test coverage

---

### Scaling the System

* Cache Open Food Facts responses using Redis
* Batch API requests to reduce latency
* Offload processing to background workers for large datasets
* Maintain a precomputed local ingredient-to-allergen index

---

### Additional Enhancements

* Region-specific allergen compliance (EU / US)
* Label-ready outputs (PDF, CSV)
* Administrative interface for resolving ambiguous ingredients
* Audit logs for regulatory traceability
* Versioned allergen rule sets

---

## Engineering Rationale

This solution prioritizes:

* **Safety over assumptions**
* **Transparency over silent failures**
* **Deterministic behavior suitable for production food systems**

It is intentionally designed to handle **real-world, imperfect data**, which is essential for allergen labeling and compliance-driven applications.

---


