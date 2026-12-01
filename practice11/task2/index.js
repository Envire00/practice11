const shippingForm = document.querySelector('.shipping-form');
const cargoTbody = document.querySelector('.cargo-tbody');

const RATE_PER_UNIT = 10;

const checkers = {
    required: (val) => val.trim().length > 0,
    positiveNumber: (val) => {
        const num = Number(val);
        return !Number.isNaN(num) && num > 0;
    }
};

const validationRules = [
    {
        field: 'title',
        rules: ['required'],
        message: 'Введите название товара!'
    },
    {
        field: 'weight',
        rules: ['required', 'positiveNumber'],
        message: 'Введите корректный вес товара!'
    },
    {
        field: 'distance',
        rules: ['required', 'positiveNumber'],
        message: 'Введите корректное расстояние!'
    }
];

function clearErrors() {
    shippingForm
        .querySelectorAll('[data-error]')
        .forEach((span) => {
            span.textContent = '';
        });
}

function appendCargoRow(cargoData) {
    const row = document.createElement('tr');

    const cellsData = {
        title: cargoData.title,
        weight: cargoData.weight,
        distance: cargoData.distance,
        totalPrice: `${cargoData.totalPrice.toFixed(2)} руб.`
    };

    Object.entries(cellsData).forEach(([, text]) => {
        const cell = document.createElement('td');
        cell.textContent = text;
        row.append(cell);
    });

    cargoTbody.append(row);
}

shippingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const formData = new FormData(e.target);
    const rawValues = Object.fromEntries(formData.entries());

    for (const item of validationRules) {
        const currentVal = rawValues[item.field] ?? '';
        const passed = item.rules.every((ruleName) => checkers[ruleName](currentVal));

        if (!passed) {
            const errorBox = shippingForm.querySelector(`[data-error="${item.field}"]`);
            if (errorBox) errorBox.textContent = item.message;
            return;
        }
    }

    const weight = Number(rawValues.weight);
    const distance = Number(rawValues.distance);

    appendCargoRow({
        title: rawValues.title.trim(),
        weight,
        distance,
        totalPrice: (weight * distance) / RATE_PER_UNIT
    });

    e.target.reset();
});
