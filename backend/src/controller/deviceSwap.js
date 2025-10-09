const axios = require('axios');

const options = {
  method: 'POST',
  url: 'https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/device-swap/device-swap/v1/check',
  headers: {
    'x-rapidapi-key': '80f57b3fc4msh286b955034779afp1eb146jsn62090b589ae3',
    'x-rapidapi-host': 'network-as-code.nokia.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    phoneNumber: '+99999991000',
    maxAge: 120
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