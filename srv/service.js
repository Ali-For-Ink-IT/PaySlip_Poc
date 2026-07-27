const cds = require('@sap/cds');
const { getDestination } = require('@sap-cloud-sdk/connectivity');

const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

module.exports = cds.service.impl(async function () {

    this.on('fetchS4Data', async (req) => {
        console.log("Inside fecth")
        const destination = await getDestination({
            destinationName: 'TII-S4QA-CLNT100'
        });
        console.log(
            "Destination found:",
            JSON.stringify(destination, null, 2)
        );
        const response = await executeHttpRequest(
            {
                destinationName: 'TII-S4QA-CLNT100'
            },
            {
                method: 'GET',
                url: '/sap/opu/odata/sap/HCMFAB_MYPAYSTUBS_SRV/$batch?sap-client=200'
            }
        );

        const data = response.data.d.results;
        return data;


    });

});