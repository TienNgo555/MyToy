$(document).ready(function () {
  $(".eye-icon").click(function () {
    const passwordInput = $(this).siblings(".input");
    const icon = $(this).find("i");

    if (passwordInput.attr("type") === "password") {
      // Hiện mật khẩu
      passwordInput.attr("type", "text");
      // Đổi icon mắt mở -> mắt đóng
      icon.removeClass("fa-eye").addClass("fa-eye-slash");
    } else {
      // Ẩn mật khẩu
      passwordInput.attr("type", "password");
      // Đổi icon mắt đóng -> mắt mở
      icon.removeClass("fa-eye-slash").addClass("fa-eye");
    }
  });
});

document.addEventListener("DOMContentLoaded", function(){
   const userInput = document.querySelector('.user');
   const passInput = document.querySelector('.pass');
   const form = document.getElementById('loginForm'); 
   const errUser = document.getElementById('user-error');
   const errPass = document.getElementById('pass-error');

   if (form) {
       form.addEventListener("submit", function(){
            let isValid = true;

            const user = userInput.value.trim();
            const pass = passInput.value.trim();

            if (user === "" || user.length < 7) { 
                errUser.textContent = "Tên đăng nhập phải trên 6 ký tự.";
                userInput.classList.add('invalid'); 
                isValid = false;
            } else {
                errUser.textContent = "";
                userInput.classList.remove('invalid');
            }

            // 2. KIỂM TRA MẬT KHẨU
            const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).*$/;

            if (pass === "" || pass.length < 9 || !passRegex.test(pass)) {
                errPass.textContent = "Mật khẩu phải trên 8 kí tự, có chữ in hoa, số và kí tự đặc biệt.";
                passInput.classList.add('invalid');
                isValid = false;
            } else {
                errPass.textContent = "";
                passInput.classList.remove('invalid');
            }

            if (isValid) {
                alert("Đăng nhập thành công!");
            }
       });
   }
});