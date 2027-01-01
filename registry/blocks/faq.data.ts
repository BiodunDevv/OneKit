export interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
  topic?: string;
}

export const faqQuestions: FaqQuestion[] = [
  {
    id: 'change',
    topic: 'Orders',
    question: 'Can I change my order after I place it?',
    answer:
      'Yes, until we start packing it. Open the order and choose Change. After that, send it back to us instead.',
  },
  {
    id: 'late',
    topic: 'Delivery',
    question: 'My parcel is late. What should I do?',
    answer:
      'Check the tracking link in your email first. If it has not moved for two working days, write to us and we will find it.',
  },
  {
    id: 'abroad',
    topic: 'Delivery',
    question: 'Do you deliver to other countries?',
    answer: 'We do. Enter your address at checkout to see the price and the day it should arrive.',
  },
  {
    id: 'return',
    topic: 'Returns',
    question: 'How do I send something back?',
    answer:
      'Choose Return next to the item in your account and print the label. Keep the receipt until your money is back.',
  },
  {
    id: 'refund',
    topic: 'Returns',
    question: 'When will I get my money back?',
    answer:
      'We send it on the day your return reaches us. Your bank may need a few more days to show it.',
  },
  {
    id: 'pay',
    topic: 'Orders',
    question: 'Which ways can I pay?',
    answer:
      'You can pay by card or from your phone. The checkout shows every choice for your country.',
  },
];
