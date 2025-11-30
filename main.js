
// 🔎 البحث في الجدول
document.getElementById("search").addEventListener("keyup", function () {
    let value = this.value.toLowerCase();
    let rows = document.querySelectorAll("#employeeTable tbody tr");

    rows.forEach(row => {
        let text = row.textContent.toLowerCase();
        row.style.display = text.includes(value) ? "" : "none";
    });
});

// 📌 الترتيب Sorting عند الضغط على العناوين
function sortTable(columnIndex) {
    let table = document.getElementById("employeeTable");
    let switching = true;
    let shouldSwitch;

    while (switching) {
        switching = false;
        let rows = table.rows;

        for (let i = 1; i < rows.length - 1; i++) {
            shouldSwitch = false;

            let x = rows[i].getElementsByTagName("td")[columnIndex];
            let y = rows[i + 1].getElementsByTagName("td")[columnIndex];

            if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
                shouldSwitch = true;
                break;
            }
        }

        if (shouldSwitch) {
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
        }
    }
}

// ➕ إضافة موظف جديد
function addEmployee() {
    let name = document.getElementById("empName").value;
    let dept = document.getElementById("empDept").value;
    let salary = document.getElementById("empSalary").value;

    if (name === "" || dept === "" || salary === "") {
        alert("الرجاء إدخال جميع البيانات");
        return;
    }

    let tableBody = document.getElementById("tableBody");
    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${tableBody.rows.length + 1}</td>
        <td>${name}</td>
        <td>${dept}</td>
        <td>${salary}</td>
    `;

    tableBody.appendChild(row);

    document.getElementById("empName").value = "";
    document.getElementById("empDept").value = "";
    document.getElementById("empSalary").value = "";
