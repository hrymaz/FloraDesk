# 🌿 FloraDesk

### Plant Inventory Management Dashboard

FloraDesk is a lightweight and responsive plant inventory management dashboard built with **HTML, CSS, and Vanilla JavaScript**. It provides an organized interface for managing plant stock, monitoring inventory statistics, searching and filtering plants, and checking weather conditions in Moroccan cities.

---

## 📸 Dashboard Preview

![FloraDesk Dashboard](./floradesk-dashboard-screenshot.svg)

## ✨ Features

- Dashboard KPIs for total plants, total quantity, and stock value.
- Initial inventory loaded dynamically from `plants.json`.
- Add, edit, and delete plant cards.
- Search by common name or scientific name.
- Filter plants by category.
- Sort plants by name, price, and quantity.
- Stock indicators for available, critical, and out-of-stock plants.
- Weather lookup using Open-Meteo Geocoding and Forecast APIs.
- Responsive layout for desktop, tablet, and mobile devices.

## 🛠️ Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- JSON
- Fetch API
- Open-Meteo API
- Git & GitHub

## 🚀 Run Locally

The application requires a local HTTP server because it uses `fetch()` to load `plants.json` and JavaScript ES modules.

### Start the server

```bash
python3 -m http.server 8000
```

### Open the application

```text
http://localhost:8000/index.html#dashboard
```

**Note:** An internet connection is required for the weather functionality. The inventory interface works locally after its initial data has loaded.

## 📁 Project Structure

```text
FloraDesk/
├── index.html
├── plants.json
├── CSS/
│   └── style.css
├── JS/
│   ├── dashboard.js
│   ├── delete.js
│   ├── edit.js
│   ├── script.js
│   ├── searchPlant.js
│   ├── toggle.js
│   ├── validation.js
│   └── weather.js
└── floradesk-dashboard-screenshot.svg
```

---

# 🧪 Project Testing Report

<text>**Test date:** December 4, 2026</text>

**Testing approach:** Source-code review and inspection of the HTML structure, JavaScript modules, CSS responsive rules, and inventory dataset.

### 1. Test Summary

<text color="success" weight="semibold">9 checks passed or passed in code review</text>

<text color="danger" weight="semibold">6 improvement findings identified</text>

| Test Area | Result |
|---|---|
| HTML structure and required IDs | ✅ PASS |
| Local asset references | ✅ PASS |
| Form validation | ✅ PASS |
| Add plant flow | ✅ PASS — Code Review |
| Search and category filtering | ✅ PASS — Code Review |
| Sorting functionality | ✅ PASS — Code Review |
| Delete functionality | ✅ PASS — Code Review |
| Weather empty-input validation | ✅ PASS — Code Review |
| Responsive layout | ✅ PASS |
| Direct `file://` launch | ⚠️ ATTENTION |

### 2. Detailed Test Results

**HTML Structure — PASS**

Required elements and IDs are present, including dashboard, inventory, form, search, filters, sorting, and weather sections.

**Local Assets — PASS**

Stylesheets, JavaScript modules, and the `plants.json` file use the expected relative paths.

**Form Validation — PASS**

The validation logic rejects:
- Empty plant names.
- Non-numeric values.
- Negative quantities.
- Negative prices.

**Add Plant — PASS (Code Review)**

The form creates a new plant card and refreshes dashboard statistics.

**Search and Filtering — PASS (Code Review)**

Search supports common and scientific names. Category filtering is implemented for the inventory categories.

**Sorting — PASS (Code Review)**

Ascending and descending sorting options are implemented for:
- Plant names.
- Prices.
- Quantities.

**Delete — PASS (Code Review)**

A confirmation is requested before deleting a plant and updating dashboard statistics.

**Weather Validation — PASS (Code Review)**

Empty city input displays a validation message.

**Responsive Layout — PASS**

- At `900px`, KPI and inventory layouts adapt to smaller screens.
- At `600px`, interface controls are stacked vertically.

**Direct File Launch — ATTENTION**

Opening the project using `file://` may prevent `fetch()` and JavaScript modules from working correctly. A local HTTP server is required.

### 3. Initial Inventory Data

The reviewed dataset contains 120 plants.

| Dashboard Metric | Expected Value |
|---|---:|
| Total Plants | 120 |
| Total Quantity | 3,385 |
| Stock Value | 438,979 DH |

These are expected initial values when the complete inventory loads successfully.

### 4. Findings and Recommended Fixes

The following issues were identified during the review and remain pending improvements.

| # | Finding | Recommended Improvement |
|---|---|---|
| 01 | Plant heading does not update after editing | Refresh the card heading after saving |
| 02 | Edit action does not automatically reveal the form | Open the form when editing starts |
| 03 | Unknown weather cities may produce an undefined result | Handle missing API results and display an error |
| 04 | Only 50 of 120 plants are initially displayed | Implement pagination or show an inventory count |
| 05 | Add-form categories differ from inventory categories | Synchronize all category options |
| 06 | An unused delete handler exists | Remove duplicated deletion logic |

### 5. Testing Limitations

- Most functionality checks were performed through code review.
- A complete automated browser testing suite was not executed.
- Weather API behavior for unknown cities still needs additional verification.
- The report does not claim that the six identified findings have been fixed.

### 6. Conclusion

The FloraDesk project has a functional inventory-management foundation, organized JavaScript modules, responsive styling, and integrated weather functionality.

The code review confirmed that the main application structure and core features are implemented. The identified findings provide a clear roadmap for further improvements.

---

## 👨‍💻 Author

**Mohamed Hrymaz**

Aspiring Full Stack Developer  
Student at YouCode — UM6P

[GitHub Profile](https://github.com/hrymaz)

---

*Built with 🌱 using HTML, CSS, and Vanilla JavaScript.*