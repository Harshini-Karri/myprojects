sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/test/products/test/integration/pages/productsList",
	"com/test/products/test/integration/pages/productsObjectPage",
	"com/test/products/test/integration/pages/ordersObjectPage"
], function (JourneyRunner, productsList, productsObjectPage, ordersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/test/products') + '/test/flp.html#app-preview',
        pages: {
			onTheproductsList: productsList,
			onTheproductsObjectPage: productsObjectPage,
			onTheordersObjectPage: ordersObjectPage
        },
        async: true
    });

    return runner;
});

