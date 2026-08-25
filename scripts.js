const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");
const currencySelectToConvert = document.querySelector(".currency-select-to-convert");

async function convertValues() {

    const inputCurrency = Number(document.querySelector(".input-currency").value);

    const currencyValueToConvert = document.querySelector(".currency-value-to-convert");

    const currencyValueConverted = document.querySelector(".currency-value");

    const from = currencySelectToConvert.value;

    const to = currencySelect.value;

    const fromIsBitcoin = from === "bitcoin";

    const toIsBitcoin = to === "bitcoin";

    const currencyCodes = {
        real: "BRL",
        dolar: "USD",
        euro: "EUR",
        libra: "GBP"
    };

    const fromCode = currencyCodes[from];

    const toCode = currencyCodes[to];

    let fromRate = 1;

    if (fromCode !== "BRL" && !fromIsBitcoin) {
        fromRate = await getExchangeRate(fromCode, "BRL");
    }

    let toRate = 1;

    if (toCode !== "BRL" && !toIsBitcoin) {
        toRate = await getExchangeRate(toCode, "BRL");
    }

    let convertedValue;

    if (toIsBitcoin && !fromIsBitcoin) {

        const bitcoinPrice = await getBitcoinPrice();

        const valueInReal = inputCurrency * fromRate;

        convertedValue = valueInReal / bitcoinPrice;

        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 8,
            maximumFractionDigits: 8
        }).format(convertedValue)+ " BTC";

    }

    if (fromIsBitcoin && !toIsBitcoin) {

        const bitcoinPrice = await getBitcoinPrice();

        const valueInReal = inputCurrency * bitcoinPrice;

        convertedValue = valueInReal / toRate;

    }   

    if (!fromIsBitcoin && !toIsBitcoin) {

        const valueInReal = inputCurrency * fromRate;

        convertedValue = valueInReal / toRate;

    }
    
    if (fromIsBitcoin && toIsBitcoin) {

        convertedValue = inputCurrency;

        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 8,
            maximumFractionDigits: 8
        }).format(convertedValue)+ " BTC";
    
    }
   
    if (currencySelectToConvert.value == "real") {

        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrency);

    }

    if (currencySelectToConvert.value == "dolar") {

        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrency);

    }

    if (currencySelectToConvert.value == "euro") {

        currencyValueToConvert.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrency);

    }

    if (currencySelectToConvert.value == "libra") {

        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrency);

    }

    if (currencySelectToConvert.value == "bitcoin") {

        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 8,
            maximumFractionDigits: 8
        }).format(inputCurrency)+ " BTC";

    }


    if (currencySelect.value == "real") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(convertedValue);

    }

    if (currencySelect.value == "dolar") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(convertedValue);

    }

    if (currencySelect.value == "euro") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(convertedValue);

    }

    if (currencySelect.value == "libra") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(convertedValue);

    }

}

async function getExchangeRate(from, to) {

    const response = await fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`);

    const data = await response.json();

    return data.rate;
}

async function getBitcoinPrice() {

    const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl");

    const data = await response.json();

    return data.bitcoin.brl;
}

function changeCurrencyToConvert() {
    const currencyNameToConvert = document.querySelector(".currency-name-to-convert");
    const currencyImageToConvert = document.querySelector(".currency-image-to-convert");

    if (currencySelectToConvert.value == "dolar") {
        currencyNameToConvert.innerHTML = "Dólar ";
        currencyImageToConvert.src = "./assets/estados-unidos (1) 1.png";
    }

    if (currencySelectToConvert.value == "real") {
        currencyNameToConvert.innerHTML = "Real ";
        currencyImageToConvert.src = "./assets/brasil 2.png";
    }

    if (currencySelectToConvert.value == "euro") {
        currencyNameToConvert.innerHTML = "Euro";
        currencyImageToConvert.src = "./assets/euro 1.png";
    }

    if (currencySelectToConvert.value == "libra") {
        currencyNameToConvert.innerHTML = "Libra";
        currencyImageToConvert.src = "./assets/libra 1.png";
    }

    if (currencySelectToConvert.value == "bitcoin") {
        currencyNameToConvert.innerHTML = "Bitcoin";
        currencyImageToConvert.src = "./assets/bitcoin 1.png";
    }
    convertValues()

}


function changeCurrency() {
    const currencyName = document.querySelector(".currency-name");
    const currencyImage = document.querySelector(".currency-image");

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar ";
        currencyImage.src = "./assets/estados-unidos (1) 1.png";
    }

    if (currencySelect.value == "real") {
        currencyName.innerHTML = "Real ";
        currencyImage.src = "./assets/brasil 2.png";
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro";
        currencyImage.src = "./assets/euro 1.png";
    }

    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra";
        currencyImage.src = "./assets/libra 1.png";
    }

    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin";
        currencyImage.src = "./assets/bitcoin 1.png";
    }
    convertValues()

}

convertButton.addEventListener('click', convertValues);

currencySelectToConvert.addEventListener('change', changeCurrencyToConvert)

currencySelect.addEventListener('change', changeCurrency)

