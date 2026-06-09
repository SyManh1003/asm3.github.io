document.getElementById('emailForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const emailInput = document.getElementById('emailInput');
    const emailHelp = document.getElementById('emailHelp');
    const profileBox = document.querySelector('.per-info-list');
    const emailValue = emailInput.value.trim();

    const displayInfo = function() {
        profileBox.classList.remove('hidden');
    }

    const hideInfo = function() {
        profileBox.classList.add('hidden');
    }
        

    // Regex
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    // rỗng
    if (emailValue === "") {
        emailHelp.textContent = "Email không được để trống. Vui lòng nhập lại!";
        emailHelp.className = "error-text text-danger";
        emailInput.classList.add('is-invalid');
        hideInfo(); //
        // profileBox.style.display = "none";
    } 
    // sai định dạng
    else if (!emailRegex.test(emailValue)) {
        emailHelp.textContent = "Định dạng email không hợp lệ. Ví dụ: abc@gmail.com";
        emailHelp.className = "error-text text-danger"; 
        emailInput.classList.add('is-invalid');
        hideInfo();
    } 
    // hợp lệ
    else {
        displayInfo();
        document.getElementById('emailForm').classList.add('hidden');
    }
});