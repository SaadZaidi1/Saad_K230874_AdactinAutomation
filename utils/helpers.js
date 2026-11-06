import data from '../test-data/testData.json' with { type: 'json' };

function formatSiteDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${day}/${month}/${date.getFullYear()}`;
}

function getStayDates(daysFromNow = 2, stayLength = 3) {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + daysFromNow);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + stayLength);
  return {
    checkIn: formatSiteDate(checkIn),
    checkOut: formatSiteDate(checkOut)
  };
}

function randomBookingDetails() {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`.slice(-8);
  return {
    firstName: `Saad${suffix.slice(0, 4)}`,
    lastName: `Test${suffix.slice(4)}`,
    address: data.booking.address
  };
}

function hasCredentials() {
  return Boolean(process.env.APP_USERNAME && process.env.APP_PASSWORD);
}

export { getStayDates, randomBookingDetails, hasCredentials };