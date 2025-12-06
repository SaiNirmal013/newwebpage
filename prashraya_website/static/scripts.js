document.getElementById('year').innerText = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  if (nav.style.display === 'block') nav.style.display = 'none';
  else nav.style.display = 'block';
});

// Donation demo - replace with real backend/payment integration
const donationForm = document.getElementById('donationForm');
if (donationForm) {
  donationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(donationForm);
    const email = fd.get('email');
    const amount = fd.get('amount');
    if (!email || !amount) return alert('Please complete the form');
    alert(`Demo: donation of ₹${amount} received from ${email}. Replace with a secure payment flow.`);
  });
}