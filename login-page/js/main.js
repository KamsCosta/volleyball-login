const tabLogin = document.getElementById('tabLogin');
const tabSign = document.getElementById('tabSign');
const formLogin = document.getElementById('formLogin');
const formSign = document.getElementById('formSign');
const toLogin = document.getElementById('toLogin');

tabLogin.addEventListener('click', () => {
  tabLogin.classList.add('active');
  tabSign.classList.remove('active');
  formLogin.classList.remove('hidden');
  formSign.classList.add('hidden');
});

tabSign.addEventListener('click', () => {
  tabSign.classList.add('active');
  tabLogin.classList.remove('active');
  formSign.classList.remove('hidden');
  formLogin.classList.add('hidden');
});

if (toLogin) {
  toLogin.addEventListener('click', (e)=>{
    e.preventDefault();
    tabLogin.click();
  });
}

formLogin.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  if(!email || !password){
    alert('Please enter email and password.');
    return;
  }
 
  alert('Logged in (demo): ' + email);
  formLogin.reset();
});

formSign.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('emailSign').value.trim();
  const password = document.getElementById('passwordSign').value.trim();
  if(!name || !email || !password){
    alert('Please fill all fields to sign up.');
    return;
  }
  alert('Account created (demo): ' + name);
  formSign.reset();
  tabLogin.click();
});
