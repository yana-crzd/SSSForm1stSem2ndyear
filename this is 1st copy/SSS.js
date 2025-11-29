document.getElementById("sssForm").addEventListener("submit", function(e){
  e.preventDefault();
  let errors = [];

  // Part A
  const required = [
    "lastname","firstname","dob","nationality","birthplace","address",
    "mobile","email","zip","father_last","father_first","mother_last","mother_first"
  ];
  required.forEach(id => {
    const field = document.getElementById(id);
    if (field && !field.value.trim()) {
      errors.push(`${id.replace("_"," ").toUpperCase()} is required`);
    }
  });

  const dob=document.getElementById("dob").value.trim();
  if(dob && !/^(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{4}$/.test(dob))
    errors.push("Date of Birth must be MMDDYYYY format");

  const mobile=document.getElementById("mobile").value.trim();
  if(mobile && !/^\d{11}$/.test(mobile)) errors.push("Mobile number must be 11 digits");

  const zip=document.getElementById("zip").value.trim();
  if(zip && !/^\d{4}$/.test(zip)) errors.push("ZIP code must be 4 digits");

  const email=document.getElementById("email").value.trim();
  if(email && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email))
    errors.push("Invalid email format");

  const tin = document.getElementById("tin").value.trim();
if (tin && !/^[0-9]+$/.test(tin)) {
  errors.push("Tax Identification Number must be numeric.");
}

const telephone = document.getElementById("telephone").value.trim();
if (telephone && !/^[0-9]+$/.test(telephone)) {
  errors.push("Telephone Number must be numeric.");
}

// Alphabetical Validation
const alphaOnly = /^[A-Za-z\s]+$/;

const nameFields = [
  "lastname", "firstname", "middlename", "suffix",
  "father_last", "father_first", "father_middle", "father_suffix",
  "mother_last", "mother_first", "mother_middle", "mother_suffix",
  "nationality", "religion", "birthplace"
];

nameFields.forEach(id => {
  const field = document.getElementById(id);
  if (field) {
    const value = field.value.trim();

    if (value && !alphaOnly.test(value)) {
      errors.push(`${id.replace("_"," ").toUpperCase()} must be alphabetic.`);
    }
  }
});


  const sexChecked=document.querySelector('input[name="sex"]:checked');
  const statusChecked=document.querySelector('input[name="status"]:checked');
  if(!sexChecked) errors.push("SEX is required");
  if(!statusChecked) errors.push("CIVIL STATUS is required");

  validatePartB(errors);
  validatePartC(errors);
  validatePartD(errors);
  validatePartII(errors);

  // Result
  if(errors.length>0){
    alert("Please correct the following errors:\n\n"+errors.join("\n"));
  } else {
    alert("Form validated successfully!");
    document.getElementById("sssForm").reset();
  }
});


// Part B Validation
function validatePartB(errors) {
  const dobRegex = /^(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{4}$/;
  const alphaOnly = /^[A-Za-z\s]+$/;

  // spouse
  const spouseLast = document.getElementById("spouse_last")?.value.trim() || "";
  const spouseFirst = document.getElementById("spouse_first")?.value.trim() || "";
  const spouseMiddle = document.getElementById("spouse_middle")?.value.trim() || "";
  const spouseSuffix = document.getElementById("spouse_suffix")?.value.trim() || "";
  const spouseDob = document.getElementById("spouse_dob")?.value.trim() || "";

  if (spouseLast && !alphaOnly.test(spouseLast)) errors.push("Spouse Last Name must be alphabetical.");
  if (spouseFirst && !alphaOnly.test(spouseFirst)) errors.push("Spouse First Name must be alphabetical.");
  if (spouseMiddle && !alphaOnly.test(spouseMiddle)) errors.push("Spouse Middle Name must be alphabetical.");
  if (spouseSuffix && !alphaOnly.test(spouseSuffix)) errors.push("Spouse Suffix must be alphabetical.");
  if (spouseDob && !dobRegex.test(spouseDob))
    errors.push("Spouse Date of Birth must be MMDDYYYY format.");

  // children
  for (let i = 1; i <= 5; i++) {
    const last = document.getElementById(`child${i}_last`)?.value.trim() || "";
    const first = document.getElementById(`child${i}_first`)?.value.trim() || "";
    const middle = document.getElementById(`child${i}_middle`)?.value.trim() || "";
    const suffix = document.getElementById(`child${i}_suffix`)?.value.trim() || "";
    const dob = document.getElementById(`child${i}_dob`)?.value.trim() || "";

    if (last && !alphaOnly.test(last)) errors.push(`Child ${i} Last Name must be alphabetical.`);
    if (first && !alphaOnly.test(first)) errors.push(`Child ${i} First Name must be alphabetical.`);
    if (middle && !alphaOnly.test(middle)) errors.push(`Child ${i} Middle Name must be alphabetical.`);
    if (suffix && !alphaOnly.test(suffix)) errors.push(`Child ${i} Suffix must be alphabetical.`);
    if (dob && !dobRegex.test(dob))
      errors.push(`Child ${i} Date of Birth must be MMDDYYYY format.`);
  }

  // Beneficiaries
  for (let i = 1; i <= 2; i++) {
    const last = document.getElementById(`ben${i}_last`)?.value.trim() || "";
    const first = document.getElementById(`ben${i}_first`)?.value.trim() || "";
    const middle = document.getElementById(`ben${i}_middle`)?.value.trim() || "";
    const suffix = document.getElementById(`ben${i}_suffix`)?.value.trim() || "";
    const relation = document.getElementById(`ben${i}_rel`)?.value.trim() || "";
    const dob = document.getElementById(`ben${i}_dob`)?.value.trim() || "";

    if (last && !alphaOnly.test(last)) errors.push(`Beneficiary ${i} Last Name must be alphabetical.`);
    if (first && !alphaOnly.test(first)) errors.push(`Beneficiary ${i} First Name must be alphabetical.`);
    if (middle && !alphaOnly.test(middle)) errors.push(`Beneficiary ${i} Middle Name must be alphabetical.`);
    if (suffix && !alphaOnly.test(suffix)) errors.push(`Beneficiary ${i} Suffix must be alphabetical.`);
    if (relation && !alphaOnly.test(relation)) errors.push(`Beneficiary ${i} Relationship must be alphabetical.`);
    if (dob && !dobRegex.test(dob))
      errors.push(`Beneficiary ${i} Date of Birth must be MMDDYYYY format.`);
  }
}


// Part C Validation
function validatePartC(errors){
  const numOnly=/^[0-9]+$/;
  const profession=document.getElementById("profession")?.value.trim()||"";
  const yearStarted=document.getElementById("year_started")?.value.trim()||"";
  const seEarnings=document.getElementById("se_earnings")?.value.trim()||"";
  if(profession && !yearStarted) errors.push("Year Started is required if Profession/Business is entered.");
  if(yearStarted && !/^\d{4}$/.test(yearStarted)) errors.push("Year Started must be 4 digits.");
  if(seEarnings && !numOnly.test(seEarnings)) errors.push("Self-Employed Monthly Earnings must be numeric.");

  const ofwEarnings=document.getElementById("ofw_earnings")?.value.trim()||"";
  if(ofwEarnings && !numOnly.test(ofwEarnings)) errors.push("OFW Monthly Earnings must be numeric.");
  if(ofwEarnings && !document.querySelector('input[name="flexi"]:checked'))
    errors.push("Please select YES or NO for Flexi-Fund Program.");

  const nwsSS=document.getElementById("nws_ss")?.value.trim()||"";
  const nwsIncome=document.getElementById("nws_income")?.value.trim()||"";
  const agreeSpouse=document.getElementById("agree_spouse")?.checked;
  if(nwsIncome && !numOnly.test(nwsIncome)) errors.push("NWS Monthly Income must be numeric.");
  if(nwsSS && !agreeSpouse) errors.push("Spouse agreement checkbox must be checked for NWS section.");
}
const requiredC = [
  "profession","year_started","se_earnings" 
];
requiredC.forEach(id=>{
  const f = document.getElementById(id);
  if(f && !f.value.trim()) errors.push(`Part C: ${id.replace("_"," ").toUpperCase()} is required`);
});

function validatePartC(errors) {
  const numOnly = /^[0-9]+$/;
  const alphaOnly = /^[A-Za-z\s]+$/; 

  const profession = document.getElementById("profession")?.value.trim() || "";
  const yearStarted = document.getElementById("year_started")?.value.trim() || "";
  const seEarnings = document.getElementById("se_earnings")?.value.trim() || "";
  const ofwEarnings = document.getElementById("ofw_earnings")?.value.trim() || "";
  const nwsIncome = document.getElementById("nws_income")?.value.trim() || "";
  const nwsSS = document.getElementById("nws_ss")?.value.trim() || ""; 

  if (profession && !alphaOnly.test(profession))
    errors.push("Profession/Business must contain only letters.");

  if (yearStarted && !numOnly.test(yearStarted))
    errors.push("Year Prof./Business Started must be numeric.");

  if (seEarnings && !numOnly.test(seEarnings))
    errors.push("Self-Employed Monthly Earnings must be numeric.");

  if (ofwEarnings && !numOnly.test(ofwEarnings))
    errors.push("OFW Monthly Earnings must be numeric.");

  if (nwsIncome && !numOnly.test(nwsIncome))
    errors.push("Monthly Income of Working Spouse must be numeric.");

  if (nwsSS && !numOnly.test(nwsSS))
    errors.push("SS No./Common Reference No. of Working Spouse must be numeric."); 
}

// Part D Validation
function validatePartD(errors){
  const name=document.getElementById("cert_name")?.value.trim()||"";
  const sign=document.getElementById("cert_signature")?.value.trim()||"";
  const date=document.getElementById("cert_date")?.value.trim()||"";
  const dateRegex=/^(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{4}$/;
  if(name && !sign) errors.push("Signature is required if name is entered.");
  if(date && !dateRegex.test(date)) errors.push("Certification Date must be MMDDYYYY format.");
}
const requiredD = ["cert_name","cert_signature","cert_date"];
requiredD.forEach(id=>{
  const f = document.getElementById(id);
  if(f && !f.value.trim()) errors.push(`Part D: ${id.replace("_"," ").toUpperCase()} is required`);
});


// Part II Validation
function validatePartII(errors) {
  const numOnly = /^[0-9]+(\.\d+)?$/;

  const businessCode = document.getElementById("business_code")?.value.trim() || "";
  const workingMSC   = document.getElementById("working_msc")?.value.trim() || "";
  const ssContribution = document.getElementById("ss_contrib")?.value.trim() || "";
  const approvedMSC    = document.getElementById("approved_msc")?.value.trim() || "";
  const startPayment   = document.getElementById("start_payment")?.value.trim() || "";

  if (ssContribution && !numOnly.test(ssContribution))
    errors.push("Monthly SS Contribution must be numeric.");
  if (approvedMSC && !numOnly.test(approvedMSC))
    errors.push("Approved MSC must be numeric.");

  if (startPayment && !/^(0[1-9]|1[0-2])\d{4}$/.test(startPayment))
    errors.push("Start of Payment must be in MMYYYY format.");

  const flexiApproved  = document.querySelector('#flexi_approved')?.checked;
  const flexiDisapproved = document.querySelector('#flexi_disapproved')?.checked;
}

const requiredII = [
  "business_code","working_msc","ss_contrib",
  "approved_msc","start_payment"
];
requiredII.forEach(id=>{
  const f = document.getElementById(id);
  if(f && !f.value.trim()) errors.push(`Part II: ${id.replace("_"," ").toUpperCase()} is required`);
});

function validatePartII(errors) {
  const numOnly = /^[0-9]+$/;

  const businessCode   = document.getElementById("business_code")?.value.trim() || "";
  const workingMSC     = document.getElementById("working_msc")?.value.trim() || "";
  const ssContribution = document.getElementById("ss_contrib")?.value.trim() || "";
  const approvedMSC    = document.getElementById("approved_msc")?.value.trim() || "";
  const startPayment   = document.getElementById("start_payment")?.value.trim() || "";
  

  // Number Validation
  if (businessCode && !numOnly.test(businessCode))
    errors.push("Business Code must be number.");

  if (workingMSC && !numOnly.test(workingMSC))
    errors.push("Working Spouse’s MSC must be number.");

  if (ssContribution && !numOnly.test(ssContribution))
    errors.push("Monthly SS Contribution must be number.");

  if (approvedMSC && !numOnly.test(approvedMSC))
    errors.push("Approved MSC must be number.");

  if (startPayment && !/^(0[1-9]|1[0-2])\d{4}$/.test(startPayment))
  errors.push("Start of Payment must be in MMYYYY format.");

}



