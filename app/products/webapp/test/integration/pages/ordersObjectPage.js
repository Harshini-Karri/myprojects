sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.test.products',
            componentId: 'ordersObjectPage',
            contextPath: '/products/orders'
        },
        CustomPageDefinitions
    );
});