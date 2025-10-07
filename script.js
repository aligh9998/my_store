const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showLogin = document.getElementById("show-login");
const showRegister = document.getElementById("show-register");
const formTitle = document.getElementById("form-title");

// تبديل بين النماذج
showRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.remove("active");
  registerForm.classList.add("active");
  formTitle.textContent = "إنشاء حساب";
});

showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerForm.classList.remove("active");
  loginForm.classList.add("active");
  formTitle.textContent = "تسجيل الدخول";
});

// إنشاء حساب جديد
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = registerForm.querySelector('input[type="text"]').value;
  const email = registerForm.querySelector('input[type="email"]').value;
  const password = registerForm.querySelector('input[type="password"]').value;

  if (localStorage.getItem(username)) {
    alert("اسم المستخدم موجود مسبقًا!");
    return;
  }

  const userData = { email, password };
  localStorage.setItem(username, JSON.stringify(userData));
  alert("تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن.");

  // العودة لنموذج تسجيل الدخول
  showLogin.click();
});

// تسجيل الدخول
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = loginForm.querySelector('input[type="text"]').value;
  const password = loginForm.querySelector('input[type="password"]').value;

  const storedUser = localStorage.getItem(username);
  if (!storedUser) {
    alert("اسم المستخدم غير موجود!");
    return;
  }

  const userData = JSON.parse(storedUser);
  if (userData.password === password) {
    // حفظ حالة المستخدم وتوجيهه للصفحة الرئيسية
    localStorage.setItem("loggedInUser", username);
    window.location.href = "index.html";
  } else {
    alert("كلمة المرور غير صحيحة!");
  }
});
