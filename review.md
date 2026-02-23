### Code Review: Janvi

Janvi, your project demonstrates a high level of comfort with asynchronous JavaScript and DOM manipulation. Your UI is clean, bold, and user-friendly. However, this version of your submission is a "work-in-progress" from a logical standpoint. While your frontend functions well, your Java backend contains a critical crash-risk, and your dashboard lacks some standard professional refinements.

---

#### 1. Currency Converter (Web Module)

**Status: Functional, but UI-Brittle.**

* **Math Accuracy:** Your cross-multiplication logic `(allDetails[val2] / allDetails[val1])` is excellent. It ensures that the conversion remains accurate even when the user isn't using the base currency (USD).
* **The Result Duplication Bug:** Inside your `conversion()` function, you create a new `<h3>` element and append it to the parent every time the user clicks "Convert."
* **The Issue:** If a user clicks the button multiple times, the UI fills up with a long list of previous results.
* **The Fix:** Instead of creating a new element every time, define one result container in your HTML and simply update its `.textContent` in JavaScript.


* **API Key Management:** Ensure you move your API key out of the `fetch` string into a variable or a config file before moving to production.

#### 2. Student Ranking Dashboard (Web Module)

**Status: Robust logic with "UX Friction."**

* **Logic Safety:** You correctly used `tabley.innerHTML` to reset the table headers before re-rendering. This prevents the "doubling" bug where the list repeats itself every time you sort or search.
* **The Case-Sensitivity Bug:** Your search uses `.includes(searchy)`. If a student is named "Janvi" and I search "janvi", it will return zero results.
* **The Fix:** Chain `.toLowerCase()` to both the student name and the search input. This is a non-negotiable requirement for professional search bars.


* **Data Types:** You are currently storing marks as strings. While JavaScript's type coercion allows `b.marks - a.marks` to work, it is safer to store them as numbers using `Number(marks.value)` to avoid unexpected behavior with non-numeric inputs.

#### 3. Weather Analysis Engine (Java Module)

**Status: Initial Version (Strong Filtering / Critical Crash Risk).**

* **Rule Implementation:** You correctly identified the business rules for skipping corrupt data. Using `continue` for "N/A", "MISSING", or negative humidity shows you understood the data integrity requirements.
* **The "Humidity Trap":** You have a critical logical error in your first `if` statement: `if(... || Integer.parseInt(values[3]) < 0 )`.
* **The Issue:** You are attempting to parse the humidity into an integer *before* checking if it is a valid number. If the humidity is "Thirty" or "N/A", this line will throw a `NumberFormatException` and **crash the program immediately**, long before it ever reaches your `try-catch` block.


* **Missing Analytics:** This version is missing the Hottest Day tracker and the Average Temperature calculation for the target city.
* **Naming Convention:** The class is named `csvTrial`. In Java, classes must always start with a capital letter (`CsvTrial`) to follow standard naming conventions.

---

**Next Steps for Janvi:**

1. **Frontend:** Add `.toLowerCase()` to your search filter and stop the result duplication in the Converter by updating a single element.
2. **Backend:** Move your `Integer.parseInt()` calls inside the `try-catch` block to make the engine crash-proof.
3. **Architecture:** Instead of just printing the lines in Java, create a `WeatherRecord` class to store the data as objects.

You have a very strong foundation in the "how" of coding; focusing on these "what-if" edge cases will move your work to a professional standard.

judged you based on the version of commit on submission day only.