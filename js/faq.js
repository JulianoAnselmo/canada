/* ============================================
   CANADA PEPT — FAQ Accordion
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq__item--open');

      // Close all others
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('faq__item--open');
          const otherAnswer = other.querySelector('.faq__answer');
          if (otherAnswer) otherAnswer.style.maxHeight = '0';
        }
      });

      // Toggle current
      item.classList.toggle('faq__item--open');
      if (isOpen) {
        answer.style.maxHeight = '0';
      } else {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
});
