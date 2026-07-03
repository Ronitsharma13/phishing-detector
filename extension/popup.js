const sample = {
  subject: 'Urgent: verify your account',
  sender_domain: 'secure-login.example',
  recipient_domain: 'company.com',
  url: 'https://login.example-security-reset.example/verify',
  body: 'Please click to reset your password.'
};
function entropy(text) {
  const counts = {};
  for (const char of text) counts[char] = (counts[char] || 0) + 1;
  const total = text.length;
  return -Object.values(counts).reduce((sum, count) => {
    const p = count / total;
    return sum + p * Math.log2(p);
  }, 0);
}
document.getElementById('score').addEventListener('click', () => {
  let score = 0;
  if (/(verify|urgent|password|invoice)/i.test(sample.subject)) score += 2;
  if (sample.sender_domain !== sample.recipient_domain) score += 2;
  if (sample.url.length > 45) score += 2;
  if (entropy(sample.url) > 4.2) score += 2;
  if (/(click|account|reset|security)/i.test(sample.body)) score += 1;
  document.getElementById('out').textContent = JSON.stringify({ score, verdict: score >= 5 ? 'phish' : 'benign' }, null, 2);
});
