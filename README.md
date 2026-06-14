# Interactive Student Enrollment Form using JPDB

> A simple web-based student enrollment form that stores, retrieves, and updates student records using JsonPowerDB.

[![Project](https://img.shields.io/badge/Project-Micro%20Project-blue.svg)](https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form)
[![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20Bootstrap-green.svg)](#technologies-used)
[![Database](https://img.shields.io/badge/Database-JsonPowerDB-orange.svg)](https://login2explore.com/jpdb/docs.html)
[![Status](https://img.shields.io/badge/Status-Completed-brightgreen.svg)](#project-status)

This project is an interactive Student Enrollment Form built with HTML, CSS, JavaScript, Bootstrap, jQuery, and JsonPowerDB. It demonstrates how to use `Roll-No` as a primary key to check whether a student record already exists, then either save a new record or update an existing one.

The form follows the required micro project workflow: on page load only the primary key field is enabled, all other fields and buttons are disabled, and the cursor stays in the Roll-No field. When the user enters a Roll-No, the form checks JsonPowerDB with `GET_BY_KEY` and automatically switches to Save mode or Update mode.

## Table of Contents

- [Description](#description)
- [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Technologies Used](#technologies-used)
- [Database Details](#database-details)
- [Scope of Functionalities](#scope-of-functionalities)
- [Installation](#installation)
- [Usage Example](#usage-example)
- [Development Setup](#development-setup)
- [Illustrations](#illustrations)
- [Project Status](#project-status)
- [Release History](#release-history)
- [Meta](#meta)
- [Contributing](#contributing)
- [Sources](#sources)

## Description

The Student Enrollment Form stores student details in the `STUDENT-TABLE` relation of the `SCHOOL-DB` database. The primary key is `Roll-No`, so every student can be uniquely identified by roll number.

If the entered Roll-No is not found in JsonPowerDB, the form enables the remaining fields and allows the user to save a new student record. If the Roll-No already exists, the form fetches the student data, displays it, disables Roll-No, and allows the other fields to be edited and updated.

## Benefits of using JsonPowerDB

- Simple REST API based database operations.
- Easy integration with frontend JavaScript.
- No complex backend server setup required for this micro project.
- Fast key-based data retrieval using indexed fields.
- Supports common database actions such as `GET_BY_KEY`, `PUT`, and `UPDATE`.
- Useful for small web projects, prototypes, academic assignments, and form-based applications.
- Stores data in JSON format, which works naturally with JavaScript.

## Technologies Used

- HTML
- CSS
- JavaScript
- Bootstrap
- jQuery
- JsonPowerDB / JPDB

## Database Details

- Database Name: `SCHOOL-DB`
- Relation/Table Name: `STUDENT-TABLE`
- Primary Key: `Roll-No`

## Scope of Functionalities

- Empty form on page load.
- Cursor placed automatically in the Roll-No field.
- Only Roll-No enabled initially.
- Full-Name, Class, Birth-Date, Address, and Enrollment-Date disabled initially.
- Save, Update, and Reset buttons disabled initially.
- Checks existing records using `GET_BY_KEY`.
- Enables Save and Reset for new Roll-No.
- Fetches and displays existing student data for existing Roll-No.
- Disables Roll-No during update.
- Saves new student records using `PUT`.
- Updates existing student records using `UPDATE`.
- Validates that no input field is empty.
- Resets the form to the initial state after Save, Update, or Reset.

## Installation

No package installation is required. This is a static frontend project.

OS X and Linux:

```bash
git clone https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form.git
cd login2Xplore_Jsdb_Student_Form
open index.html
```

Windows:

```bash
git clone https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form.git
cd login2Xplore_Jsdb_Student_Form
start index.html
```

Before running, open `script.js` and confirm your JPDB connection token:

```javascript
const connToken = "YOUR_CONNECTION_TOKEN";
```

Replace `YOUR_CONNECTION_TOKEN` with your JsonPowerDB connection token if needed.

## Usage Example

### New Student Entry

1. Open `index.html` in a browser.
2. Enter a new Roll-No, for example:

```text
Roll-No: 101
```

3. Move out of the Roll-No field.
4. If the Roll-No does not exist, the form enables Save and Reset.
5. Enter student data:

```text
Full-Name: Aarav Sharma
Class: 10
Birth-Date: 2010-04-12
Address: Pune, Maharashtra
Enrollment-Date: 2026-06-14
```

6. Click Save.

### Existing Student Update

1. Enter an existing Roll-No, for example:

```text
Roll-No: 101
```

2. Move out of the Roll-No field.
3. Existing data is displayed in the form.
4. Roll-No becomes disabled.
5. Edit details, for example:

```text
Full-Name: Aarav S. Sharma
Class: 11
Address: Mumbai, Maharashtra
```

6. Click Update.

Example record stored in JsonPowerDB:

```json
{
  "Roll-No": "101",
  "Full-Name": "Aarav Sharma",
  "Class": "10",
  "Birth-Date": "2010-04-12",
  "Address": "Pune, Maharashtra",
  "Enrollment-Date": "2026-06-14"
}
```

## Development Setup

This project does not require a build tool or dependency installation.

Recommended local checks:

```bash
node --check script.js
```

Manual testing checklist:

- Open `index.html`.
- Confirm only Roll-No is enabled on page load.
- Enter a new Roll-No and confirm Save and Reset become enabled.
- Save a complete student record.
- Enter the same Roll-No again and confirm Update and Reset become enabled.
- Edit any field except Roll-No.
- Click Update and verify the record changes in JsonPowerDB.
- Click Reset and confirm the form returns to the initial state.

## Illustrations

Add project screenshots here:

- Initial form state
- New student Save mode
- Existing student Update mode
- JsonPowerDB record after Save
- JsonPowerDB record after Update

## Project Status

Completed for micro project submission.

Current implementation supports:

- `GET_BY_KEY`
- `PUT`
- `UPDATE`
- Form validation
- Save mode
- Update mode
- Reset behavior

## Release History

- 1.0.0
  - First complete GitHub release of the JsonPowerDB Student Enrollment Form.
  - Added JPDB integration using `GET_BY_KEY`, `PUT`, and `UPDATE`.
  - Added required form behavior for Save, Update, and Reset.
  - Added simple Bootstrap-based UI.

- 0.2.0
  - Improved button state handling.
  - Added global JPDB record number storage for update.
  - Added safer JPDB response handling.

- 0.1.0
  - Created initial HTML, CSS, JavaScript, and README files.
  - Added basic Student Enrollment Form layout.

## Meta

Pruthviraj - GitHub: [Pruthvi226](https://github.com/Pruthvi226)

Project Repository: [login2Xplore_Jsdb_Student_Form](https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form)

Distributed for academic micro project learning and demonstration purposes.

## Contributing

1. Fork the project: `https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form/fork`
2. Create your feature branch:

```bash
git checkout -b feature/student-form-improvement
```

3. Commit your changes:

```bash
git commit -m "Add student form improvement"
```

4. Push to the branch:

```bash
git push origin feature/student-form-improvement
```

5. Create a new Pull Request.

## Sources

- JsonPowerDB Documentation: [https://login2explore.com/jpdb/docs.html](https://login2explore.com/jpdb/docs.html)
- README template reference: [https://github.com/dbader/readme-template](https://github.com/dbader/readme-template)
- Project repository: [https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form](https://github.com/Pruthvi226/login2Xplore_Jsdb_Student_Form)

## Other Information

Do not publish a real JPDB connection token in a public repository unless the token is intended for demonstration only. For production projects, keep tokens private and move database operations behind a backend service.
