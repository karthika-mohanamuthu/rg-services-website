const WHATSAPP_NUMBER = '919715784006';
let currentLanguage = 'en';
const languageButtons = document.querySelectorAll('.lang-btn');

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en][data-ta]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-placeholder-en][data-placeholder-ta]').forEach((element) => {
    element.placeholder = element.dataset[`placeholder${language === 'ta' ? 'Ta' : 'En'}`];
  });
  languageButtons.forEach((button) => button.classList.toggle('active', button.dataset.lang === language));
  const serviceSelect = document.getElementById('serviceType');
  const firstOption = serviceSelect.options[0];
  firstOption.textContent = language === 'ta' ? firstOption.dataset.ta : firstOption.dataset.en;
}

languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));

document.querySelectorAll('.service-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.service-card').forEach((item) => item.classList.remove('selected'));
    card.classList.add('selected');
    document.getElementById('serviceType').value = card.dataset.service;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });
});

document.getElementById('bookingForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const area = document.getElementById('customerArea').value.trim();
  const service = document.getElementById('serviceType').value;
  const problem = document.getElementById('problem').value.trim();
  if (!name || !phone || !area || !service) return;
  const message = currentLanguage === 'ta'
    ? `வணக்கம் RG Services, எனக்கு சர்வீஸ் வேண்டும்.\nபெயர்: ${name}\nமொபைல்: ${phone}\nபகுதி: ${area}\nசர்வீஸ்: ${service}\nபிரச்சனை: ${problem || 'குறிப்பிடப்படவில்லை'}`
    : `Hello RG Services, I need a service.\nName: ${name}\nMobile: ${phone}\nArea: ${area}\nService: ${service}\nProblem: ${problem || 'Not specified'}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

document.getElementById('year').textContent = new Date().getFullYear();
