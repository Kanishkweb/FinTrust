const axios = require('axios');

const options = {
  method: 'POST',
  url: 'https://network-as-code.p-eu.rapidapi.com/location-verification/v1/verify',
  headers: {
    'x-rapidapi-key': '80f57b3fc4msh286b955034779afp1eb146jsn62090b589ae3',
    'x-rapidapi-host': 'network-as-code.nokia.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    device: {
      phoneNumber: '+99999991000'
    },
    area: {
      areaType: 'CIRCLE',
      center: {
        latitude: 50.735851,
        longitude: 7.10066
      },
      radius: 50000
    }
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		console.log(response.data);
	} catch (error) {
		console.error(error);
	}
}

fetchData();