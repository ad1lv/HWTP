


// DocuType:JS   
//Name of File:hw2.js
//Name: Ada Alvarado
//Assignment MIS3371-Homework 2

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("regForm");
    const reviewBtn = document.getElementById("reviewBtn");
    const reviewArea = document.getElementById("reviewArea");
    const reviewContent = document.getElementById("reviewContent");
    const reviewActions = document.getElementById("reviewActions");
    const editBtn = document.getElementById("editBtn");
    const finalSubmit = document.getElementById("finalSubmit");

    // Pain slider 
    const painSlider = document.getElementById("range");
    const painLabel = document.getElementById("painlevel");
    if (painSlider) {
        painSlider.addEventListener("input", () => {
            painLabel.textContent = painSlider.value;
        });
    }

    // BUILD SUMMARY
    reviewBtn.addEventListener("click", () => {

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Collect medical history  
        const historySelections = [];
        document.querySelectorAll("input[name='history']:checked").forEach(cb => {
            historySelections.push(cb.value);
        });

        const otherCondition = document.getElementById("othercondition").value.trim();
        if (otherCondition) historySelections.push("Other: " + otherCondition);

        // -------------------------------
        // 🔵 ADDED LOGO + HEADER HERE
        // -------------------------------
        const summaryHTML = `
            <header>
                <table width="100%">
                    <tr>
                        <td valign="top" align="left" width="15%">
                            <img src="cliniclogo.png" alt="Houston Medical Logo" width="120px" id="logo">
                        </td>
                        <td align="center">
                            <h2>Houston Care Medical</h2>
                        </td>
                    </tr>
                </table>
            </header>
            <hr>

            <h3>Review Your Information</h3>

            <h4>Patient Information</h4>
            <p><strong>Name:</strong> ${fname.value} ${mini.value || ""} ${lname.value}</p>
            <p><strong>Gender:</strong> ${document.querySelector("input[name='pgender']:checked")?.value || ""}</p>
            <p><strong>DOB:</strong> ${dob.value}</p>
            <p><strong>SSN (hidden):</strong> ***-**-****</p>

            <h4>Contact Info</h4>
            <p><strong>Address:</strong> ${address.value} ${address2.value}</p>
            <p><strong>City/State:</strong> ${city.value}, ${state.value}</p>
            <p><strong>Zip:</strong> ${zipcode.value.substring(0,5)}</p>
            <p><strong>Phone:</strong> ${phone.value}</p>
            <p><strong>Email:</strong> ${email.value}</p>

            <h4>Medical History</h4>
            <p><strong>Conditions:</strong> ${historySelections.length ? historySelections.join(", ") : "None"}</p>
            <p><strong>Vaccinated:</strong> ${document.querySelector("input[name='vaccinated']:checked")?.value}</p>

            <h4>Pain Level</h4>
            <p><strong>Pain (1-10):</strong> ${range.value}</p>

            <h4>Notes</h4>
            <p>${additionalinfo.value || "None"}</p>

            <h4>Account Info</h4>
            <p><strong>Username:</strong> ${username.value}</p>
        `;

        reviewContent.innerHTML = summaryHTML;
        reviewArea.style.display = "block";
        reviewActions.style.display = "block";
    });

    // Enable editing
    editBtn.addEventListener("click", () => {
        reviewArea.style.display = "none";
        reviewActions.style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Final submission
    finalSubmit.addEventListener("click", () => {
        form.submit();
    });
});
