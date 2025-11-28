function validateForm(event) {
    const fullName = document.forms["admissionForm"]["fullname"].value.trim();
    const phone = document.forms["admissionForm"]["phone"].value.trim();
    const email = document.forms["admissionForm"]["email"].value.trim();
    const jee = document.forms["admissionForm"]["jee"].value.trim();

    if (!/^[A-Za-z\s]+$/.test(fullName)) {
        alert("Full Name should contain only letters and spaces.");
        event.preventDefault();
        return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone Number must be exactly 10 digits.");
        event.preventDefault();
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address.");
        event.preventDefault();
        return false;
    }

    if (jee && Number(jee) < 70) {
        alert("You are not eligible to take admission in this college.");
        event.preventDefault();
        return false;
    }

    return true;
}