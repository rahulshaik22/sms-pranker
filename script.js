// script.js

// Service templates for food delivery and shopping OTP pranks
const prankTemplates = {
  foodDelivery: {
    Zomato: "Your Zomato order will be delivered in 30 minutes. OTP: 123456",
    Swiggy: "Your Swiggy order is ready. Use OTP 876543 to receive it.",
    UberEats: "Your UberEats order has been dispatched! OTP: 345678"
  },
  shopping: {
    Amazon: "Your Amazon order has been placed. OTP for confirmation: 654321",
    Flipkart: "Your Flipkart order is confirmed. Use OTP: 987654 to track.",
    Myntra: "Your Myntra order details: OTP: 192837"
  }
};

// Function to select a prank and generate the message
function selectPrank(serviceType, service) {
  let message;
  if (prankTemplates[serviceType] && prankTemplates[serviceType][service]) {
    message = prankTemplates[serviceType][service];
  } else {
    message = "Service not found.";
  }
  return message;
}

// Copy to clipboard functionality
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    console.log('Copied to clipboard: ', text);
  }).catch(err => {
    console.error('Could not copy text: ', err);
  });
}

// Function to generate screenshot (using html2canvas or similar library)
function generateScreenshot(elementId) {
  const element = document.getElementById(elementId);
  html2canvas(element).then(canvas => {
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = 'screenshot.png';
    link.click();
  });
}

// Example usage:
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('prankForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const serviceType = document.querySelector('input[name="serviceType"].checked').value;
    const service = document.getElementById('serviceSelect').value;
    const message = selectPrank(serviceType, service);
    document.getElementById('output').innerText = message;
  });

  document.getElementById('copyButton').addEventListener('click', () => {
    const message = document.getElementById('output').innerText;
    copyToClipboard(message);
  });

  document.getElementById('screenshotButton').addEventListener('click', () => {
    generateScreenshot('output');
  });
});
