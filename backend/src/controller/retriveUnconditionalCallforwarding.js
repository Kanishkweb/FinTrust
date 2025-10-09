const axios = require('axios');

const options = {
  method: 'POST',
  url: 'https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/call-forwarding-signal/call-forwarding-signal/v0.3/unconditional-call-forwardings',
  headers: {
    'x-rapidapi-key': '80f57b3fc4msh286b955034779afp1eb146jsn62090b589ae3',
    'x-rapidapi-host': 'network-as-code.nokia.rapidapi.com',
    'Content-Type': 'application/json',
    'x-correlator': 'b4333c46-49c0-4f62-80d7-f0ef930f1c46'
  },
  data: {
    phoneNumber: '+99999991000'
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