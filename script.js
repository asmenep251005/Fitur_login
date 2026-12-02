
function daftar() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (!user || !pass) {
    pesan.innerText = "Isi username dan password!";
    return;
  }

  localStorage.setItem("user", user);
  localStorage.setItem("pass", pass);

  pesan.innerText = "Pendaftaran berhasil!";
}

function login() {
  let user = username.value;
  let pass = password.value;

  if (
    user === localStorage.getItem("user") &&
    pass === localStorage.getItem("pass") &&
    user !== ""
  ) {
    loginBox.style.display = "none";
    home.style.display = "block";
    welcome.innerText = "Selamat Datang, " + user;
    tampilFavorit();
  } else {
    pesan.innerText = "Login gagal!";
  }
}

function logout() {
  home.style.display = "none";
  loginBox.style.display = "block";
  username.value = "";
  password.value = "";
}

function favorit(nama) {
  let data = JSON.parse(
    localStorage.getItem("favorit") || "[]"
  );

  if (!data.includes(nama)) {
    data.push(nama);
    localStorage.setItem("favorit", JSON.stringify(data));
  }

  tampilFavorit();
}

function tampilFavorit() {
  let data = JSON.parse(
    localStorage.getItem("favorit") || "[]"
  );

  daftarFavorit.innerText = data.join(", ") || "Belum ada film favorit.";
    }
    
