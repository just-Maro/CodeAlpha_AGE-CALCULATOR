document.getElementById("ageForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let day = parseInt(document.getElementById("day").value);
    let month = parseInt(document.getElementById("month").value) - 1; // JS months are 0-11
    let year = parseInt(document.getElementById("year").value);

    let errorMsg = document.getElementById("error");
    let result = document.getElementById("result");
    errorMsg.textContent = "";
    result.textContent = "";

    let birthDate = new Date(year, month, day);
    if (
        birthDate.getDate() !== day ||
        birthDate.getMonth() !== month ||
        birthDate.getFullYear() !== year
    ) {
        errorMsg.textContent = "Invalid Date. Please check your input.";
        return;
    }

    let today = new Date();
    if (birthDate > today) {
        errorMsg.textContent = "Birth date cannot be in the future.";
        return;
    }

    let ageYear = today.getFullYear() - year;
    let ageMonth = today.getMonth() - month;
    let ageDay = today.getDate() - day;

    if (ageDay < 0) {
        ageMonth--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        ageDay += prevMonth;
    }

    if (ageMonth < 0) {
        ageYear--;
        ageMonth += 12;
    }

    result.textContent = `You are ${ageYear} years, ${ageMonth} months, and ${ageDay} days old.`;
});