sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/incidents/test/integration/pages/EntityList",
	"ns/incidents/test/integration/pages/EntityObjectPage"
], function (JourneyRunner, EntityList, EntityObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/incidents') + '/test/flpSandbox.html#nsincidents-tile',
        pages: {
			onTheEntityList: EntityList,
			onTheEntityObjectPage: EntityObjectPage
        },
        async: true
    });

    return runner;
});

