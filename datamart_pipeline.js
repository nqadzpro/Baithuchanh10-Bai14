/**
 * HỆ THỐNG BÁO CÁO DATAMART (LEGACY CODE - IMPERATIVE PROGRAMMING)
 * Vấn đề: Code dài, nhiều biến tạm, khó đọc, dễ gây lỗi side-effect.
 */

let testCases = [
    {
        name: "Case 1 - Normal",
        input: [
            { status: "Delivered", price: 100, tax: 10 },
            { status: "Pending", price: 200, tax: 20 },
            { status: "Delivered", price: 300, tax: 30 }
        ],
        expected: 440
    },
    {
        name: "Case 2 - Empty Array",
        input: [],
        expected: 0
    },
    {
        name: "Case 3 - No Delivered",
        input: [
            { status: "Pending", price: 100, tax: 10 }
        ],
        expected: 0
    },
    {
        name: "Case 4 - One Order",
        input: [
            { status: "Delivered", price: 500, tax: 50 }
        ],
        expected: 550
    }
];
testCases.forEach(test => {

    let result = calculateTotalRevenue(test.input);

    console.log("==========");
    console.log(test.name);

    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    if (result === test.expected) {
        console.log("PASS");
    } else {
        console.log("FAIL");
    }

});
function calculateTotalRevenue(orderList) {
    let successfulOrders = orderList
    .filter(order => order.status === "Delivered");
    let finalPrices = successfulOrders.map(
        order => order.price + order.tax
    );
    let totalRevenue = finalPrices.reduce(
        (sum, price) => sum + price,
        0
    );
    return totalRevenue;
}
//Kết quả log khi chạy:
//PS D:\Baithuchanh10> node datamart_pipeline.js
//==========
//Case 1 - Normal
//Expected: 440
//Actual: 440
//PASS
//==========
//Case 2 - Empty Array
//Expected: 0
//Actual: 0
//PASS
//==========
//Case 3 - No Delivered
//Expected: 0
//Actual: 0
//PASS
//==========
//Case 4 - One Order
//Expected: 550
//Actual: 550
//PASS