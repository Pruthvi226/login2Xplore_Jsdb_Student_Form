const jpdbBaseURL = "http://api.login2explore.com:5577";
const jpdbIRL = "/api/irl";
const jpdbIML = "/api/iml";
const dbName = "SCHOOL-DB";
const relationName = "STUDENT-TABLE";
const connToken = "YOUR_CONNECTION_TOKEN";

let jpdbRecordNo = null;

$(document).ready(function () {
  $("#studentForm").on("submit", function (event) {
    event.preventDefault();
  });

  resetForm();
});

function resetForm() {
  $("#studentForm")[0].reset();
  jpdbRecordNo = null;

  $("#rollNo").prop("disabled", false);
  setStudentFieldsDisabled(true);
  setButtonStates(false, false, false);

  setTimeout(function () {
    $("#rollNo").focus();
  }, 0);
}

function validateAndGetFormData() {
  const rollNo = $("#rollNo").val().trim();
  const fullName = $("#fullName").val().trim();
  const className = $("#className").val().trim();
  const birthDate = $("#birthDate").val().trim();
  const address = $("#address").val().trim();
  const enrollmentDate = $("#enrollmentDate").val().trim();

  if (rollNo === "") {
    alert("Roll-No is required.");
    $("#rollNo").focus();
    return "";
  }

  if (fullName === "") {
    alert("Full-Name is required.");
    $("#fullName").focus();
    return "";
  }

  if (className === "") {
    alert("Class is required.");
    $("#className").focus();
    return "";
  }

  if (birthDate === "") {
    alert("Birth-Date is required.");
    $("#birthDate").focus();
    return "";
  }

  if (address === "") {
    alert("Address is required.");
    $("#address").focus();
    return "";
  }

  if (enrollmentDate === "") {
    alert("Enrollment-Date is required.");
    $("#enrollmentDate").focus();
    return "";
  }

  return JSON.stringify({
    "Roll-No": rollNo,
    "Full-Name": fullName,
    Class: className,
    "Birth-Date": birthDate,
    Address: address,
    "Enrollment-Date": enrollmentDate,
  });
}

function getRollNoAsJsonObj() {
  return JSON.stringify({
    "Roll-No": $("#rollNo").val().trim(),
  });
}

function getStudent() {
  const rollNo = $("#rollNo").val().trim();

  if (rollNo === "") {
    resetForm();
    return;
  }

  if (!isConnectionTokenReady()) {
    alert("Please replace YOUR_CONNECTION_TOKEN in script.js with your JPDB connection token.");
    resetForm();
    return;
  }

  const rollNoJsonObj = getRollNoAsJsonObj();
  const getRequest = buildGetByKeyRequest(
    connToken,
    dbName,
    relationName,
    rollNoJsonObj
  );
  const result = executeJpdbCommand(getRequest, jpdbIRL);

  if (isJpdbSuccess(result)) {
    if (!fillData(result)) {
      return;
    }

    enableUpdateMode();
    return;
  }

  if (isJpdbDataNotFound(result)) {
    enableSaveMode();
    return;
  }

  alert(getJpdbErrorMessage(result, "Unable to check Roll-No in JPDB."));
  resetForm();
}

function saveStudent() {
  if (!isConnectionTokenReady()) {
    alert("Please replace YOUR_CONNECTION_TOKEN in script.js with your JPDB connection token.");
    resetForm();
    return;
  }

  const formData = validateAndGetFormData();

  if (formData === "") {
    return;
  }

  const putRequest = buildPutRequest(connToken, formData, dbName, relationName);
  const result = executeJpdbCommand(putRequest, jpdbIML);

  if (isJpdbSuccess(result)) {
    alert("Student record saved successfully.");
    resetForm();
    return;
  }

  alert(getJpdbErrorMessage(result, "Unable to save student record."));
}

function updateStudent() {
  changeData();
}

function fillData(result) {
  const data = parseJpdbData(result);

  if (!data || !data.record) {
    alert("Student record was found, but the response could not be read.");
    resetForm();
    return false;
  }

  jpdbRecordNo = data.rec_no;
  const record = data.record;

  $("#rollNo").val(record["Roll-No"] ?? "");
  $("#fullName").val(record["Full-Name"] ?? "");
  $("#className").val(record.Class ?? "");
  $("#birthDate").val(record["Birth-Date"] ?? "");
  $("#address").val(record.Address ?? "");
  $("#enrollmentDate").val(record["Enrollment-Date"] ?? "");

  return true;
}

function changeData() {
  if (!isConnectionTokenReady()) {
    alert("Please replace YOUR_CONNECTION_TOKEN in script.js with your JPDB connection token.");
    resetForm();
    return;
  }

  if (jpdbRecordNo === null || jpdbRecordNo === undefined) {
    alert("Record number not found. Please reset and search the Roll-No again.");
    resetForm();
    return;
  }

  const formData = validateAndGetFormData();

  if (formData === "") {
    return;
  }

  const updateRequest = buildUpdateRequest(
    connToken,
    formData,
    dbName,
    relationName,
    jpdbRecordNo
  );
  const result = executeJpdbCommand(updateRequest, jpdbIML);

  if (isJpdbSuccess(result)) {
    alert("Student record updated successfully.");
    resetForm();
    return;
  }

  alert(getJpdbErrorMessage(result, "Unable to update student record."));
}

function enableSaveMode() {
  jpdbRecordNo = null;
  $("#rollNo").prop("disabled", false);
  setStudentFieldsDisabled(false);
  setButtonStates(true, false, true);
  $("#fullName").focus();
}

function enableUpdateMode() {
  $("#rollNo").prop("disabled", true);
  setStudentFieldsDisabled(false);
  setButtonStates(false, true, true);
  $("#fullName").focus();
}

function setStudentFieldsDisabled(isDisabled) {
  $("#fullName").prop("disabled", isDisabled);
  $("#className").prop("disabled", isDisabled);
  $("#birthDate").prop("disabled", isDisabled);
  $("#address").prop("disabled", isDisabled);
  $("#enrollmentDate").prop("disabled", isDisabled);
}

function setButtonStates(saveEnabled, updateEnabled, resetEnabled) {
  $("#saveBtn").prop("disabled", !saveEnabled);
  $("#updateBtn").prop("disabled", !updateEnabled);
  $("#resetBtn").prop("disabled", !resetEnabled);
}

function isConnectionTokenReady() {
  return connToken.trim() !== "" && connToken !== "YOUR_CONNECTION_TOKEN";
}

function buildGetByKeyRequest(token, database, relation, keyJsonStr) {
  if (typeof createGET_BY_KEYRequest === "function") {
    return createGET_BY_KEYRequest(token, database, relation, keyJsonStr);
  }

  return JSON.stringify({
    token: token,
    cmd: "GET_BY_KEY",
    dbName: database,
    rel: relation,
    jsonStr: JSON.parse(keyJsonStr),
  });
}

function buildPutRequest(token, jsonStr, database, relation) {
  if (typeof createPUTRequest === "function") {
    return createPUTRequest(token, jsonStr, database, relation);
  }

  return JSON.stringify({
    token: token,
    cmd: "PUT",
    dbName: database,
    rel: relation,
    jsonStr: JSON.parse(jsonStr),
  });
}

function buildUpdateRequest(token, jsonStr, database, relation, recordNo) {
  if (typeof createUPDATERecordRequest === "function") {
    return createUPDATERecordRequest(
      token,
      jsonStr,
      database,
      relation,
      recordNo
    );
  }

  const updateJson = {};
  updateJson[recordNo] = JSON.parse(jsonStr);

  return JSON.stringify({
    token: token,
    cmd: "UPDATE",
    dbName: database,
    rel: relation,
    jsonStr: updateJson,
  });
}

function executeJpdbCommand(request, endpoint) {
  if (typeof executeCommandAtGivenBaseUrl === "function") {
    jQuery.ajaxSetup({ async: false });
    const response = executeCommandAtGivenBaseUrl(
      request,
      jpdbBaseURL,
      endpoint
    );
    jQuery.ajaxSetup({ async: true });
    return parseJpdbResponse(response);
  }

  let response = null;

  $.ajax({
    url: jpdbBaseURL + endpoint,
    type: "POST",
    data: request,
    contentType: "application/json",
    dataType: "json",
    async: false,
    success: function (result) {
      response = result;
    },
    error: function (xhr) {
      response = xhr.responseJSON || xhr.responseText || {
        status: xhr.status,
        message: "JPDB request failed.",
      };
    },
  });

  return parseJpdbResponse(response);
}

function parseJpdbResponse(response) {
  if (typeof response !== "string") {
    return response;
  }

  try {
    return JSON.parse(response);
  } catch (error) {
    return {
      status: 500,
      message: response,
    };
  }
}

function isJpdbSuccess(result) {
  return (
    result &&
    (Number(result.status) === 200 || Number(result.status) === 201)
  );
}

function isJpdbDataNotFound(result) {
  if (!result || Number(result.status) !== 400) {
    return false;
  }

  const message = (result.message || result.statusDescription || "")
    .toString()
    .toUpperCase();

  return (
    message.includes("DATA NOT FOUND") ||
    message.includes("RECORD NOT FOUND") ||
    message.includes("COLUMN DOES NOT EXIST")
  );
}

function parseJpdbData(result) {
  if (!result || !result.data) {
    return null;
  }

  try {
    if (typeof result.data === "string") {
      return JSON.parse(result.data);
    }

    return result.data;
  } catch (error) {
    return null;
  }
}

function getJpdbErrorMessage(result, fallbackMessage) {
  if (!result) {
    return fallbackMessage;
  }

  return result.message || result.statusDescription || fallbackMessage;
}
