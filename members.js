(() => {
  'use strict';
  const copy = {
    en:{back:'Back to site ↗',eyebrow:'YOUR SKYRON WORKSPACE',headline:'Your engineering workspace starts here.',intro:'A home for your SKYRoN account and access, coming soon.',area:'MEMBER AREA',welcome:'Welcome to SKYRoN',description:'Your account will bring your access together in one place.',unavailable:'Accounts are coming soon. Sign-in and registration are not yet available.',tabLabel:'Account options',login:'Sign in',register:'Create account',email:'Email address',password:'Password',passwordPlaceholder:'Enter your password',loginButton:'Sign in · Coming soon',registerButton:'Create account · Coming soon',privacy:'This is a preview. Information entered here is not submitted or saved by the site.',trial:'Request a 14-day trial ↗',footer:'Structural engineering software for Windows'},
    fa:{back:'بازگشت به سایت ↗',eyebrow:'محیط کاربری SKYRON',headline:'فضای مهندسی شما از اینجا شروع می‌شود.',intro:'به‌زودی خانه‌ای برای حساب کاربری و دسترسی شما به SKYRoN.',area:'بخش اعضا',welcome:'به SKYRoN خوش آمدید',description:'حساب شما دسترسی‌هایتان را در یک محیط کنار هم قرار می‌دهد.',unavailable:'حساب کاربری به‌زودی آماده می‌شود. ورود و ثبت‌نام هنوز فعال نیستند.',tabLabel:'گزینه‌های حساب کاربری',login:'ورود',register:'ساخت حساب',email:'آدرس ایمیل',password:'رمز عبور',passwordPlaceholder:'رمز عبور را وارد کنید',loginButton:'ورود · به‌زودی',registerButton:'ساخت حساب · به‌زودی',privacy:'این صفحه پیش‌نمایش است. اطلاعات واردشده توسط سایت ارسال یا ذخیره نمی‌شود.',trial:'درخواست نسخهٔ آزمایشی ۱۴روزه ↗',footer:'نرم‌افزار مهندسی سازه برای ویندوز'}
  };
  const root=document.documentElement;
  const loginTab=document.getElementById('loginTab');
  const registerTab=document.getElementById('registerTab');
  const panel=document.getElementById('accountPanel');
  let language='en', mode='login';
  try { language=localStorage.getItem('skyron-language')==='fa'?'fa':'en';root.dataset.theme=localStorage.getItem('skyron-theme')==='dark'?'dark':'light'; } catch { root.dataset.theme='light'; }
  function render() {
    root.lang=language;root.dir=language==='fa'?'rtl':'ltr';
    document.title=language==='fa'?'بخش اعضا | SKYRoN':'Members | SKYRoN';
    document.querySelectorAll('[data-copy]').forEach(element=>{element.textContent=copy[language][element.dataset.copy]});
    document.querySelectorAll('[data-copy-aria]').forEach(element=>element.setAttribute('aria-label',copy[language][element.dataset.copyAria]));
    document.querySelectorAll('[data-copy-placeholder]').forEach(element=>element.setAttribute('placeholder',copy[language][element.dataset.copyPlaceholder]));
    document.getElementById('submitButton').textContent=copy[language][mode==='login'?'loginButton':'registerButton'];
    const languageSwitch=document.getElementById('languageSwitch');languageSwitch.textContent=language==='fa'?'EN':'فا';languageSwitch.setAttribute('aria-label',language==='fa'?'Switch to English':'تغییر زبان به فارسی');
    loginTab.setAttribute('aria-selected',String(mode==='login'));registerTab.setAttribute('aria-selected',String(mode==='register'));loginTab.tabIndex=mode==='login'?0:-1;registerTab.tabIndex=mode==='register'?0:-1;panel.setAttribute('aria-labelledby',mode==='login'?'loginTab':'registerTab');
  }
  function selectMode(next){mode=next;render()}
  loginTab.addEventListener('click',()=>selectMode('login'));
  registerTab.addEventListener('click',()=>selectMode('register'));
  document.querySelector('.member-tabs').addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();selectMode(mode==='login'?'register':'login');(mode==='login'?loginTab:registerTab).focus()}});
  document.getElementById('languageSwitch').addEventListener('click',()=>{language=language==='fa'?'en':'fa';try{localStorage.setItem('skyron-language',language)}catch{}render()});
  document.getElementById('themeSwitch').addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('skyron-theme',root.dataset.theme)}catch{}});
  render();
})();
