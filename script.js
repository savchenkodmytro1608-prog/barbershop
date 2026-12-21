
const title = document.querySelector(".hero h1");

// Знаходимо елементи форми
const clientName = document.querySelector("#clientName");
const clientPhone = document.querySelector("#clientPhone");
const bookingForm = document.querySelector("#bookingForm");

const submitButton = bookingForm.querySelector('button[type="submit"]');

// Створюємо кнопку нового запису
const newButton = document.createElement("button");

newButton.type = "button";
newButton.textContent = "Новий запис";
newButton.style.display = "none";

bookingForm.appendChild(newButton);

// Створюємо повідомлення
const formMessage = document.createElement("p");

formMessage.textContent = "Дякуємо! Очікуйте підтвердження запису.";
formMessage.style.color = "green";
formMessage.style.fontWeight = "bold";
formMessage.style.fontSize = "18px";
formMessage.style.textAlign = "center";
formMessage.style.backgroundColor = "#e8f5e9";
formMessage.style.padding = "12px";
formMessage.style.borderRadius = "18px";
formMessage.style.border = "1px solid #5d6a77";
formMessage.style.maxWidth = "500px";
formMessage.style.margin = "15px auto";

// Перевірка та надсилання форми
bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Перевіряємо ім'я
    const name = clientName.value.trim();

    if (name === "") {
        alert("Будь ласка, введіть ваше ім'я!");
        return;
    }

    // Перевіряємо телефон
    const phone = clientPhone.value.trim();

    if (phone === "") {
        alert("Будь ласка, введіть ваш номер телефону!");
        return;
    }

    if (phone.length < 9) {
        alert("Номер телефону закороткий!");
        return;
    }

    if (!/^\d+$/.test(phone)) {
        alert("Номер телефону повинен містити тільки цифри!");
        return;
    }

    // Блокуємо кнопку на час надсилання
    submitButton.disabled = true;
    submitButton.textContent = "Надсилання...";

    // Звичайне надсилання через FormSubmit
    bookingForm.submit();
});

// Кнопка нового запису
newButton.addEventListener("click", () => {
    bookingForm.reset();

    submitButton.disabled = false;
    submitButton.textContent = "Записатися";

    title.textContent = "Стильна стрижка у вашому місті";
    title.style.color = "black";
    title.style.fontSize = "50px";
    title.style.fontWeight = "normal";

    formMessage.remove();

    newButton.style.display = "none";
});
