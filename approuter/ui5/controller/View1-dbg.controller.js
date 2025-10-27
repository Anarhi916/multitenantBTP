sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {
            this._fetchData();
        },
        _fetchData: async function () {
            try {
                const response = await fetch('/emp/getemplist');
                const data = await response.json();
                const bpModel = new JSONModel({ bussinessPartners: data});
                this.getView().setModel(bpModel, "bpModel");

            } catch (error) {
                console.error('error:', error);
            }
        }
    });
});