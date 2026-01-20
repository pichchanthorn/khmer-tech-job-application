document.getElementById("jobForm").addEventListener("submit", function(event) {

    const name = document.getElementById("fullname").value.trim();

    if (name.length < 3) {
        alert("សូមបញ្ចូលឈ្មោះឲ្យបានត្រឹមត្រូវ (យ៉ាងតិច 3 អក្សរ)");
        event.preventDefault();
        return;
    }

    alert("ដាក់ពាក្យបានជោគជ័យ! សូមអរគុណ 🙏");

});
